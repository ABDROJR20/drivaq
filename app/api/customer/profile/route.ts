import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: Request) {
    try {
        await dbConnect();

        const body = await req.json();
        const { email, name, phone, notificationPreferences } = body;

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        const updateFields: any = { name, phone };
        if (notificationPreferences) {
            updateFields.notificationPreferences = notificationPreferences;
        }

        // Find the user by email and update their profile details
        const updatedUser = await User.findOneAndUpdate(
            { email },
            { $set: updateFields },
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
                phone: updatedUser.phone,
                notificationPreferences: updatedUser.notificationPreferences
            }
        }, { status: 200 });

    } catch (error: any) {
        console.error('Error updating customer profile:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
            user: {
                name: user.name,
                email: user.email,
                phone: user.phone,
                notificationPreferences: user.notificationPreferences || { jobUpdates: true, promotionalOffers: true },
                stripeCustomerId: user.stripeCustomerId
            }
        });

    } catch (error: any) {
        console.error('Error fetching profile:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
