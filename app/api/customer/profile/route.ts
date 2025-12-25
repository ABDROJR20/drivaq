import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: Request) {
    try {
        await dbConnect();

        const body = await req.json();
        const { email, name, phone } = body;

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        // Find the user by email and update their profile details
        const updatedUser = await User.findOneAndUpdate(
            { email },
            {
                $set: {
                    name,
                    phone
                }
            },
            { new: true } // Return the updated document
        );

        if (!updatedUser) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
            message: 'Profile updated successfully',
            user: {
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone
            }
        }, { status: 200 });

    } catch (error: any) {
        console.error('Error updating customer profile:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
