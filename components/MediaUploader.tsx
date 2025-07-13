'use client';

import { useState, useRef, useCallback } from 'react';
import { MediaFile } from '@/lib/cloudinary';
import { 
  Upload, 
  X, 
  Image, 
  Music, 
  Video, 
  File,
  Loader2,
  AlertCircle,
  Check
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface MediaUploaderProps {
  onMediaUploaded: (media: MediaFile) => void;
  onMediaRemoved: (mediaId: string) => void;
  existingMedia?: MediaFile[];
  maxFiles?: number;
  acceptedTypes?: string[];
}

export default function MediaUploader({
  onMediaUploaded,
  onMediaRemoved,
  existingMedia = [],
  maxFiles = 10,
  acceptedTypes = ['image/*', 'audio/*', 'video/*']
}: MediaUploaderProps) {
  const { t } = useLanguage();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState<Set<string>>(new Set());
  const [errors, setErrors] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFiles = useCallback(async (files: File[]) => {
    setErrors([]);

    // Check if adding these files would exceed the limit
    if (existingMedia.length + files.length > maxFiles) {
      setErrors([`Maximum ${maxFiles} files allowed`]);
      return;
    }

    for (const file of files) {
      await uploadFile(file);
    }
  }, [existingMedia.length, maxFiles]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, [handleFiles]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  }, [handleFiles]);

  const uploadFile = async (file: File) => {
    const fileId = `${file.name}-${Date.now()}`;
    setUploadingFiles(prev => {
      const newSet = new Set(prev);
      newSet.add(fileId);
      return newSet;
    });

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        onMediaUploaded(result.data);
      } else {
        setErrors(prev => [...prev, result.error || 'Upload failed']);
      }
    } catch (error) {
      setErrors(prev => [...prev, `Failed to upload ${file.name}`]);
    } finally {
      setUploadingFiles(prev => {
        const newSet = new Set(prev);
        newSet.delete(fileId);
        return newSet;
      });
    }
  };

  const handleRemoveMedia = async (media: MediaFile) => {
    try {
      const response = await fetch(`/api/upload?publicId=${media.publicId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        onMediaRemoved(media.id);
      } else {
        setErrors(prev => [...prev, 'Failed to delete media']);
      }
    } catch (error) {
      setErrors(prev => [...prev, 'Failed to delete media']);
    }
  };

  const getMediaIcon = (type: MediaFile['type']) => {
    switch (type) {
      case 'image':
        return <Image className="h-5 w-5" />;
      case 'audio':
        return <Music className="h-5 w-5" />;
      case 'video':
        return <Video className="h-5 w-5" />;
      default:
        return <File className="h-5 w-5" />;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          isDragging 
            ? 'border-primary-500 bg-primary-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-lg font-medium text-gray-700 mb-2">
          {t.uploadMedia}
        </p>
        <p className="text-sm text-gray-500 mb-4">
          {t.dragDropFiles}
        </p>
        <p className="text-xs text-gray-400 mb-4">
          {t.supportedFormats} ({t.maxFileSize}, {maxFiles} files total)
        </p>
        
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="btn-primary"
        >
          {t.chooseFiles}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedTypes.join(',')}
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Error Messages */}
      {errors.length > 0 && (
        <div className="space-y-2">
          {errors.map((error, index) => (
            <div key={index} className="bg-red-50 border border-red-200 rounded-md p-3">
              <div className="flex">
                <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                <div className="ml-3">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Uploading Files */}
      {uploadingFiles.size > 0 && (
        <div className="space-y-2">
          {Array.from(uploadingFiles).map((fileId) => (
            <div key={fileId} className="bg-blue-50 border border-blue-200 rounded-md p-3">
              <div className="flex items-center">
                <Loader2 className="h-5 w-5 text-blue-500 animate-spin flex-shrink-0" />
                <div className="ml-3">
                  <p className="text-sm text-blue-800">{t.uploadingFile}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Existing Media */}
      {existingMedia.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">{t.mediaFiles} ({existingMedia.length})</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {existingMedia.map((media) => (
              <div key={media.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getMediaIcon(media.type)}
                    <span className="font-medium text-gray-900 truncate">
                      {media.filename}
                    </span>
                  </div>
                  <button
                    onClick={() => handleRemoveMedia(media)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Media Preview */}
                {media.type === 'image' && (
                  <div className="mb-3">
                    <img
                      src={media.url}
                      alt={media.filename}
                      className="w-full h-32 object-cover rounded-md"
                    />
                  </div>
                )}

                {media.type === 'audio' && (
                  <div className="mb-3">
                    <audio controls className="w-full">
                      <source src={media.url} />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                )}

                {media.type === 'video' && (
                  <div className="mb-3">
                    <video controls className="w-full h-32 rounded-md">
                      <source src={media.url} />
                      Your browser does not support the video element.
                    </video>
                  </div>
                )}

                {/* Media Info */}
                <div className="text-xs text-gray-500 space-y-1">
                  <div className="flex justify-between">
                    <span>Size:</span>
                    <span>{formatFileSize(media.size)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Format:</span>
                    <span>{media.format ? media.format.toUpperCase() : 'Unknown'}</span>
                  </div>
                  {media.width && media.height && (
                    <div className="flex justify-between">
                      <span>Dimensions:</span>
                      <span>{media.width} × {media.height}</span>
                    </div>
                  )}
                  {media.duration && (
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span>{formatDuration(media.duration)}</span>
                    </div>
                  )}
                </div>

                {/* Copy URL Button */}
                <button
                  onClick={() => navigator.clipboard.writeText(media.url)}
                  className="mt-2 w-full text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 px-2 rounded transition-colors"
                >
                  Copy URL
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 