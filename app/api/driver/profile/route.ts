import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        await dbConnect();
        // user details fetch kar rahe hain, password aur otp fields ko exclude karke
        const user = await User.findOne({ email }).select('-password -otp -otpExpiry');

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        if (user.role !== 'driver') {
            return NextResponse.json({ message: 'Access denied. User is not a driver.' }, { status: 403 });
        }

        return NextResponse.json({ user }, { status: 200 });

    } catch (error) {
        console.error('Fetch Driver Profile error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
