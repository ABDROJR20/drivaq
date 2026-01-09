import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import mongoose from 'mongoose'; // Added for direct collection access
import User from '@/models/User';
import Route from '@/models/Route';
import Notification from '@/models/Notification';
import PricingSettings from '@/models/PricingSettings';
import { emitNotification } from '@/lib/events';

// POST: Create a new job from the customer booking
export async function POST(req: Request) {
    try {
        await dbConnect();

        const body = await req.json();
        console.log("Booking POST received body:", JSON.stringify(body, null, 2));

        const {
            pickup,
            dropoff,
            pickupCoords,
            dropoffCoords,
            date,
            time,
            passengers,
            rideType,
            recoveryReason,
            hasKeys,
            recoveryMethod,
            vehicleType,
            vehicleColor,
            vehicleRegistration,
            groundClearance,
            notes,
            price,
            email,
            customerEmail,
            customerName,
            // New fields
            needsWinch,
            needsSpecLift,
            isMotorway,
            isOutOfHours,
            canRoll,
            keysAvailable,
            recoveryType
        } = body;

        // --- PRE-CALCULATE MATCHING DRIVERS ---
        // We do this matching *before* saving to set the 'nearbyDriversFound' flag correctly on the job.

        // 1. Fetch online, verified drivers
        const potentialDrivers = await User.find({
            role: 'driver',
            status: 'active',
            isVerified: true,
            isOnline: true
        }).select('email vehicleDetails location _id');

        // NEW: Fetch relevant planned routes for these drivers
        const pDriverEmails = potentialDrivers.map((d: any) => d.email);
        const allRoutes = await Route.find({
            driverEmail: { $in: pDriverEmails }
        });

        // Build map for O(1) access inside loop
        const driverRoutesMap: Record<string, any[]> = {};
        allRoutes.forEach((r: any) => {
            if (!driverRoutesMap[r.driverEmail]) driverRoutesMap[r.driverEmail] = [];
            driverRoutesMap[r.driverEmail].push(r);
        });

        let nearbyDrivers: any[] = [];
        let cityDrivers: any[] = [];

        const jobLat = pickupCoords?.lat;
        const jobLng = pickupCoords?.lng;

        // Extract matching tokens
        const pickupStr = (pickup || "").toLowerCase();
        const requiredVehicleType = (vehicleType || "car").toLowerCase();

        console.log(`[Matching] Job Pickup: "${pickupStr}", Vehicle: "${requiredVehicleType}"`);

        // 2. Filter drivers
        for (const driver of potentialDrivers) {
            const vDetails = driver.vehicleDetails || {};

            // A. Vehicle Capability Match
            // Driver specifies what they carry in `vehicleTypesCarried` (e.g. "Cars, Vans, 4x4")
            const dTypesCarried = (vDetails.vehicleTypesCarried || "").toLowerCase();
            const dRecoveryType = (vDetails.recoveryVehicleType || "").toLowerCase();

            // Match if matches carried types list OR is a generic match
            // We do a loose check: if driver carries 'car', and job is 'car', it matches.
            const isVehicleMatch = dTypesCarried.includes(requiredVehicleType) ||
                dRecoveryType.includes(requiredVehicleType) ||
                (requiredVehicleType === 'car' && dTypesCarried.includes('car'));

            if (!isVehicleMatch) {
                // console.log(`[Matching] Driver ${driver.email} skipped. Carried: ${dTypesCarried} vs Req: ${requiredVehicleType}`);
                continue;
            }

            // B. Geolocation Match (Primary: 15km Radius)
            let isLocationMatch = false;
            if (jobLat && jobLng && vDetails.coverageCoords?.lat && vDetails.coverageCoords?.lng) {
                const dist = getDistanceFromLatLonInKm(
                    jobLat,
                    jobLng,
                    vDetails.coverageCoords.lat,
                    vDetails.coverageCoords.lng
                );
                if (dist <= 15) { // Increased to 15km for better reach
                    isLocationMatch = true;
                }
            }

            // C. Text-based Location Match (Fallback & City Wide)
            // If lat/lng failing, we check text.
            // We check BOTH specific Coverage Area AND general Driver Location (Home City)
            // This ensures if a driver sets "Piccadilly" but lives in "Manchester", they still get "Manchester" jobs if the match allows.
            if (!isLocationMatch) {
                const dCoverage = (vDetails.coverageArea || "").toLowerCase();
                const dHomeBase = (driver.location || "").toLowerCase(); // Typically "City, UK"

                // Check Coverage Area Match
                if (dCoverage && (pickupStr.includes(dCoverage) || dCoverage.includes(pickupStr))) {
                    isLocationMatch = true;
                }
                // Check Home Base / City Match
                else if (dHomeBase && (pickupStr.includes(dHomeBase) || dHomeBase.includes(pickupStr))) {
                    isLocationMatch = true;
                }
                // D. Check Planned Routes Match
                else {
                    const dRoutes = driverRoutesMap[driver.email] || [];
                    for (const route of dRoutes) {
                        // 1. Check Date (Simple string comparison of YYYY-MM-DD)
                        if (date && route.startDate) {
                            const jobDateStr = date; // e.g. "2024-12-25"
                            const routeDateStr = new Date(route.startDate).toISOString().split('T')[0];
                            if (jobDateStr !== routeDateStr) continue;
                        }

                        // 2. Check Location (From or To)
                        const rFrom = (route.fromLocation || "").toLowerCase();
                        const rTo = (route.toLocation || "").toLowerCase();

                        // Check if pickup is in From or To (or vice versa)
                        if ((rFrom && pickupStr.includes(rFrom)) || (rTo && pickupStr.includes(rTo))) {
                            isLocationMatch = true;
                            console.log(`[Matching] Driver ${driver.email} matched via Planned Route: ${rFrom} -> ${rTo}`);
                            break;
                        }
                    }
                }
            }

            if (isLocationMatch) {
                nearbyDrivers.push(driver);
            }
        }

        const nearbyDriversFound = nearbyDrivers.length > 0;
        const targetDrivers = nearbyDrivers; // We now treat "nearby" as the main pool including text matches

        console.log(`[Matching] nearbyDriversFound: ${nearbyDriversFound}. Target Count: ${targetDrivers.length}`);

        // Use direct database access to bypass potentially stale Mongoose schema cache
        const db = mongoose.connection.db;

        if (!db) {
            throw new Error('Database connection is not fully established');
        }

        const collection = db.collection('jobs');

        // Fetch current pricing settings
        const pricing = await PricingSettings.findOne({});

        const newJobDoc = {
            title: `Recovery: ${vehicleType || "Vehicle"} - ${recoveryReason || "General"}`,
            company: customerName || "Customer Booking",
            distance: body.distance || "0 miles",
            time: time || "ASAP",
            rating: "N/A",
            pickup: pickup || "Unknown Location",
            dropoff: dropoff || "Unknown Location",
            pickupCoords: pickupCoords || null,
            dropoffCoords: dropoffCoords || null,
            date: date,
            price: price || "75.00",
            applicants: 0,
            vehicleType: vehicleType || "sedan",
            vehicleColor: vehicleColor || "unknown",
            vehicleRegistration: vehicleRegistration || "unknown",
            recoveryMethod: recoveryMethod || "Winching",

            // New fields
            needsWinch: needsWinch || "no",
            needsSpecLift: needsSpecLift || "no",
            isMotorway: isMotorway || "no",
            isOutOfHours: isOutOfHours || "no",
            canRoll: canRoll || "yes",
            keysAvailable: keysAvailable || "yes",
            recoveryType: recoveryType || "Breakdown",
            groundClearance: groundClearance || "",
            notes: notes || "",
            status: 'AVAILABLE',
            customerName: customerName || "Unknown Customer",
            customerEmail: customerEmail || email || "unknown@example.com",

            // Matching Status
            nearbyDriversFound: nearbyDriversFound,

            // Commission and Pricing Snapshot
            commissionRate: pricing?.commissionPercentage || 10,
            pricingSnapshot: {
                basePrice: pricing?.basePrice || 45,
                pricePerMile: pricing?.pricePerMile || 2.50,
                winch: pricing?.winch || 50,
                specLift: pricing?.specLift || 50,
                noKeys: pricing?.noKeys || 30,
                nonRolling: pricing?.nonRolling || 30,
                motorway: pricing?.motorway || 40,
                outOfHours: pricing?.outOfHoursPrice || 40 // Note: field name in settings model is outOfHoursPrice? No, let's check
            },

            createdAt: new Date(),
            updatedAt: new Date(),
            __v: 0
        };

        const result = await collection.insertOne(newJobDoc);

        // Return the inserted doc
        const savedJob = { ...newJobDoc, _id: result.insertedId };

        // Send confirmation to customer
        const recipientEmail = customerEmail || email;
        if (recipientEmail) {
            const customer = await User.findOne({ email: recipientEmail });
            if (customer) {
                const newNotification = await Notification.create({
                    title: 'Job Request Submitted',
                    message: `Your booking for vehicle recovery (${vehicleType}) has been confirmed. Identifying nearby drivers...`,
                    recipientRole: 'customer',
                    recipientId: customer._id,
                    type: 'job_confirmed',
                    metadata: {
                        jobId: savedJob._id,
                        status: 'AVAILABLE',
                        recipientEmail: recipientEmail
                    }
                });
                emitNotification(newNotification);
            }
        }

        // --- Notify Matching Drivers ---
        try {
            if (targetDrivers.length > 0) {
                for (const driver of targetDrivers) {
                    const driverNotification = await Notification.create({
                        title: 'New Job Available!',
                        message: `A new ${vehicleType} recovery job is available ${nearbyDriversFound ? 'in your area' : 'near ' + (pickup || "location")}.`,
                        recipientRole: 'driver',
                        recipientId: driver._id,
                        type: 'new_job',
                        metadata: {
                            jobId: savedJob._id,
                            pickup: pickup,
                            price: price,
                            vehicleType: vehicleType,
                            recipientEmail: driver.email
                        }
                    });
                    emitNotification(driverNotification);

                    // --- EMAIL NOTIFICATION: New Job (Backup for Offline) ---
                    // We send to all matched drivers to ensure coverage
                    if (driver.email) {
                        try {
                            const { sendEmail, EMAIL_TEMPLATES } = await import('@/lib/email');
                            await sendEmail({
                                to: driver.email,
                                subject: 'Drivaq - New Job Opportunity',
                                html: EMAIL_TEMPLATES.newJobAvailable({
                                    pickup: pickup || "Unknown Location",
                                    vehicleType: vehicleType || "Vehicle",
                                    price: price || "TBD"
                                })
                            });
                        } catch (emailErr) {
                            console.error(`[Matching] Failed to email driver ${driver.email}:`, emailErr);
                        }
                    }

                    console.log(`[Matching] Notification sent to driver: ${driver.email}`);
                }
            } else {
                console.log("[Matching] No drivers found (neither nearby nor city).");
            }

        } catch (matchError) {
            console.error('[Matching] Error notifying matching drivers:', matchError);
        }

        // --- Notify Admins: New Job Created ---
        try {
            const adminNotification = await Notification.create({
                title: 'New Job Created',
                message: `A new recovery job (${vehicleType}) has been created by ${customerName || customerEmail}.`,
                recipientRole: 'admin',
                type: 'new_job_admin',
                metadata: {
                    jobId: savedJob._id,
                    customerName,
                    customerEmail,
                    pickup
                }
            });
            emitNotification(adminNotification);
            console.log(`[Admin] Notification sent for new job: ${savedJob._id}`);
        } catch (adminNotifError) {
            console.error('[Admin] Error notifying admins of new job:', adminNotifError);
        }

        return NextResponse.json({ message: 'Job created successfully', job: savedJob }, { status: 201 });

    } catch (error: any) {
        console.error('Error creating job:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

// GET: Fetch active booking for a customer
export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        // Find all active jobs sorted by most recent
        console.log(`Searching for active jobs for: ${email}`);

        // Use lean() to get plain JS object, bypassing schema cache missing fields
        const activeJobs = await Job.find({
            customerEmail: email,
            status: { $in: ['AVAILABLE', 'ACCEPTED', 'IN_PROGRESS'] }
        }).sort({ createdAt: -1 }).lean();

        console.log(`Found ${activeJobs.length} active jobs.`);

        // Enrich with driver names
        const enrichedJobs = await Promise.all(activeJobs.map(async (job: any) => {
            if (job.driverEmail) {
                const driver = await User.findOne({ email: job.driverEmail, role: 'driver' }).select('name driverStats').lean();
                return {
                    ...job,
                    driverName: driver?.name || 'Waiting for driver...',
                    driverRating: driver?.driverStats?.averageRating || 0
                };
            }
            return { ...job, driverName: undefined }; // Leave undefined if no driver yet (AVAILABLE)
        }));

        return NextResponse.json({ jobs: enrichedJobs }, { status: 200 });

    } catch (error) {
        console.error('Error fetching active job:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
// DELETE: Cancel/Delete a job
export async function DELETE(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const jobId = searchParams.get('jobId');

        if (!jobId) {
            return NextResponse.json({ message: 'Job ID is required' }, { status: 400 });
        }

        const deletedJob = await Job.findByIdAndDelete(jobId);

        if (!deletedJob) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        // Notify Admins: Job Cancelled
        try {
            const adminNotification = await Notification.create({
                title: 'Job Cancelled',
                message: `Recovery job ${jobId} (${deletedJob.vehicleType || "Vehicle"}) has been cancelled by the customer.`,
                recipientRole: 'admin',
                type: 'job_cancelled_admin',
                metadata: {
                    jobId: jobId,
                    customerEmail: deletedJob.customerEmail,
                    pickup: deletedJob.pickup
                }
            });
            emitNotification(adminNotification);
            console.log(`[Admin] Notification sent for cancelled job: ${jobId}`);

            // --- EMAIL NOTIFICATION: Notify Driver of Cancellation ---
            if (deletedJob.driverEmail) {
                try {
                    const { sendEmail, EMAIL_TEMPLATES } = await import('@/lib/email');
                    await sendEmail({
                        to: deletedJob.driverEmail,
                        subject: 'Drivaq - Job Cancelled',
                        html: EMAIL_TEMPLATES.jobCancelledDriver(deletedJob)
                    });
                    // Also send in-app notification to driver
                    const driverNotif = await Notification.create({
                        title: 'Job Cancelled',
                        message: `Job ${jobId} has been cancelled by the customer.`,
                        recipientRole: 'driver',
                        type: 'job_cancelled',
                        metadata: { jobId: jobId, status: 'CANCELLED' }
                    });
                    // We need to look up the driver ID ideally, but if we don't have it handy we might skip recipientId 
                    // or do a quick lookup. For now, let's just emit and rely on email backup.
                    // Actually, if we want the driver to see it in dashboard, we need recipientId.
                    // But deletedJob only has email. Let's do a quick lookup.
                    const driverUser = await User.findOne({ email: deletedJob.driverEmail });
                    if (driverUser) {
                        driverNotif.recipientId = driverUser._id;
                        await driverNotif.save();
                        emitNotification(driverNotif);
                    }

                } catch (emailErr) {
                    console.error('[Cancellation] Failed to email driver:', emailErr);
                }
            }

        } catch (adminNotifError) {
            console.error('[Admin] Error notifying admins of cancellation:', adminNotifError);
        }

        return NextResponse.json({ message: 'Job cancelled successfully' }, { status: 200 });

    } catch (error) {
        console.error('Error cancelling job:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
// PUT: Update an existing job
export async function PUT(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const { jobId, ...updateData } = body;

        if (!jobId) {
            return NextResponse.json({ message: 'Job ID is required' }, { status: 400 });
        }

        const job = await Job.findById(jobId);
        if (!job) {
            return NextResponse.json({ message: 'Job not found' }, { status: 404 });
        }

        if (job.status === 'IN_PROGRESS' || job.status === 'COMPLETED') {
            return NextResponse.json({ message: 'Cannot edit an active or completed job.' }, { status: 403 });
        }

        // Update title if vehicle/reason changed
        if (updateData.vehicleType || updateData.recoveryReason) {
            updateData.title = `Recovery: ${updateData.vehicleType || job.vehicleType} - ${updateData.recoveryReason || job.recoveryReason}`;
        }

        // Reset driver assignment to allow re-matching
        // If the edit changes location/time, the previous driver might not be suitable or interested
        // So we effectively "re-open" the job to the pool
        updateData.driverEmail = null;
        updateData.status = 'AVAILABLE'; // Ensure it's available
        updateData.updatedAt = new Date();

        const updatedJob = await Job.findByIdAndUpdate(
            jobId,
            { $set: updateData },
            { new: true }
        );

        return NextResponse.json({ message: 'Job updated successfully', job: updatedJob }, { status: 200 });

    } catch (error) {
        console.error('Error updating job:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// Helper to calculate distance
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(lat2 - lat1);
    var dLon = deg2rad(lon2 - lon1);
    var a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat1)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2)
        ;
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var d = R * c; // Distance in km
    return d;
}

function deg2rad(deg: number) {
    return deg * (Math.PI / 180)
}
