import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File | null;
        const email = formData.get('email') as string | null;
        const documentType = formData.get('documentType') as string | null;

        if (!email || !documentType) {
            return NextResponse.json({ message: 'Email and document type are required' }, { status: 400 });
        }

        // Connect to DB
        await dbConnect();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        // If a file is provided, save it locally and update the URL
        if (file) {
            const buffer = Buffer.from(await file.arrayBuffer());

            // Ensure upload directory exists
            // Using process.cwd() to get the root of the project
            const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'documents');
            await mkdir(uploadDir, { recursive: true });

            // Generate a safe unique filename
            const ext = path.extname(file.name) || '.jpg'; // default extension if missing
            const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
            const safeFilename = `${documentType}-${uniqueSuffix}${ext}`;
            const filePath = path.join(uploadDir, safeFilename);

            // Write file to disk
            await writeFile(filePath, buffer);

            // Construct public URL
            const fileUrl = `/uploads/documents/${safeFilename}`;

            // Map abstract document types to DB paths
            let dbFieldPath = `documents.${documentType}.url`;
            let statusFieldPath = `documents.${documentType}.status`;

            if (documentType === 'driverLicenseFront') {
                dbFieldPath = 'documents.driverLicense.frontUrl';
                statusFieldPath = 'documents.driverLicense.status';
            } else if (documentType === 'driverLicenseBack') {
                dbFieldPath = 'documents.driverLicense.backUrl';
                statusFieldPath = 'documents.driverLicense.status';
            }

            // Update user document record
            user.set(dbFieldPath, fileUrl);
            user.set(statusFieldPath, 'pending'); // Reset status on new upload
        }

        // If there are other fields in `documents` that might be passed (e.g. from JSON body mixed in FormData?)
        // For now, we assume the primary goal is file upload. 
        // If the user sends a status update alongside, we could handle it, but usually file upload implies new status 'pending'.

        await user.save();

        return NextResponse.json({
            message: 'Document uploaded successfully',
            documents: user.documents
        }, { status: 200 });

    } catch (error: any) {
        console.error('Update Documents error:', error);
        return NextResponse.json({
            message: 'Internal server error',
            error: error.message,
            stack: error.stack
        }, { status: 500 });
    }
}
