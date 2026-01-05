import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        const { email, password, requiredRole } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
        }

        await dbConnect();

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // Check for specific role requirement (e.g. Admin Panel login)
        if (requiredRole && user.role !== requiredRole) {
            return NextResponse.json(
                { error: 'Access denied. Authorized personnel only.' },
                { status: 403 }
            );
        }

        if (user.role !== 'admin' && user.role !== 'customer' && user.role !== 'driver') {
            return NextResponse.json(
                { error: 'Access denied. Unauthorized role.' },
                { status: 403 }
            );
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        return NextResponse.json({
            message: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                location: user.location,
                isVerified: user.isVerified,
                documents: user.documents,
                vehicleDetails: user.vehicleDetails
            }
        }, { status: 200 });

    } catch (error: any) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
