import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import mongoose from 'mongoose'; // Added for direct collection access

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
            customerName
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
            distance: "10 miles", // Mock
            time: "20 mins",      // Mock
            rating: "N/A",        // Mock
            pickup: pickup || "Unknown Location",
            dropoff: dropoff || "Unknown Location",
            price: price || "85.00",
            applicants: 0,
            vehicleType: vehicleType || "sedan", // Added
            vehicleColor: vehicleColor || "unknown", // Added
            vehicleRegistration: vehicleRegistration || "unknown", // Added
            recoveryMethod: recoveryMethod || "Winching",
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

        return NextResponse.json({ message: 'Job created successfully', job: savedJob }, { status: 201 });

    } catch (error: any) {
        console.error('Error creating job:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

import User from '@/models/User';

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
