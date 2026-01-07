import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import mongoose from 'mongoose'; // Added for direct collection access
import User from '@/models/User';
import Notification from '@/models/Notification';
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

        // Use direct database access to bypass potentially stale Mongoose schema cache
        const db = mongoose.connection.db;

        if (!db) {
            throw new Error('Database connection is not fully established');
        }

        const collection = db.collection('jobs');

        const newJobDoc = {
            title: `Recovery: ${vehicleType || "Vehicle"} - ${recoveryReason || "General"}`,
            company: customerName || "Customer Booking",
            distance: `${(Math.random() * 20 + 2).toFixed(1)} miles`, // Simulated calculated distance
            // time: "20 mins",      // REMOVED hardcoded overwrite so scheduled time is used
            time: time || "ASAP",    // Use scheduled time
            rating: "N/A",        // Mock
            pickup: pickup || "Unknown Location",
            dropoff: dropoff || "Unknown Location",
            date: date,           // Added date
            price: price || "85.00",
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
            canRoll: canRoll || "yes", // default to yes
            keysAvailable: keysAvailable || "yes", // default to yes
            recoveryType: recoveryType || "Breakdown",
            groundClearance: groundClearance || "",
            notes: notes || "",
            status: 'AVAILABLE',
            customerName: customerName || "Unknown Customer",
            customerEmail: customerEmail || email || "unknown@example.com",
            createdAt: new Date(),
            updatedAt: new Date(),
            __v: 0
        };

        const result = await collection.insertOne(newJobDoc);

        // Return the inserted doc (needs to construct job object or just return payload + id)
        const savedJob = { ...newJobDoc, _id: result.insertedId };

        // Send notification for job request submitted (confirmation to customer)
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

        // --- NEW: Notify Matching Drivers ---
        try {
            const searchType = (vehicleType || 'sedan').toLowerCase();
            const pickupLocation = pickup || '';
            const locationCity = pickupLocation.split(',')[0].trim();

            console.log(`[Matching] Logic: Searching for "${searchType}" vehicles near "${locationCity}"`);

            const matchingDrivers = await User.find({
                role: 'driver',
                status: 'active',
                isVerified: true,
                isOnline: true,
                $and: [
                    {
                        $or: [
                            { "vehicleDetails.coverageArea": { $exists: false } },
                            { "vehicleDetails.coverageArea": "" },
                            { "vehicleDetails.coverageArea": { $regex: new RegExp(locationCity, "i") } },
                            { "location": { $regex: new RegExp(locationCity, "i") } } // Also check their base location
                        ]
                    },
                    {
                        $or: [
                            { "vehicleDetails.vehicleTypesCarried": { $exists: false } },
                            { "vehicleDetails.vehicleTypesCarried": "" },
                            { "vehicleDetails.vehicleTypesCarried": { $regex: new RegExp(searchType, "i") } },
                            { "vehicleDetails.recoveryVehicleType": { $regex: new RegExp(searchType, "i") } } // Check both fields
                        ]
                    }
                ]
            });

            console.log(`[Matching] Found ${matchingDrivers.length} matching drivers.`);
            if (matchingDrivers.length > 0) {
                console.log(`[Matching] Drivers: ${matchingDrivers.map(d => d.email).join(', ')}`);
            }

            for (const driver of matchingDrivers) {
                // Determine if driver matches (simple check for now)
                // In a real app, this would use geospatial queries or specific capability flags
                const driverMatches = true; // Placeholder for more complex logic

                if (driverMatches) {
                    const driverNotification = await Notification.create({
                        title: 'New Job Available!',
                        message: `A new ${vehicleType} recovery job is available near ${pickup}.`,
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
                    console.log(`[Matching] Notification sent to driver: ${driver.email}`);
                }
            }
        } catch (matchError) {
            console.error('[Matching] Error notifying matching drivers:', matchError);
            // Don't fail the whole request if driver notification fails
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
