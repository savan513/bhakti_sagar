import { NextRequest, NextResponse } from 'next/server';
import { CloudinaryService, MediaFile } from '@/lib/cloudinary';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const type = formData.get('type') as string; // 'category_icon' or undefined
    
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file size (max 50MB, but 2MB for category icons)
    const maxSize = type === 'category_icon' ? 2 * 1024 * 1024 : 50 * 1024 * 1024;
    if (file.size > maxSize) {
      const maxSizeText = type === 'category_icon' ? '2MB' : '50MB';
      return NextResponse.json(
        { success: false, error: `File size too large. Maximum size is ${maxSizeText}.` },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      // Images
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp',
      // Audio (not for category icons)
      ...(type !== 'category_icon' ? ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/m4a'] : []),
      // Video (not for category icons)
      ...(type !== 'category_icon' ? ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo', 'video/webm'] : [])
    ];

    if (!allowedTypes.includes(file.type)) {
      const errorMessage = type === 'category_icon' 
        ? 'Only image files are supported for category icons.'
        : 'File type not supported. Please upload images, audio, or video files.';
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Determine resource type and folder based on file type and upload type
    let resourceType: 'image' | 'video' | 'raw' = 'image';
    let folder = 'bhakti_sagar';
    
    if (type === 'category_icon') {
      resourceType = 'image';
      folder = 'bhakti_sagar/category_icons';
    } else {
      if (file.type.startsWith('video/')) {
        resourceType = 'video';
      } else if (file.type.startsWith('audio/')) {
        resourceType = 'raw'; // Audio files are uploaded as raw
      }
    }

    // Upload to Cloudinary
    const result = await CloudinaryService.uploadMedia(buffer, {
      resource_type: resourceType,
      folder: folder,
      public_id: `${Date.now()}-${file.name.replace(/\.[^/.]+$/, "")}`,
    });

    // Create media file object
    const mediaFile: MediaFile = {
      id: `media_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: file.type.startsWith('image/') ? 'image' : 
            file.type.startsWith('video/') ? 'video' : 'audio',
      url: result.secure_url,
      publicId: result.public_id,
      filename: file.name,
      size: result.bytes,
      format: result.format,
      width: result.width,
      height: result.height,
      duration: result.duration,
      uploadedAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      data: mediaFile
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { success: false, error: 'Upload failed. Please try again.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const publicId = searchParams.get('publicId');

    if (!publicId) {
      return NextResponse.json(
        { success: false, error: 'Public ID is required' },
        { status: 400 }
      );
    }

    // Delete from Cloudinary
    const result = await CloudinaryService.deleteMedia(publicId);

    return NextResponse.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { success: false, error: 'Delete failed. Please try again.' },
      { status: 500 }
    );
  }
} 