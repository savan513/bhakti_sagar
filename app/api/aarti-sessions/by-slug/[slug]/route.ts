import { NextRequest, NextResponse } from 'next/server';
import { DevotionalContentService } from '@/lib/db-service';

interface RouteParams {
  params: {
    slug: string;
  };
}

// GET - Get aarti session by slug
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await DevotionalContentService.getAartiSessionBySlug(params.slug);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Aarti session not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: session
    });
  } catch (error) {
    console.error('Error fetching aarti session by slug:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch aarti session' },
      { status: 500 }
    );
  }
} 