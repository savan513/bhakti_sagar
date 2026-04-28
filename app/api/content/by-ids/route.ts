import { NextResponse } from 'next/server';
import { DevotionalContentService } from '@/lib/db-service';

export async function POST(request: Request) {
    try {
        const { ids } = await request.json();

        if (!ids || !Array.isArray(ids)) {
            return NextResponse.json(
                { success: false, error: 'Content IDs array is required' },
                { status: 400 }
            );
        }

        // Fetch all content items by their IDs
        const contentPromises = ids.map(id =>
            DevotionalContentService.getContentById(id)
        );

        const results = await Promise.all(contentPromises);
        const validContent = results.filter(content => content !== null);

        return NextResponse.json({
            success: true,
            data: validContent
        });
    } catch (error) {
        console.error('Error fetching content by IDs:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch content' },
            { status: 500 }
        );
    }
}
