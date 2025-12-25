import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;
        const { status, declineReason, documentId, documentStatus } = await req.json();

        await dbConnect();

        const user = await User.findById(id);

        if (!user) {
            return NextResponse.json({ message: 'Driver not found' }, { status: 404 });
        }

        // Scenario 1: Approve/Decline specific document
        if (documentId && documentStatus) {
            // documentId logic is tricky if we use static keys like 'driverLicense', 'insurance' in schema.
            // We can accept the schema key directly as `documentId` (e.g. 'driverLicense').
            if (user.documents && user.documents[documentId]) {
                user.documents[documentId].status = documentStatus;
            }
        }

        // Scenario 2: Approve/Decline entire driver (e.g. verification status)
        // For now, we might not have a global 'verified' field besides specific docs.
        // But often there is an account status. The User model has 'role' but not explicit 'accountStatus'.
        // The mock UI shows 'verified' boolean and 'status' string.
        // We might simply check if all docs are approved to verify?
        // Or we assume this action creates a flag. 
        // Let's assume we are toggling a 'verified' field if we add it, or we rely on the mocked status.

        if (status) {
            user.status = status;
            if (status === 'active') {
                user.isVerified = true;
            } else if (status === 'rejected' || status === 'suspended') {
                user.isVerified = false;
            }
        }

        await user.save();

        return NextResponse.json({ message: 'Driver updated successfully', user }, { status: 200 });

    } catch (error) {
        console.error('Update Driver error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
