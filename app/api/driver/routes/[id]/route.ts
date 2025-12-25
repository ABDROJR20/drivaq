import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Route from '@/models/Route';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const body = await req.json();

        await dbConnect();

        const updatedRoute = await Route.findByIdAndUpdate(id, body, { new: true });
        console.log(`Updating route ${id}. Found:`, updatedRoute ? "Yes" : "No");

        if (!updatedRoute) {
            return NextResponse.json({ message: 'Route not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Route updated successfully', route: updatedRoute }, { status: 200 });
    } catch (error) {
        console.error('Error updating route:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        await dbConnect();
        const route = await Route.findById(id);

        if (!route) {
            return NextResponse.json({ message: 'Route not found' }, { status: 404 });
        }

        return NextResponse.json({ route }, { status: 200 });
    } catch (error) {
        console.error('Error fetching route:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;

        await dbConnect();

        const deletedRoute = await Route.findByIdAndDelete(id);

        if (!deletedRoute) {
            return NextResponse.json({ message: 'Route not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Route deleted successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error deleting route:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
