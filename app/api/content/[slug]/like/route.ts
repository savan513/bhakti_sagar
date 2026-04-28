import { NextRequest, NextResponse } from 'next/server';
import { DevotionalContentService, UserService } from '@/lib/db-service';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-prod';

export async function POST(
    request: NextRequest,
    { params }: { params: { slug: string } }
) {
    try {
        const token = cookies().get('auth_token')?.value;

        if (!token) {
            return NextResponse.json(
                { success: false, error: 'Authentication required' },
                { status: 401 }
            );
        }

        const { payload } = await jwtVerify(
            token,
            new TextEncoder().encode(JWT_SECRET)
        );

        const userId = payload.id as string;
        const body = await request.json();
        const { action } = body;

        if (!action || !['like', 'dislike'].includes(action)) {
            return NextResponse.json(
                { success: false, error: 'Invalid action' },
                { status: 400 }
            );
        }

        // Get content by slug to get its ID
        const content = await DevotionalContentService.getContentBySlug(params.slug);
        if (!content) {
            return NextResponse.json(
                { success: false, error: 'Content not found' },
                { status: 404 }
            );
        }

        // Get current user state to calculate content updates
        const user = await UserService.getUserById(userId);
        if (!user) {
            return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        const likedContent = user.likedContent || [];
        const dislikedContent = user.dislikedContent || [];

        // Check using ID instead of slug
        const isLiked = likedContent.includes(content.id);
        const isDisliked = dislikedContent.includes(content.id);

        let updates: { likes?: number; dislikes?: number } = {};

        if (action === 'like') {
            if (isLiked) {
                // Already liked, so unlike
                updates.likes = -1;
            } else {
                // Not liked
                updates.likes = 1;
                if (isDisliked) {
                    // Was disliked, so remove dislike
                    updates.dislikes = -1;
                }
            }
        } else if (action === 'dislike') {
            if (isDisliked) {
                // Already disliked, so undislike
                updates.dislikes = -1;
            } else {
                // Not disliked
                updates.dislikes = 1;
                if (isLiked) {
                    // Was liked, so remove like
                    updates.likes = -1;
                }
            }
        }

        // Update user with content ID
        await UserService.toggleInteraction(userId, content.id, action as 'like' | 'dislike');

        // Update content stats (still using slug for lookup as that's how this service method works currently)
        const updatedContent = await DevotionalContentService.updateInteraction(
            params.slug,
            updates
        );

        if (!updatedContent) {
            return NextResponse.json(
                { success: false, error: 'Content not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: updatedContent
        });
    } catch (error) {
        console.error('Error updating interaction:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to update interaction' },
            { status: 500 }
        );
    }
}
