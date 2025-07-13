import { NextRequest, NextResponse } from 'next/server';
import { DevotionalContentService } from '@/lib/db-service';

interface RouteParams {
  params: {
    id: string;
  };
}

// GET - Get aarti session by ID
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await DevotionalContentService.getAartiSessionById(params.id);
    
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
    console.error('Error fetching aarti session:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch aarti session' },
      { status: 500 }
    );
  }
}

// PUT - Update aarti session
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const body = await request.json();
    const updates = {
      ...(body.title && { title: body.title }),
      ...(body.slug && { slug: body.slug }),
      ...(body.description !== undefined && { description: body.description }),
      ...(body.audioFile && { audioFile: body.audioFile }),
      ...(body.images && { images: body.images }),
      ...(body.duration && { duration: body.duration }),
      ...(body.lyrics !== undefined && { lyrics: body.lyrics }),
      ...(body.isActive !== undefined && { isActive: body.isActive })
    };

    const updatedSession = await DevotionalContentService.updateAartiSession(params.id, updates);
    
    if (!updatedSession) {
      return NextResponse.json(
        { success: false, error: 'Aarti session not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: updatedSession
    });
  } catch (error) {
    console.error('Error updating aarti session:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to update aarti session';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

// DELETE - Delete aarti session (soft delete)
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const deleted = await DevotionalContentService.deleteAartiSession(params.id);
    
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Aarti session not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Aarti session deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting aarti session:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to delete aarti session';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
} 