import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import DriverDocument from '@/models/DriverDocument';
import mongoose from 'mongoose';

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ message: 'Document ID is required' }, { status: 400 });
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Invalid ID format' }, { status: 400 });
        }

        await dbConnect();
        const doc = await DriverDocument.findById(id);

        if (!doc) {
            return NextResponse.json({ message: 'Document not found' }, { status: 404 });
        }

        // Convert base64 to buffer
        const buffer = Buffer.from(doc.data, 'base64');

        return new NextResponse(buffer, {
            headers: {
                'Content-Type': doc.mimeType,
                'Content-Length': buffer.length.toString(),
                'Cache-Control': 'public, max-age=31536000, immutable'
            }
        });

    } catch (error) {
        console.error('Error fetching document:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
