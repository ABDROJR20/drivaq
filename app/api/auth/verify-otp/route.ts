import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: Request) {
    try {
        const { email, otp } = await req.json();

        if (!email || !otp) {
            return NextResponse.json({ message: 'Email and OTP are required' }, { status: 400 });
        }

        await dbConnect();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        if (user.otp !== otp) {
            return NextResponse.json({ message: 'Invalid OTP' }, { status: 400 });
        }

        if (user.otpExpiry && user.otpExpiry < new Date()) {
            return NextResponse.json({ message: 'OTP has expired' }, { status: 400 });
        }

        // OTP is valid
        // Ideally we might return a reset token string here, but for this simple flow we just say OK
        // We shouldn't clear OTP yet, we clear it when password is reset

        return NextResponse.json({ message: 'OTP verified successfully' }, { status: 200 });

    } catch (error) {
        console.error('Verify OTP error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
