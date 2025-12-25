import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: Request) {
    try {
        await dbConnect();

        const body = await req.json();
        const { firstName, lastName, email, phoneNumber, countryCode } = body;

      
        if (!email) {
            return NextResponse.json({ message: 'Email is required' }, { status: 400 });
        }

       
        const updatedUser = await User.findOneAndUpdate(
            { email: email },
            {
                $set: {
                    contactDetails: {
                        firstName,
                        lastName,
                        phoneNumber,
                        email,
                        countryCode
                    }
                }
            },
            { new: true, upsert: false }
        );

        if (!updatedUser) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Contact information updated successfully', contact: updatedUser.contactDetails }, { status: 200 });

    } catch (error: any) {
        console.error('Error updating contact info:', error);
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (email) {
            const user = await User.findOne({ email });
            if (user && user.contactDetails) {
                return NextResponse.json({ contact: user.contactDetails }, { status: 200 });
            } else if (user) {
               
                return NextResponse.json({
                    contact: {
                        firstName: user.name?.split(' ')[0] || '',
                        lastName: user.name?.split(' ')[1] || '',
                        email: user.email,
                        phoneNumber: user.phone || ''
                    }
                }, { status: 200 });
            }
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        
        return NextResponse.json({ contacts: [] }, { status: 200 });

    } catch (error: any) {
        console.error('Error fetching contact info:', error);
        return NextResponse.json({ message: 'Failed to fetch contact info' }, { status: 500 });
    }
}
