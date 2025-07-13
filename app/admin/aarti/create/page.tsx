'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AdminGuard from '@/components/AdminGuard';
import AdminLayout from '@/components/AdminLayout';
import MediaUploader from '@/components/MediaUploader';
import { MediaFile } from '@/lib/cloudinary';
import { ArrowLeft, Save, AlertCircle, Loader2, Music, Image, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Validation error interface
interface ValidationError {
  field: string;
  message: string;
}

export default function CreateAartiSession() {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    lyrics: '',
    isActive: true
  });
  const [audioFile, setAudioFile] = useState<MediaFile | null>(null);
  const [images, setImages] = useState<MediaFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const router = useRouter();

  useEffect(() => {
    // Auto-generate slug from title
    if (formData.title) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .trim();
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.title]);

  const handleAudioUploaded = (media: MediaFile) => {
    setAudioFile(media);
  };

  const handleAudioRemoved = () => {
    setAudioFile(null);
  };

  const handleImagesUploaded = (mediaFile: MediaFile) => {
    setImages(prev => [...prev, mediaFile]);
  };

  const handleImageRemoved = (publicId: string) => {
    setImages(prev => prev.filter(img => img.publicId !== publicId));
  };

  const validateForm = (): ValidationError[] => {
    const newErrors: ValidationError[] = [];

    if (!formData.title.trim()) {
      newErrors.push({ field: 'title', message: 'Title is required' });
    }

    if (!formData.slug.trim()) {
      newErrors.push({ field: 'slug', message: 'Slug is required' });
    }

    if (!audioFile) {
      newErrors.push({ field: 'audioFile', message: 'Audio file is required' });
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors([]);

    try {
      const sessionData = {
        ...formData,
        audioFile,
        images,
        duration: audioFile?.duration ? Math.round(audioFile.duration) : 0
      };

      const response = await fetch('/api/aarti-sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sessionData),
      });

      const data = await response.json();

      if (data.success) {
        router.push('/admin/aarti');
      } else {
        setErrors([{ field: 'general', message: data.error || 'Failed to create aarti session' }]);
      }
    } catch (error) {
      console.error('Error creating aarti session:', error);
      setErrors([{ field: 'general', message: 'An unexpected error occurred' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const getFieldError = (fieldName: string) => {
    return errors.find(error => error.field === fieldName)?.message;
  };

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center space-x-4">
              <Link
                href="/admin/aarti"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Aarti Management
              </Link>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mt-4 font-hindi">
              नया आरती सेशन बनाएं (Create New Aarti Session)
            </h1>
          </div>

          {/* Error Messages */}
          {errors.length > 0 && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-red-800 mb-2">
                    Please correct the following errors:
                  </h3>
                  <ul className="text-sm text-red-700 space-y-1">
                    {errors.map((error, index) => (
                      <li key={index}>• {error.message}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Basic Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${getFieldError('title') ? 'border-red-300' : 'border-gray-300'}`}
                    placeholder="e.g., Hanuman Aarti"
                  />
                  {getFieldError('title') && (
                    <p className="text-red-600 text-sm mt-1">{getFieldError('title')}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${getFieldError('slug') ? 'border-red-300' : 'border-gray-300'}`}
                    placeholder="hanuman-aarti"
                  />
                  {getFieldError('slug') && (
                    <p className="text-red-600 text-sm mt-1">{getFieldError('slug')}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.isActive ? 'true' : 'false'}
                    onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.value === 'true' }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={3}
                  placeholder="Brief description of the aarti..."
                />
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lyrics (Optional)
                </label>
                <textarea
                  value={formData.lyrics}
                  onChange={(e) => setFormData(prev => ({ ...prev, lyrics: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={6}
                  placeholder="Enter the aarti lyrics in Hindi or English..."
                />
              </div>
            </div>

            {/* Audio File Upload */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Music className="h-5 w-5 mr-2 text-primary-600" />
                Audio File *
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Upload the aarti audio file. Supported formats: MP3, WAV, OGG, M4A
              </p>
              <MediaUploader
                onMediaUploaded={handleAudioUploaded}
                onMediaRemoved={handleAudioRemoved}
                existingMedia={audioFile ? [audioFile] : []}
                maxFiles={1}
                acceptedTypes={['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/m4a']}
              />
              {getFieldError('audioFile') && (
                <p className="text-red-600 text-sm mt-2">{getFieldError('audioFile')}</p>
              )}
            </div>

            {/* God Images Upload */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Image className="h-5 w-5 mr-2 text-primary-600" />
                God/Goddess Images (Optional)
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Upload images of gods/goddesses that users can choose from during this aarti. You can upload multiple images.
              </p>
              <MediaUploader
                onMediaUploaded={handleImagesUploaded}
                onMediaRemoved={(publicId) => handleImageRemoved(publicId)}
                existingMedia={images}
                maxFiles={10}
                acceptedTypes={['image/jpeg', 'image/jpg', 'image/png', 'image/webp']}
              />
              
              {/* Images Preview */}
              {images.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Uploaded Images ({images.length})
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {images.map((image) => (
                      <div key={image.publicId} className="relative group">
                        <img
                          src={image.url}
                          alt="God image"
                          className="w-full h-20 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => handleImageRemoved(image.publicId)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-3">
              <Link
                href="/admin/aarti"
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Create Aarti Session</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </AdminLayout>
    </AdminGuard>
  );
} 