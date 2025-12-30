import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(req: Request) {
    try {
        await dbConnect();

        // Fetch all users with role 'driver'
        const drivers = await User.find({ role: 'driver' }).select('-password').sort({ createdAt: -1 });

        // Calculate Stats
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        const stats = {
            totalDrivers: drivers.length,
            activeToday: drivers.filter(d => (d as any).isOnline).length,
            totalApplications: drivers.length, // Usually all applications received
            pendingReview: drivers.filter(d => (d as any).status === 'pending').length,
            approved: drivers.filter(d => (d as any).status === 'active').length,
            rejected: drivers.filter(d => (d as any).status === 'rejected').length
        };

        return NextResponse.json({ drivers, stats }, { status: 200 });

    } catch (error) {
        console.error('Fetch Drivers error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
