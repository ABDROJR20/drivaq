import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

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

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const email = formData.get('email') as string;
        const name = formData.get('name') as string;
        const companyName = formData.get('companyName') as string;
        const file = formData.get('profileImage') as File | null;

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        await dbConnect();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        if (name) user.name = name;
        if (companyName !== undefined) user.companyName = companyName;

        if (file) {
            const buffer = Buffer.from(await file.arrayBuffer());
            const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'profiles');
            await mkdir(uploadDir, { recursive: true });

            const ext = path.extname(file.name) || '.jpg';
            const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
            const safeFilename = `profile-${uniqueSuffix}${ext}`;
            const filePath = path.join(uploadDir, safeFilename);

            await writeFile(filePath, buffer);
            const fileUrl = `/uploads/profiles/${safeFilename}`;

            user.profileImage = fileUrl;
        }

        await user.save();

        return NextResponse.json({ message: 'Profile updated successfully', user }, { status: 200 });

    } catch (error) {
        console.error('Update Profile error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
