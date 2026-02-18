import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Notification from '@/models/Notification';
import mongoose from 'mongoose';


export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('userId');
        const role = searchParams.get('role');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '50');
        const skip = (page - 1) * limit;

        if (!userId) {
            return NextResponse.json({ message: 'User ID is required' }, { status: 400 });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return NextResponse.json({ message: 'Invalid User ID' }, { status: 400 });
        }

        console.log(`[API Notifications] Fetching for recipientId: ${userId} | role: ${role}`);

        const query: any = {
            $or: [
                { recipientId: userId },
                {
                    recipientRole: role,
                    recipientId: { $exists: false } // Only fetch role broadcasts that are NOT targeted at a specific user
                }
            ]
        };

        const totalNotifications = await Notification.countDocuments(query);
        const totalPages = Math.ceil(totalNotifications / limit);

        const notifications = await Notification.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        console.log(`[API Notifications] Found ${notifications.length} notifications. Page ${page} of ${totalPages}`);

        return NextResponse.json({
            notifications,
            pagination: {
                currentPage: page,
                totalPages,
                totalNotifications,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        }, { status: 200 });
    } catch (error: any) {
        console.error('Error fetching notifications:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// Optional: Add a PUT or PATCH to mark notifications as read
export async function PATCH(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const { notificationId, userId, markAllRead } = body;

        if (markAllRead && userId) {
            const query: any = {
                read: false,
                $or: [
                    { recipientId: userId }
                ]
            };
            if (body.role) {
                query.$or.push({ recipientRole: body.role });
            }

            await Notification.updateMany(query, { $set: { read: true } });
            return NextResponse.json({ message: 'All notifications marked as read' }, { status: 200 });
        }

        if (notificationId) {
            await Notification.findByIdAndUpdate(notificationId, { $set: { read: true } });
            return NextResponse.json({ message: 'Notification marked as read' }, { status: 200 });
        }

        return NextResponse.json({ message: 'Invalid parameters' }, { status: 400 });
    } catch (error: any) {
        console.error('Error updating notification:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
