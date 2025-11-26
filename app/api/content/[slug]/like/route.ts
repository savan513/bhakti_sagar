import { NextRequest, NextResponse } from 'next/server';
import { DevotionalContentService } from '@/lib/db-service';

export async function POST(
    request: NextRequest,
    { params }: { params: { slug: string } }
) {
    try {
        const body = await request.json();
        const { action } = body;

        if (!action || !['like', 'unlike', 'dislike', 'undislike'].includes(action)) {
            return NextResponse.json(
                { success: false, error: 'Invalid action' },
                { status: 400 }
            );
        }

        let updates: { likes?: number; dislikes?: number } = {};

        switch (action) {
            case 'like':
                updates = { likes: 1 };
                break;
            case 'unlike':
                updates = { likes: -1 };
                break;
            case 'dislike':
                updates = { dislikes: 1 };
                break;
            case 'undislike':
                updates = { dislikes: -1 };
                break;
        }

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
