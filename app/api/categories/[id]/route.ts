import { NextRequest, NextResponse } from 'next/server';
import { dbService } from '@/lib/db-service';

interface RouteParams {
  params: {
    id: string;
  };
}

// GET - Get category by ID
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const category = await dbService.getCategoryById(params.id);
    
    if (!category) {
      return NextResponse.json(
        { success: false, error: 'Category not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: category
    });
  } catch (error) {
    console.error('Error fetching category:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch category' },
      { status: 500 }
    );
  }
}

// PUT - Update category
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const body = await request.json();
    const { name, label, description, icon, iconPublicId, color } = body;

    const updates = {
      ...(name && { name }),
      ...(label && { label }),
      ...(description !== undefined && { description }),
      ...(icon && { icon }),
      ...(iconPublicId !== undefined && { iconPublicId }),
      ...(color && { color })
    };

    const updatedCategory = await dbService.updateCategory(params.id, updates);
    
    if (!updatedCategory) {
      return NextResponse.json(
        { success: false, error: 'Category not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: updatedCategory
    });
  } catch (error) {
    console.error('Error updating category:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to update category';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

// DELETE - Delete category
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const deleted = await dbService.deleteCategory(params.id);
    
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Category not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting category:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to delete category';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
} 