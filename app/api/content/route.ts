import { NextRequest, NextResponse } from 'next/server';
import { DevotionalContentService } from '@/lib/db-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const limit = searchParams.get('limit');

    if (search) {
      const content = await DevotionalContentService.searchContent(search);
      const categories = await DevotionalContentService.getCategories();
      
      // Join content with category information
      const contentWithCategories = content.map(item => {
        const categoryInfo = categories.find(cat => cat.id === item.categoryId);
        return {
          ...item,
          category: categoryInfo || null
        };
      });
      
      return NextResponse.json({
        success: true,
        data: contentWithCategories
      });
    }

    if (category) {
      // Find category by name to get its ID
      const categories = await DevotionalContentService.getCategories();
      const categoryInfo = categories.find(cat => cat.name === category);
      
      if (!categoryInfo) {
        return NextResponse.json({
          success: false,
          error: 'Category not found'
        }, { status: 404 });
      }
      
      const content = await DevotionalContentService.getContentByCategory(categoryInfo.id);
      
      // Join content with category information
      const contentWithCategories = content.map(item => ({
        ...item,
        category: categoryInfo
      }));
      
      return NextResponse.json({
        success: true,
        data: contentWithCategories
      });
    }

    const limitNum = limit ? parseInt(limit, 10) : undefined;
    const content = limitNum 
      ? await DevotionalContentService.getRecentContent(limitNum)
      : await DevotionalContentService.getAllContent();
    
    const categories = await DevotionalContentService.getCategories();
    
    // Join content with category information
    const contentWithCategories = content.map(item => {
      const categoryInfo = categories.find(cat => cat.id === item.categoryId);
      return {
        ...item,
        category: categoryInfo || null
      };
    });
    
    return NextResponse.json({
      success: true,
      data: contentWithCategories
    });
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const content = await DevotionalContentService.createContent(body);
    return NextResponse.json({ success: true, data: content }, { status: 201 });
  } catch (error) {
    console.error('Error creating content:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to create content' },
      { status: 400 }
    );
  }
} 