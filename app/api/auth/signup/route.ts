import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { sendEmail } from '@/lib/email';
import { EMAIL_TEMPLATES } from '@/lib/email';

export async function POST(req: Request) {
    try {
        await dbConnect();

        const { name, lastName, email, phone, password, role } = await req.json();


        if (!name || !email || !password || !phone || !role) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            );
        }


        const validRoles = ['driver', 'customer'];
        if (!validRoles.includes(role)) {
            return NextResponse.json(
                { message: 'Invalid role' },
                { status: 400 }
            );
        }


        const existingUser = await User.findOne({
            $or: [
                { email },
                { phone }
            ]
        });

        if (existingUser) {
            return NextResponse.json(
                { message: 'User already exists with this email or phone' },
                { status: 409 }
            );
        }


        const hashedPassword = await bcrypt.hash(password, 10);


        const fullName = lastName ? `${name} ${lastName}` : name;

        const newUser = await User.create({
            name: fullName,
            email,
            phone,
            password: hashedPassword,
            role: role,
        });

        if (role === 'driver') {
            await sendEmail({
                to: email,
                subject: 'Driver Registration Received',
                html: EMAIL_TEMPLATES.driverRegister(newUser),
            });
        }

        return NextResponse.json(
            { message: 'Account created successfully', success: true, userId: newUser._id, role: newUser.role },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('Signup error:', error);
        return NextResponse.json(
            { message: 'Internal server error', error: error.message },
            { status: 500 }
        );
    }
}
