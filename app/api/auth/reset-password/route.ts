import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        const { email, password, otp } = await req.json(); 

        if (!email || !password || !otp) {
            return NextResponse.json({ message: 'Email, OTP, and new password are required' }, { status: 400 });
        }

        await dbConnect();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

      
        if (user.otp !== otp) {
            return NextResponse.json({ message: 'Invalid OTP session' }, { status: 400 });
        }

        if (user.otpExpiry && user.otpExpiry < new Date()) {
            return NextResponse.json({ message: 'OTP has expired' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
        user.otp = undefined; 
        user.otpExpiry = undefined;
        await user.save();

        return NextResponse.json({ message: 'Password reset successfully' }, { status: 200 });

    } catch (error) {
        console.error('Reset Password error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
