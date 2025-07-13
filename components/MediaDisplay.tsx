'use client';

import { useState } from 'react';
import { MediaFile } from '@/lib/cloudinary';
import { Image, Music, Video, Download, X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface MediaDisplayProps {
  mediaFiles: MediaFile[];
  className?: string;
}

export default function MediaDisplay({ mediaFiles, className = '' }: MediaDisplayProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<{ [key: string]: boolean }>({});

  if (!mediaFiles || mediaFiles.length === 0) {
    return null;
  }

  // Separate media by type
  const images = mediaFiles.filter(media => media.type === 'image');
  const videos = mediaFiles.filter(media => media.type === 'video');
  const audios = mediaFiles.filter(media => media.type === 'audio');

  const openImageModal = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeImageModal = () => {
    setSelectedImageIndex(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImageIndex === null) return;
    
    if (direction === 'prev') {
      setSelectedImageIndex(selectedImageIndex > 0 ? selectedImageIndex - 1 : images.length - 1);
    } else {
      setSelectedImageIndex(selectedImageIndex < images.length - 1 ? selectedImageIndex + 1 : 0);
    }
  };

  const togglePlay = (mediaId: string) => {
    setIsPlaying(prev => ({
      ...prev,
      [mediaId]: !prev[mediaId]
    }));
  };

  // Enhanced download function that actually downloads files locally
  const downloadFile = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'download';
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback to opening in new tab
      window.open(url, '_blank');
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Photo Gallery */}
      {images.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-3">
            <h3 className="text-white font-semibold text-lg flex items-center">
              <Image className="h-4 w-4 mr-2" />
              फोटो गैलरी ({images.length})
            </h3>
          </div>
          
          {images.length === 1 ? (
            // Single image display
            <div className="p-4">
              <div 
                className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden cursor-pointer group max-h-80"
                onClick={() => openImageModal(0)}
              >
                <img
                  src={images[0].url}
                  alt="Content image"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white rounded-full p-3">
                    <Image className="h-6 w-6 text-gray-700" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Multiple images grid
            <div className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {images.map((image, index) => (
                  <div
                    key={image.id}
                    className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer group"
                    onClick={() => openImageModal(index)}
                  >
                    <img
                      src={image.url}
                      alt={`Gallery image ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white rounded-full p-2">
                        <Image className="h-4 w-4 text-gray-700" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Video Section */}
      {videos.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-red-500 to-pink-600 px-4 py-3">
            <h3 className="text-white font-semibold text-lg flex items-center">
              <Video className="h-4 w-4 mr-2" />
              वीडियो ({videos.length})
            </h3>
          </div>
          
          <div className="p-4 space-y-4">
            {videos.map((video) => (
              <div key={video.id} className="bg-gray-50 rounded-lg overflow-hidden">
                <div className="aspect-video bg-gray-900 relative max-h-64">
                  <video 
                    controls 
                    className="w-full h-full"
                    preload="metadata"
                    poster={video.url.replace(/\.[^/.]+$/, ".jpg")} // Try to get thumbnail
                  >
                    <source src={video.url} />
                    Your browser does not support the video element.
                  </video>
                </div>
                <div className="p-3 flex justify-between items-center">
                  <span className="text-sm text-gray-600">वीडियो फाइल</span>
                  <button
                    onClick={() => downloadFile(video.url, video.filename)}
                    className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    डाउनलोड करें
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Audio Section */}
      {audios.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-teal-600 px-4 py-3">
            <h3 className="text-white font-semibold text-lg flex items-center">
              <Music className="h-4 w-4 mr-2" />
              ऑडियो ({audios.length})
            </h3>
          </div>
          
          <div className="p-4 space-y-4">
            {audios.map((audio) => (
              <div key={audio.id} className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                    <Music className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <audio 
                    controls 
                    className="w-full h-10"
                    style={{ borderRadius: '6px' }}
                  >
                    <source src={audio.url} />
                    Your browser does not support the audio element.
                  </audio>
                  
                  <div className="flex justify-center">
                    <button
                      onClick={() => downloadFile(audio.url, audio.filename)}
                      className="inline-flex items-center text-sm text-teal-600 hover:text-teal-800 transition-colors bg-white px-3 py-1.5 rounded-lg shadow-sm"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      डाउनलोड करें
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Image Modal - Fixed to show full images properly */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center p-8">
            {/* Close button - Better positioning and visibility */}
            <button
              onClick={closeImageModal}
              className="absolute top-4 right-4 z-20 bg-black bg-opacity-60 hover:bg-opacity-80 text-white rounded-full p-3 transition-all duration-200 shadow-lg"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation buttons - Better positioning and visibility */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => navigateImage('prev')}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-60 hover:bg-opacity-80 text-white rounded-full p-3 transition-all duration-200 shadow-lg"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={() => navigateImage('next')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-60 hover:bg-opacity-80 text-white rounded-full p-3 transition-all duration-200 shadow-lg"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            {/* Image - Fixed container to ensure full image is visible */}
            <div className="flex items-center justify-center w-full h-full">
              <img
                src={images[selectedImageIndex].url}
                alt={`Gallery image ${selectedImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
                style={{ maxWidth: '90vw', maxHeight: '90vh' }}
              />
            </div>

            {/* Image counter - Better positioning */}
            {images.length > 1 && (
              <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-white px-4 py-2 rounded-full text-sm font-medium">
                {selectedImageIndex + 1} / {images.length}
              </div>
            )}

            {/* Download button - Better positioning and visibility */}
            <div className="absolute bottom-4 right-4 z-20">
              <button
                onClick={() => downloadFile(images[selectedImageIndex].url, images[selectedImageIndex].filename)}
                className="bg-black bg-opacity-60 hover:bg-opacity-80 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center shadow-lg"
              >
                <Download className="h-4 w-4 mr-2" />
                डाउनलोड करें
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 