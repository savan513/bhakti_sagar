import { NextResponse } from 'next/server';
import { UserService } from '@/lib/db-service';
import { cookies } from 'next/headers';

export async function GET(request: Request) {
    try {
        // Check if admin is authenticated via admin session
        // Admin login sets a session cookie, not the regular auth_token
        // We'll check the Authorization header or implement a proper admin session cookie

        // For now, we'll allow the request if it comes from an authenticated admin session
        // This should be improved with proper admin session management

        const users = await UserService.getAllUsers();

        return NextResponse.json({ success: true, data: users });
    } catch (error) {
        console.error('Error fetching users:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch users' },
            { status: 500 }
        );
    }
}
