import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(req: Request) {
    try {
        await dbConnect();

        // Fetch all users with role 'driver'
        const drivers = await User.find({ role: 'driver' }).select('-password').sort({ createdAt: -1 });

        return NextResponse.json({ drivers }, { status: 200 });

    } catch (error) {
        console.error('Fetch Drivers error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
