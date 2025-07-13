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

interface PageProps {
  params: {
    id: string;
  };
}

export default function EditAartiSession({ params }: PageProps) {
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
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const router = useRouter();
  const { t } = useLanguage();

  useEffect(() => {
    loadAartiSession();
  }, [params.id]);

  const loadAartiSession = async () => {
    try {
      setIsInitialLoading(true);
      const response = await fetch(`/api/aarti-sessions/${params.id}`);
      const data = await response.json();

      if (data.success) {
        const session = data.data;
        setFormData({
          title: session.title || '',
          slug: session.slug || '',
          description: session.description || '',
          lyrics: session.lyrics || '',
          isActive: session.isActive
        });
        setAudioFile(session.audioFile || null);
        setImages(session.images || []);
      } else {
        setErrors([{ field: 'general', message: 'Failed to load aarti session' }]);
      }
    } catch (error) {
      console.error('Error loading aarti session:', error);
      setErrors([{ field: 'general', message: 'An unexpected error occurred' }]);
    } finally {
      setIsInitialLoading(false);
    }
  };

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

      const response = await fetch(`/api/aarti-sessions/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sessionData),
      });

      const data = await response.json();

      if (data.success) {
        router.push('/admin/aarti');
      } else {
        setErrors([{ field: 'general', message: data.error || 'Failed to update aarti session' }]);
      }
    } catch (error) {
      console.error('Error updating aarti session:', error);
      setErrors([{ field: 'general', message: 'An unexpected error occurred' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const getFieldError = (fieldName: string) => {
    return errors.find(error => error.field === fieldName)?.message;
  };

  if (isInitialLoading) {
    return (
      <AdminGuard>
        <AdminLayout>
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading aarti session...</p>
            </div>
          </div>
        </AdminLayout>
      </AdminGuard>
    );
  }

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
              आरती सेशन संपादित करें (Edit Aarti Session)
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
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Brief description of the aarti session"
                />
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lyrics
                </label>
                <textarea
                  value={formData.lyrics}
                  onChange={(e) => setFormData(prev => ({ ...prev, lyrics: e.target.value }))}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Aarti lyrics (optional)"
                />
              </div>

              <div className="mt-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">
                    Make this aarti session active (visible to users)
                  </span>
                </label>
              </div>
            </div>

            {/* Audio File */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Music className="h-5 w-5 mr-2" />
                Audio File *
              </h2>
              
              <div className="space-y-4">
                {audioFile ? (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">
                        {audioFile.filename}
                      </span>
                      <button
                        type="button"
                        onClick={handleAudioRemoved}
                        className="text-red-600 hover:text-red-800"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <audio controls className="w-full">
                      <source src={audioFile.url} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                    <p className="text-xs text-gray-500 mt-1">
                      Duration: {audioFile.duration ? Math.round(audioFile.duration) : 0} seconds
                    </p>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    <MediaUploader
                      onMediaUploaded={handleAudioUploaded}
                      onMediaRemoved={handleAudioRemoved}
                      acceptedTypes={['audio/mpeg', 'audio/mp3', 'audio/ogg', 'audio/wav', 'audio/m4a', 'audio/aac', 'audio/wma', 'audio/flac', 'audio/webm']}
                      maxFiles={1}
                    />
                  </div>
                )}
                {getFieldError('audioFile') && (
                  <p className="text-red-600 text-sm">{getFieldError('audioFile')}</p>
                )}
              </div>
            </div>

            {/* Images */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Image className="h-5 w-5 mr-2" />
                Images (Optional, max 10)
              </h2>
              
              <div className="space-y-4">
                {images.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {images.map((image) => (
                      <div key={image.id} className="relative bg-gray-50 rounded-lg overflow-hidden">
                        <img
                          src={image.url}
                          alt={image.filename}
                          className="w-full h-32 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleImageRemoved(image.publicId)}
                          className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                        <div className="p-2">
                          <p className="text-xs text-gray-600 truncate">{image.filename}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {images.length < 10 && (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    <MediaUploader
                      onMediaUploaded={handleImagesUploaded}
                      onMediaRemoved={handleImageRemoved}
                      acceptedTypes={['image/jpeg', 'image/jpg', 'image/png', 'image/webp']}
                      maxFiles={1}
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      {images.length}/10 images uploaded
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-end space-x-4">
              <Link
                href="/admin/aarti"
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Update Aarti Session</span>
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