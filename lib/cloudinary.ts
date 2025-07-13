import { v2 as cloudinary, UploadApiOptions } from 'cloudinary';

// Load environment variables in development
if (process.env.NODE_ENV !== 'production') {
  try {
    require('dotenv').config({ path: '.env.local' });
  } catch (error) {
    // dotenv might not be available in all environments
  }
}

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  resource_type: string;
  format: string;
  bytes: number;
  width?: number;
  height?: number;
  duration?: number;
}

export interface MediaFile {
  id: string;
  type: 'image' | 'audio' | 'video';
  url: string;
  publicId: string;
  filename: string;
  size: number;
  format: string;
  width?: number;
  height?: number;
  duration?: number;
  uploadedAt: string;
}

export class CloudinaryService {
  static async uploadMedia(
    file: Buffer | string,
    options: {
      resource_type?: 'image' | 'video' | 'raw' | 'auto';
      folder?: string;
      filename?: string;
      public_id?: string;
    } = {}
  ): Promise<CloudinaryUploadResult> {
    try {
      const uploadOptions: UploadApiOptions = {
        resource_type: options.resource_type || 'auto',
        folder: options.folder,
        public_id: options.public_id,
        ...options
      };

      const result = await cloudinary.uploader.upload(
        typeof file === 'string' ? file : `data:image/jpeg;base64,${file.toString('base64')}`,
        uploadOptions
      );

      return {
        public_id: result.public_id,
        secure_url: result.secure_url,
        resource_type: result.resource_type,
        format: result.format,
        bytes: result.bytes,
        width: result.width,
        height: result.height,
        duration: result.duration,
      };
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw new Error('Failed to upload media to Cloudinary');
    }
  }

  static async deleteMedia(publicId: string): Promise<boolean> {
    try {
      const result = await cloudinary.uploader.destroy(publicId);
      return result.result === 'ok';
    } catch (error) {
      console.error('Cloudinary delete error:', error);
      throw new Error('Failed to delete media from Cloudinary');
    }
  }

  static getOptimizedUrl(
    publicId: string,
    options: {
      width?: number;
      height?: number;
      quality?: string;
      format?: string;
    } = {}
  ): string {
    return cloudinary.url(publicId, {
      secure: true,
      ...options,
    });
  }

  static async getMediaInfo(publicId: string): Promise<any> {
    try {
      return await cloudinary.api.resource(publicId);
    } catch (error) {
      console.error('Error getting media info:', error);
      throw error;
    }
  }

  static async getMediaDetails(publicId: string): Promise<CloudinaryUploadResult | null> {
    try {
      const result = await cloudinary.api.resource(publicId);
      return {
        public_id: result.public_id,
        secure_url: result.secure_url,
        resource_type: result.resource_type,
        format: result.format,
        bytes: result.bytes,
        width: result.width,
        height: result.height,
        duration: result.duration,
      };
    } catch (error) {
      console.error('Cloudinary get details error:', error);
      return null;
    }
  }
}

export default cloudinary; 