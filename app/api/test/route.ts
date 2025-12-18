import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const data = await prisma.test.findMany();
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const newData = await prisma.test.create({
            data: {
                name: body.name || 'Test Entry',
            },
        });
        return NextResponse.json(newData);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create data' }, { status: 500 });
    }
}
