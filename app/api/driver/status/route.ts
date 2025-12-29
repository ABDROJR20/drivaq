import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: Request) {
    try {
        await dbConnect();

        const { email, status } = await request.json();

        if (!email || !status) {
            return NextResponse.json({ error: 'Email and status are required' }, { status: 400 });
        }

        const driver = await User.findOne({ email, role: 'driver' });
        if (!driver) {
            return NextResponse.json({ error: 'Driver not found' }, { status: 404 });
        }

        const now = new Date();

        if (status === 'online') {
            // Set online
            driver.isOnline = true;
            driver.currentSessionStart = now;
        } else if (status === 'offline') {
            // Set offline and save session
            if (driver.isOnline && driver.currentSessionStart) {
                const startTime = new Date(driver.currentSessionStart);
                const durationMs = now.getTime() - startTime.getTime();
                const durationMinutes = durationMs / (1000 * 60);

                // Add to history
                driver.onlineSessions.push({
                    startTime: startTime,
                    endTime: now,
                    durationMinutes: durationMinutes
                });
            }
            driver.isOnline = false;
            driver.currentSessionStart = null;
        }

        await driver.save();

        return NextResponse.json({
            success: true,
            isOnline: driver.isOnline,
            message: `Driver is now ${status}`
        });

    } catch (error) {
        console.error("Error updating driver status:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// GET to fetch current status
export async function GET(request: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        const driver = await User.findOne({ email, role: 'driver' }, 'isOnline');

        if (!driver) {
            return NextResponse.json({ error: 'Driver not found' }, { status: 404 });
        }

        return NextResponse.json({ isOnline: driver.isOnline || false });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
