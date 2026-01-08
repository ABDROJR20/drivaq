
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import PricingSettings from '@/models/PricingSettings';
import Link from 'next/link';

// GET: Fetch current pricing settings (or create default)
export async function GET(req: Request) {
    try {
        await dbConnect();

        let settings = await PricingSettings.findOne();
        if (!settings) {
            settings = await PricingSettings.create({}); // Use defaults defined in model
        }

        return NextResponse.json(settings, { status: 200 });
    } catch (error) {
        console.error("Error fetching pricing settings:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}

// PUT: Update pricing settings
export async function PUT(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();

        // Upsert settings
        const settings = await PricingSettings.findOneAndUpdate(
            {},
            { $set: body },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );

        return NextResponse.json({ message: "Settings updated successfully", settings }, { status: 200 });
    } catch (error) {
        console.error("Error updating pricing settings:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
