import { NextResponse } from 'next/server';
import { UserService } from '@/lib/db-service';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-prod';

export async function POST(request: Request) {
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

        const { contentId } = await request.json();

        if (!contentId) {
            return NextResponse.json(
                { success: false, error: 'Content ID is required' },
                { status: 400 }
            );
        }

        const favorites = await UserService.toggleFavorite(payload.id as string, contentId);

        return NextResponse.json({ success: true, favorites });
    } catch (error) {
        console.error('Error toggling favorite:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to update favorites' },
            { status: 500 }
        );
    }
}
