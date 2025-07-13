'use client';

import { useState, useCallback, useEffect } from 'react';
import { Upload, X, Image, AlertCircle, Check, Smile } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface CategoryIconUploaderProps {
  currentIcon?: string;
  onIconChange: (iconUrl: string | null, publicId: string | null) => void;
  className?: string;
  hideLabel?: boolean;
}

interface UploadedIcon {
  url: string;
  publicId: string;
}

type IconMode = 'emoji' | 'image';

export default function CategoryIconUploader({ 
  currentIcon, 
  onIconChange, 
  className = '',
  hideLabel = false
}: CategoryIconUploaderProps) {
  const { t } = useLanguage();
  const [uploadedIcon, setUploadedIcon] = useState<UploadedIcon | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [iconMode, setIconMode] = useState<IconMode>('emoji');
  const [emojiValue, setEmojiValue] = useState('📄');

  // Initialize component state based on currentIcon
  useEffect(() => {
    if (currentIcon) {
      const isUrl = currentIcon.startsWith('http') || currentIcon.startsWith('https');
      if (isUrl) {
        setIconMode('image');
        // Don't set uploadedIcon for existing images - they're already saved
      } else {
        setIconMode('emoji');
        setEmojiValue(currentIcon);
      }
    }
  }, [currentIcon]);

  // Check if current icon is a URL (Cloudinary) or emoji
  const isCurrentIconUrl = currentIcon && (currentIcon.startsWith('http') || currentIcon.startsWith('https'));
  const displayIcon = uploadedIcon?.url || currentIcon;

  const handleFileSelect = useCallback(async (file: File) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError('केवल इमेज फाइलें अपलोड करें');
      return;
    }

    // Validate file size (max 2MB for icons)
    const maxSize = 2 * 1024 * 1024; // 2MB
    if (file.size > maxSize) {
      setUploadError('फाइल का साइज़ 2MB से कम होना चाहिए');
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', 'category_icon');

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        const newIcon: UploadedIcon = {
          url: result.data.url,
          publicId: result.data.publicId
        };
        setUploadedIcon(newIcon);
        setIconMode('image');
        onIconChange(newIcon.url, newIcon.publicId);
      } else {
        setUploadError(result.error || 'अपलोड में त्रुटि हुई');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setUploadError('अपलोड में त्रुटि हुई');
    } finally {
      setIsUploading(false);
    }
  }, [onIconChange]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleRemoveIcon = async () => {
    // Delete from Cloudinary if it's a newly uploaded icon
    if (uploadedIcon?.publicId) {
      try {
        await fetch(`/api/upload?publicId=${uploadedIcon.publicId}`, {
          method: 'DELETE',
        });
      } catch (error) {
        console.error('Error deleting icon:', error);
      }
    }
    
    // Reset state
    setUploadedIcon(null);
    setIconMode('emoji');
    setEmojiValue('📄');
    onIconChange('📄', null);
  };

  const handleSwitchToEmoji = () => {
    // If there's an uploaded icon, delete it from Cloudinary
    if (uploadedIcon?.publicId) {
      handleRemoveIcon();
      return;
    }
    
    setIconMode('emoji');
    setEmojiValue(currentIcon && !isCurrentIconUrl ? currentIcon : '📄');
    onIconChange(emojiValue, null);
  };

  const handleSwitchToImage = () => {
    setIconMode('image');
  };

  const handleEmojiChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmojiValue(value);
    onIconChange(value, null);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header with mode toggles */}
      {!hideLabel && (
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">
            {t.categoryIcon} *
          </label>
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={handleSwitchToEmoji}
              className={`text-xs px-3 py-1 rounded-full transition-colors flex items-center space-x-1 ${
                iconMode === 'emoji' 
                  ? 'bg-primary-100 text-primary-700 border border-primary-200' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200'
              }`}
            >
              <Smile className="h-3 w-3" />
              <span>इमोजी</span>
            </button>
            <button
              type="button"
              onClick={handleSwitchToImage}
              className={`text-xs px-3 py-1 rounded-full transition-colors flex items-center space-x-1 ${
                iconMode === 'image' 
                  ? 'bg-primary-100 text-primary-700 border border-primary-200' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200'
              }`}
            >
              <Image className="h-3 w-3" />
              <span>इमेज</span>
            </button>
          </div>
        </div>
      )}

      {/* Mode toggles when label is hidden */}
      {hideLabel && (
        <div className="flex justify-end">
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={handleSwitchToEmoji}
              className={`text-xs px-3 py-1 rounded-full transition-colors flex items-center space-x-1 ${
                iconMode === 'emoji' 
                  ? 'bg-primary-100 text-primary-700 border border-primary-200' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200'
              }`}
            >
              <Smile className="h-3 w-3" />
              <span>इमोजी</span>
            </button>
            <button
              type="button"
              onClick={handleSwitchToImage}
              className={`text-xs px-3 py-1 rounded-full transition-colors flex items-center space-x-1 ${
                iconMode === 'image' 
                  ? 'bg-primary-100 text-primary-700 border border-primary-200' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200'
              }`}
            >
              <Image className="h-3 w-3" />
              <span>इमेज</span>
            </button>
          </div>
        </div>
      )}

      {/* Current Icon Display */}
      {displayIcon && (
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border">
          <div className="w-12 h-12 bg-white rounded-lg border-2 border-gray-200 flex items-center justify-center overflow-hidden">
            {isCurrentIconUrl || uploadedIcon ? (
              <img 
                src={displayIcon} 
                alt="Category Icon" 
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-2xl">{displayIcon}</span>
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">
              {uploadedIcon ? 'अपलोड किया गया आइकन' : 'मौजूदा आइकन'}
            </p>
            <p className="text-xs text-gray-500">
              {isCurrentIconUrl || uploadedIcon ? 'इमेज फाइल' : 'इमोजी'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemoveIcon}
            className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
            title="आइकन हटाएं"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Content based on mode */}
      {iconMode === 'image' ? (
        /* Image Upload Area */
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            dragActive
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="space-y-3">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
              {isUploading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
              ) : (
                <Upload className="h-6 w-6 text-gray-400" />
              )}
            </div>
            
            <div>
              <p className="text-sm text-gray-600">
                {isUploading ? 'अपलोड हो रहा है...' : 'आइकन अपलोड करने के लिए क्लिक करें या ड्रैग करें'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG, GIF तक 2MB
              </p>
            </div>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={isUploading}
              className="hidden"
              id="icon-upload"
            />
            <label
              htmlFor="icon-upload"
              className={`inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 cursor-pointer ${
                isUploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Image className="h-4 w-4 mr-2" />
              फाइल चुनें
            </label>
          </div>
        </div>
      ) : (
        /* Emoji Input */
        <div className="space-y-2">
          <div className="flex space-x-2">
            <input
              type="text"
              value={emojiValue}
              onChange={handleEmojiChange}
              placeholder="🎵"
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <div className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center bg-gray-50">
              <span className="text-lg">{emojiValue}</span>
            </div>
          </div>
          <p className="text-xs text-gray-500">
            कोई भी इमोजी या यूनिकोड कैरेक्टर दर्ज करें
          </p>
        </div>
      )}

      {/* Error Display */}
      {uploadError && (
        <div className="flex items-center space-x-2 text-red-600 text-sm p-3 bg-red-50 rounded-lg border border-red-200">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Success Message */}
      {uploadedIcon && (
        <div className="flex items-center space-x-2 text-green-600 text-sm p-3 bg-green-50 rounded-lg border border-green-200">
          <Check className="h-4 w-4 flex-shrink-0" />
          <span>आइकन सफलतापूर्वक अपलोड हो गया</span>
        </div>
      )}
    </div>
  );
} 