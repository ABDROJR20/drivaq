import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Notification from '@/models/Notification';

export async function POST(req: Request) {
    try {
        const { email, vehicleDetails } = await req.json();

        if (!email || !vehicleDetails) {
            return NextResponse.json({ message: 'Email and vehicle details are required' }, { status: 400 });
        }

        await dbConnect();

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        // Merge safely using TOJO/toObject to avoid spreading internal Mongoose properties
        const currentDetails = user.vehicleDetails || {};
        user.vehicleDetails = { ...currentDetails, ...vehicleDetails };

        await user.save();

        // Notify Admin
        try {
            await Notification.create({
                title: "Vehicle Details Updated",
                message: `Driver ${user.name || user.email} has updated their vehicle details.`,
                recipientRole: 'admin',
                type: 'vehicle_update',
                metadata: { driverId: user._id, driverEmail: user.email }
            });
        } catch (notifError) {
            console.error("Failed to create admin notification:", notifError);
            // Continue execution, do not fail the request
        }

        return NextResponse.json({ message: 'Vehicle details updated successfully', vehicleDetails: user.vehicleDetails }, { status: 200 });

    } catch (error) {
        console.error('Update Vehicle Details error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
