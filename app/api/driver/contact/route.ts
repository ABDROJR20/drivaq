import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { sendEmail, EMAIL_TEMPLATES } from '@/lib/email';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email, firstName, lastName, phoneNumber, countryCode, contactEmail, message } = body;

        if (!email) {
            return NextResponse.json({ message: 'User email is required' }, { status: 400 });
        }

        await dbConnect();

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        user.contactDetails = {
            firstName,
            lastName,
            phoneNumber,
            countryCode,
            email: contactEmail // Storing public email
        };

        await user.save();

        // Send email to admin
        // const adminUser = await User.findOne({ role: 'admin' });
        // const adminEmail = adminUser?.email || "admin@yopmail.com";

        try {
            await sendEmail({
                to: "support@drivaq.com",
                replyTo: contactEmail || email,
                subject: `New Support Inquiry from ${firstName} ${lastName}`,
                html: EMAIL_TEMPLATES.supportEmail({
                    firstName,
                    lastName,
                    phoneNumber,
                    countryCode,
                    contactEmail,
                    loginEmail: email,
                    message,
                    source: "Driver App"
                })
            });
        } catch (emailError) {
            console.error("Failed to send support email:", emailError);
            // Don't fail the request if email fails, just log it
        }

        return NextResponse.json({ message: 'Contact details saved and sent to support', contactDetails: user.contactDetails }, { status: 200 });

    } catch (error) {
        console.error('Error saving contact details:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ message: 'Email required' }, { status: 400 });
        }

        await dbConnect();

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ contactDetails: user.contactDetails }, { status: 200 });

    } catch (error) {
        console.error('Error fetching contact details:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
