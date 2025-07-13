'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AdminGuard from '@/components/AdminGuard';
import AdminLayout from '@/components/AdminLayout';
import ReactQuillEditor from '@/components/ReactQuillEditor';
import MediaUploader from '@/components/MediaUploader';
import CategoryIcon from '@/components/CategoryIcon';
import { DevotionalContent } from '@/lib/data';
import { Category } from '@/lib/db-service';
import { MediaFile } from '@/lib/cloudinary';
import { ArrowLeft, Save, AlertCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Validation error interface
interface ValidationError {
  field: string;
  message: string;
}

// Client-side validation function
function validateContentData(data: Partial<DevotionalContent>, t: any): ValidationError[] {
  const errors: ValidationError[] = [];
  
  if (!data.title?.trim()) {
    errors.push({ field: 'title', message: t.titleRequired });
  }
  
  if (!data.slug?.trim()) {
    errors.push({ field: 'slug', message: 'स्लग आवश्यक है' });
  } else if (!/^[a-z0-9-]+$/.test(data.slug)) {
    errors.push({ field: 'slug', message: 'स्लग में केवल छोटे अक्षर, संख्या और हाइफन हो सकते हैं' });
  }
  
  if (!data.description?.trim()) {
    errors.push({ field: 'description', message: t.descriptionRequired });
  }
  
  if (!data.categoryId) {
    errors.push({ field: 'categoryId', message: t.categoryRequired });
  }
  
  if (!data.publishedAt) {
    errors.push({ field: 'publishedAt', message: 'प्रकाशन दिनांक आवश्यक है' });
  }
  
  if (!data.content?.trim()) {
    errors.push({ field: 'content', message: t.contentRequired });
  }
  
  return errors;
}

export default function CreateContent() {
  const router = useRouter();
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    categoryId: '' as DevotionalContent['categoryId'],
    tags: '',
    publishedAt: new Date().toISOString().split('T')[0],
    content: ''
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setIsLoadingCategories(true);
      const response = await fetch('/api/categories');
      const data = await response.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      slug: prev.slug === '' ? generateSlug(title) : prev.slug
    }));
  };

  const handleTagsChange = (tagsString: string) => {
    setFormData(prev => ({
      ...prev,
      tags: tagsString
    }));
  };

  const handleContentChange = (content: string) => {
    setFormData(prev => ({
      ...prev,
      content
    }));
  };

  const handleMediaUploaded = (media: MediaFile) => {
    setMediaFiles(prev => [...prev, media]);
  };

  const handleMediaRemoved = (mediaId: string) => {
    setMediaFiles(prev => prev.filter(media => media.id !== mediaId));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setSuccessMessage('');
    setIsLoading(true);

    try {
      const tagsArray = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      const contentData: Omit<DevotionalContent, 'id'> = {
        title: formData.title,
        slug: formData.slug,
        description: formData.description,
        categoryId: formData.categoryId,
        tags: tagsArray,
        publishedAt: formData.publishedAt,
        content: formData.content,
        media: mediaFiles.length > 0 ? mediaFiles : undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const validationErrors = validateContentData(contentData, t);
      if (validationErrors.length > 0) {
        setErrors(validationErrors);
        setIsLoading(false);
        return;
      }

      const response = await fetch('/api/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contentData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setSuccessMessage(t.contentSaved);
      
      // Redirect to edit page after short delay
      setTimeout(() => {
          router.push(`/admin/edit/${result.data.slug}`);
      }, 1500);
      } else {
        setErrors([{ field: 'general', message: result.error || 'सामग्री बनाने में त्रुटि हुई' }]);
      }

    } catch (error) {
      setErrors([{ field: 'general', message: 'सामग्री बनाने में त्रुटि हुई' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const getFieldError = (fieldName: string) => {
    return errors.find(error => error.field === fieldName)?.message;
  };

  if (isLoadingCategories) {
    return (
      <AdminGuard>
        <AdminLayout>
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-gray-600">{t.loading}</p>
            </div>
          </div>
        </AdminLayout>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="max-w-4xl space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                href="/admin/content"
                className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                {t.back}
              </Link>
              <div>
              <h1 className="text-2xl font-bold text-gray-900 font-hindi">
                  {t.createNewContent}
              </h1>
                <p className="text-gray-600">
                  {t.createNewContentMessage}
                </p>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="bg-green-50 border border-green-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-800">
                    {successMessage}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Messages */}
          {errors.filter(error => error.field === 'general').map((error, index) => (
            <div key={index} className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                <div className="ml-3">
                  <p className="text-sm text-red-800">{error.message}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 bg-white shadow rounded-lg p-6">
              {/* Title */}
              <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                {t.contentTitle} *
                </label>
                <input
                  type="text"
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 ${
                  getFieldError('title') ? 'border-red-300' : ''
                  }`}
                placeholder={t.titlePlaceholder}
                />
                {getFieldError('title') && (
                  <p className="mt-1 text-sm text-red-600">{getFieldError('title')}</p>
                )}
              </div>

              {/* Slug */}
              <div>
              <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
                  स्लग (URL) *
                </label>
                <input
                  type="text"
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 ${
                  getFieldError('slug') ? 'border-red-300' : ''
                  }`}
                placeholder="content-slug"
                />
                {getFieldError('slug') && (
                  <p className="mt-1 text-sm text-red-600">{getFieldError('slug')}</p>
                )}
              </div>

              {/* Description */}
              <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                {t.contentDescription} *
                </label>
                <textarea
                  id="description"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 ${
                  getFieldError('description') ? 'border-red-300' : ''
                  }`}
                placeholder={t.descriptionPlaceholder}
                />
                {getFieldError('description') && (
                  <p className="mt-1 text-sm text-red-600">{getFieldError('description')}</p>
                )}
              </div>

                {/* Category */}
                <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                {t.selectCategory} *
                  </label>
                  <select
                    id="category"
                value={formData.categoryId}
                onChange={(e) => setFormData(prev => ({ ...prev, categoryId: e.target.value as DevotionalContent['categoryId'] }))}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 ${
                  getFieldError('categoryId') ? 'border-red-300' : ''
                    }`}
                  >
                <option value="">{t.selectCategory}</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.icon && (category.icon.startsWith('http') || category.icon.startsWith('https')) ? '🖼️' : category.icon} {category.label}
                  </option>
                ))}
                  </select>
              {getFieldError('categoryId') && (
                <p className="mt-1 text-sm text-red-600">{getFieldError('categoryId')}</p>
                  )}
                </div>

            {/* Tags */}
            <div>
              <label htmlFor="tags" className="block text-sm font-medium text-gray-700">
                {t.contentTags}
              </label>
              <input
                type="text"
                id="tags"
                value={formData.tags}
                onChange={(e) => handleTagsChange(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                placeholder={t.tagsPlaceholder}
              />
            </div>

                {/* Published Date */}
                <div>
              <label htmlFor="publishedAt" className="block text-sm font-medium text-gray-700">
                {t.publishedDate} *
                  </label>
                  <input
                    type="date"
                    id="publishedAt"
                    value={formData.publishedAt}
                    onChange={(e) => setFormData(prev => ({ ...prev, publishedAt: e.target.value }))}
                className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 ${
                  getFieldError('publishedAt') ? 'border-red-300' : ''
                    }`}
                  />
                  {getFieldError('publishedAt') && (
                    <p className="mt-1 text-sm text-red-600">{getFieldError('publishedAt')}</p>
                  )}
              </div>

              {/* Content */}
              <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.contentBody} *
                </label>
              <ReactQuillEditor
                  value={formData.content}
                onChange={handleContentChange}
                placeholder="सामग्री यहाँ लिखें..."
                />
                {getFieldError('content') && (
                  <p className="mt-1 text-sm text-red-600">{getFieldError('content')}</p>
                )}
              </div>

            {/* Media Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                मीडिया फाइलें (वैकल्पिक)
              </label>
              <p className="text-sm text-gray-500 mb-4">
                अपनी सामग्री के साथ चित्र, ऑडियो या वीडियो फाइलें जोड़ें
              </p>
              <MediaUploader
                onMediaUploaded={handleMediaUploaded}
                onMediaRemoved={handleMediaRemoved}
                existingMedia={mediaFiles}
                maxFiles={10}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-3">
              <Link
                href="/admin/content"
                className="btn-secondary"
              >
                {t.cancel}
              </Link>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex items-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.loading}</span>
                  </>
                ) : (
                  <>
                <Save className="h-4 w-4" />
                    <span>{t.saveContent}</span>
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