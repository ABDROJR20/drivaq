import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function GET() {
    try {
        await dbConnect();

        const email = 'admin@drivaq.com';
        const password = 'admin123'; // Default password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Update or insert
        const user = await User.findOneAndUpdate(
            { email },
            {
                name: 'Super Admin',
                email,
                password: hashedPassword,
                role: 'admin'
            },
            { upsert: true, new: true }
        );

        return NextResponse.json({
            message: 'Admin user seeded successfully. You can login with email: admin@drivaq.com and password: admin123',
            user
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
