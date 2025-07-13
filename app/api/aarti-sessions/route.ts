import { NextRequest, NextResponse } from 'next/server';
import { DevotionalContentService } from '@/lib/db-service';

// GET - Get all aarti sessions
export async function GET() {
  try {
    const sessions = await DevotionalContentService.getAartiSessions();
    return NextResponse.json({
      success: true,
      data: sessions
    });
  } catch (error) {
    console.error('Error fetching aarti sessions:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch aarti sessions' },
      { status: 500 }
    );
  }
}

// POST - Create new aarti session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      title, 
      slug, 
      description, 
      audioFile, 
      images, 
      duration, 
      lyrics,
      isActive = true 
    } = body;

    // Validate required fields
    if (!title || !slug || !audioFile) {
      return NextResponse.json(
        { success: false, error: 'Title, slug, and audio file are required' },
        { status: 400 }
      );
    }

    // Validate images is an array (optional but must be array if provided)
    if (images && !Array.isArray(images)) {
      return NextResponse.json(
        { success: false, error: 'Images must be an array' },
        { status: 400 }
      );
    }

    const sessionData = {
      title,
      slug,
      description: description || '',
      audioFile,
      images: images || [],
      duration: duration || 0,
      lyrics: lyrics || '',
      isActive
    };

    const newSession = await DevotionalContentService.createAartiSession(sessionData);
    
    return NextResponse.json({
      success: true,
      data: newSession
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating aarti session:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to create aarti session' },
      { status: 500 }
    );
  }
} 