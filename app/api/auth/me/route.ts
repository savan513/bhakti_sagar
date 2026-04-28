import { NextResponse } from 'next/server';
import { UserService } from '@/lib/db-service';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-prod';

export async function GET(request: Request) {
    try {
        const token = cookies().get('auth_token')?.value;

        if (!token) {
            return NextResponse.json(
                { success: false, error: 'Not authenticated' },
                { status: 401 }
            );
        }

        const { payload } = await jwtVerify(
            token,
            new TextEncoder().encode(JWT_SECRET)
        );

        const user = await UserService.findUserByMobile(payload.mobile as string);

        if (!user) {
            return NextResponse.json(
                { success: false, error: 'User not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, user });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Invalid token' },
            { status: 401 }
        );
    }
}

export async function POST(request: Request) {
    // Logout
    cookies().delete('auth_token');
    return NextResponse.json({ success: true, message: 'Logged out successfully' });
}
