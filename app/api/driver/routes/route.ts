import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Route from '@/models/Route';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { driverEmail, fromLocation, toLocation, startDate, endDate, time, tripType } = body;

        console.log('Received Route Data:', body);

        if (!driverEmail || !fromLocation || !toLocation || !startDate || !endDate || !time || !tripType) {
            return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
        }

        await dbConnect();

        const newRoute = await Route.create({
            driverEmail,
            fromLocation,
            toLocation,
            startDate,
            endDate,
            time,
            tripType
        });

        return NextResponse.json({ message: 'Route added successfully', route: newRoute }, { status: 201 });

    } catch (error) {
        console.error('Error adding route:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ message: 'Email query parameter required' }, { status: 400 });
        }

        await dbConnect();

        const routes = await Route.find({ driverEmail: email }).sort({ createdAt: -1 });

        return NextResponse.json({ routes }, { status: 200 });

    } catch (error) {
        console.error('Error fetching routes:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
