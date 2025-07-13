import { NextRequest, NextResponse } from 'next/server';
import { dbService } from '@/lib/db-service';

export interface Category {
  id: string;
  name: string;
  label: string;
  description: string;
  icon: string;
  iconPublicId?: string; // For Cloudinary icon uploads
  color: string;
  createdAt: string;
  updatedAt: string;
}

// GET - Get all categories
export async function GET() {
  try {
    const categories = await dbService.getCategories();
    return NextResponse.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

// POST - Create new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, label, description, icon, iconPublicId, color } = body;

    // Validate required fields
    if (!name || !label) {
      return NextResponse.json(
        { success: false, error: 'Name and label are required' },
        { status: 400 }
      );
    }

    const categoryData: Omit<Category, 'id' | 'createdAt' | 'updatedAt'> = {
      name,
      label,
      description: description || '',
      icon: icon || '📄',
      iconPublicId: iconPublicId || undefined,
      color: color || 'blue'
    };

    const newCategory = await dbService.createCategory(categoryData);
    
    return NextResponse.json({
      success: true,
      data: newCategory
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create category' },
      { status: 500 }
    );
  }
} 