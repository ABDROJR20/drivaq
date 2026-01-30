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
            recoveryType,
            customAddons
        } = body;

        // --- PRE-CALCULATE MATCHING DRIVERS ---
        // We do this matching *before* saving to set the 'nearbyDriversFound' flag correctly.
        // Import our shared matching logic
        const { findMatchingDrivers } = await import('@/lib/matching');

        const targetDrivers = await findMatchingDrivers({
            pickupCoords,
            pickup,
            vehicleType,
            date
        });

        const nearbyDriversFound = targetDrivers.length > 0;
        console.log(`[Matching] nearbyDriversFound: ${nearbyDriversFound}. Target Count: ${targetDrivers.length}`);

        // Use direct database access to bypass potentially stale Mongoose schema cache
        const db = mongoose.connection.db;

        if (!db) {
            throw new Error('Database connection is not fully established');
        }

        const collection = db.collection('jobs');

        // Fetch current pricing settings
        const pricing = await PricingSettings.findOne({});

        // Resolve custom addons
        let resolvedCustomAddons = [];
        if (customAddons && Array.isArray(customAddons) && pricing?.customAddons) {
            resolvedCustomAddons = pricing.customAddons
                .filter((addon: any) => customAddons.includes(addon._id.toString()))
                .map((addon: any) => ({
                    name: addon.name,
                    price: addon.price
                }));
        }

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
            // CRITICAL: Job is hidden from drivers until Payment Verified
            status: 'PENDING_PAYMENT',
            paymentStatus: 'unpaid',

            customerName: customerName || "Unknown Customer",
            customerEmail: customerEmail || email || "unknown@example.com",

            // Matching Status
            nearbyDriversFound: nearbyDriversFound,

            // Custom Addons IDs (for record)
            customAddons: customAddons || [],

            // Commission and Pricing Snapshot
            commissionRate: pricing?.commissionPercentage || 10,
            pricingSnapshot: {
                basePrice: pricing?.basePrice || 60,
                pricePerMile: pricing?.pricePerMile || 1.75,
                includedMiles: pricing?.includedMiles || 6,
                winch: pricing?.winch || 50,
                specLift: pricing?.specLift || 50,
                noKeys: pricing?.noKeys || 30,
                nonRolling: pricing?.nonRolling || 30,
                motorway: pricing?.motorway || 40,
                outOfHours: pricing?.outOfHoursPrice || 50,
                customAddons: resolvedCustomAddons
            },

            createdAt: new Date(),
            updatedAt: new Date(),
            __v: 0
        };

        const result = await collection.insertOne(newJobDoc);

        // Return the inserted doc
        const savedJob = { ...newJobDoc, _id: result.insertedId };

        // Send confirmation to customer (received request)
        const recipientEmail = customerEmail || email;
        if (recipientEmail) {
            const customer = await User.findOne({ email: recipientEmail });
            if (customer) {
                // If we want to be strict, we can say "Waiting for Payment"
                const newNotification = await Notification.create({
                    title: 'Job Request Initiated',
                    message: `Your booking for vehicle recovery (${vehicleType}) is pending payment.`,
                    recipientRole: 'customer',
                    recipientId: customer._id,
                    type: 'job_pending_payment',
                    metadata: {
                        jobId: savedJob._id,
                        status: 'PENDING_PAYMENT',
                        recipientEmail: recipientEmail
                    }
                });
                emitNotification(newNotification);
            }
        }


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

        // Soft delete: Update status to CANCELLED instead of removing record
        const deletedJob = await Job.findByIdAndUpdate(
            jobId,
            {
                $set: {
                    status: 'CANCELLED',
                    updatedAt: new Date()
                }
            },
            { new: true }
        );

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
                    // Also send in-app notification to driver
                    const driverUser = await User.findOne({ email: deletedJob.driverEmail });
                    if (driverUser) {
                        const driverNotif = await Notification.create({
                            title: 'Job Cancelled',
                            message: `Job ${jobId} has been cancelled by the customer.`,
                            recipientId: driverUser._id,
                            type: 'job_cancelled',
                            metadata: { jobId: jobId, status: 'CANCELLED' }
                        });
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
