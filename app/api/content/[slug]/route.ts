import { NextRequest, NextResponse } from 'next/server';
import { DevotionalContentService } from '@/lib/db-service';

interface RouteParams {
  params: {
    slug: string;
  };
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const content = await DevotionalContentService.getContentBySlug(params.slug);
    
    if (!content) {
      return NextResponse.json(
        { success: false, error: 'Content not found' },
        { status: 404 }
      );
    }

    // Get categories and join with content
    const categories = await DevotionalContentService.getCategories();
    const categoryInfo = categories.find(cat => cat.id === content.categoryId);
    
    const contentWithCategory = {
      ...content,
      category: categoryInfo || null
    };

    return NextResponse.json({
      success: true,
      data: contentWithCategory
    });
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const body = await request.json();
    const content = await DevotionalContentService.updateContent(params.slug, body);
    
    if (!content) {
      return NextResponse.json(
        { success: false, error: 'Content not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: content });
  } catch (error) {
    console.error('Error updating content:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to update content' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const success = await DevotionalContentService.deleteContent(params.slug);
    
    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Content not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: 'Content deleted successfully' });
  } catch (error) {
    console.error('Error deleting content:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete content' },
      { status: 500 }
    );
  }
} 