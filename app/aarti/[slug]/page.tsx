'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { AartiSession } from '@/lib/db-service';
import { MediaFile } from '@/lib/cloudinary';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  RotateCcw,
  Sparkles,
  Heart,
  Star,
  CheckCircle,
  Loader2,
  Info,
  X,
  Settings,
  Image as ImageIcon
  } from 'lucide-react';

export default function AartiExperience() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const { t } = useLanguage();

  // State management
  const [session, setSession] = useState<AartiSession | null>(null);
  const [selectedImage, setSelectedImage] = useState<MediaFile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showImageSelector, setShowImageSelector] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showInstructions, setShowInstructions] = useState(false);
  
  // Interactive diya state
  const [diyaPosition, setDiyaPosition] = useState({ x: 50, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [diyaTrail, setDiyaTrail] = useState<Array<{ x: number; y: number; opacity: number }>>([]);
  
  // Refs
  const audioRef = useRef<HTMLAudioElement>(null);
  const diyaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadSession();
  }, [slug]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    // Update progress
    const interval = setInterval(() => {
      if (audioRef.current && isPlaying) {
        setCurrentTime(audioRef.current.currentTime);
        setDuration(audioRef.current.duration || 0);
        
        // Check if aarti is near completion
        if (audioRef.current.currentTime >= (audioRef.current.duration || 0) * 0.9 && !isCompleted) {
          setIsCompleted(true);
          triggerCelebration();
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, isCompleted]);

  useEffect(() => {
    // Clean up sparkles and trails
    const interval = setInterval(() => {
      setSparkles(prev => prev.filter(sparkle => Date.now() - sparkle.id < 2000));
      setDiyaTrail(prev => prev.map(point => ({ ...point, opacity: point.opacity * 0.85 }))
        .filter(point => point.opacity > 0.05));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Auto-hide controls after inactivity
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const resetTimeout = () => {
      clearTimeout(timeout);
      setShowControls(true);
      timeout = setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3000);
    };

    resetTimeout();
    window.addEventListener('mousemove', resetTimeout);
    window.addEventListener('touchstart', resetTimeout);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('mousemove', resetTimeout);
      window.removeEventListener('touchstart', resetTimeout);
    };
  }, [isPlaying]);

  const loadSession = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/aarti-sessions/by-slug/${slug}`);
      const data = await response.json();
      
      if (data.success) {
        setSession(data.data);
        if (data.data.images && data.data.images.length > 0) {
          setSelectedImage(data.data.images[0]);
        }
      } else {
        router.push('/aarti');
      }
    } catch (error) {
      console.error('Error loading aarti session:', error);
      router.push('/aarti');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeToggle = () => {
    if (audioRef.current) {
      const newVolume = volume > 0 ? 0 : 0.7;
      setVolume(newVolume);
      audioRef.current.volume = newVolume;
    }
  };

  const handleRestart = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      setIsCompleted(false);
      setShowCelebration(false);
      setDiyaPosition({ x: 50, y: 50 });
      setDiyaTrail([]);
      setSparkles([]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !diyaContainerRef.current) return;

    const rect = diyaContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setDiyaPosition({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
    
    // Auto-play aarti when dragging starts
    if (audioRef.current && !isPlaying) {
      audioRef.current.play();
      setIsPlaying(true);
    }
    
    // Add sparkles with reduced frequency
    if (Math.random() > 0.7) { // Reduced from always generating to 30% chance
      addSparkle(x, y);
    }
    
    // Add to trail with better smoothing
    setDiyaTrail(prev => [...prev.slice(-8), { x, y, opacity: 1 }]); // Reduced trail length
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !diyaContainerRef.current) return;
    e.preventDefault();

    const rect = diyaContainerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;

    setDiyaPosition({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
    
    // Auto-play aarti when dragging starts
    if (audioRef.current && !isPlaying) {
      audioRef.current.play();
      setIsPlaying(true);
    }
    
    // Add sparkles with reduced frequency
    if (Math.random() > 0.6) { // Reduced frequency for touch as well
      addSparkle(x, y);
    }
    
    // Add to trail with better smoothing
    setDiyaTrail(prev => [...prev.slice(-8), { x, y, opacity: 1 }]); // Reduced trail length
  };

  const addSparkle = (x: number, y: number) => {
    const numSparkles = isDragging ? 1 : 1; // Reduced from 3 to 1
    for (let i = 0; i < numSparkles; i++) {
      const sparkle = {
        id: Date.now() + Math.random() + i,
        x: x + (Math.random() - 0.5) * 8, // Reduced spread from 15 to 8
        y: y + (Math.random() - 0.5) * 8
      };
      setSparkles(prev => [...prev, sparkle]);
    }
  };

  const triggerCelebration = () => {
    setShowCelebration(true);
    // Add celebration sparkles with reduced count
    for (let i = 0; i < 15; i++) { // Reduced from 30 to 15
      setTimeout(() => {
        addSparkle(Math.random() * 100, Math.random() * 100);
      }, i * 120); // Slightly longer delay
    }
    
    setTimeout(() => {
      setShowCelebration(false);
    }, 5000);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleImageSelect = (image: MediaFile) => {
    setSelectedImage(image);
    setShowImageSelector(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <Loader2 className="h-16 w-16 animate-spin text-orange-500 mx-auto mb-6" />
            <div className="absolute inset-0 h-16 w-16 animate-ping rounded-full bg-orange-200 mx-auto"></div>
          </div>
          <p className="text-gray-700 text-xl font-medium">{t.loadingAartiSession}</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="text-8xl mb-6">🪔</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.sessionNotFound}</h2>
          <p className="text-gray-600 mb-8 text-lg">{t.sessionNotFoundMessage}</p>
          <Link
            href="/aarti"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl text-lg font-semibold"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            {t.backToAartiSessions}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 relative overflow-hidden pt-20">
              {/* Custom CSS for cursor styling and smooth animations */}
        <style jsx>{`
          .diya-cursor {
            cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%23f97316' d='M12 2L8 6h8l-4-4zm0 20l4-4H8l4 4zm8-8l-4-4v8l4-4zm-16 0l4-4v8l-4-4z'/%3E%3C/svg%3E") 12 12, crosshair;
          }
          
          .diya-cursor:active {
            cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%23ea580c' d='M12 2L8 6h8l-4-4zm0 20l4-4H8l4 4zm8-8l-4-4v8l4-4zm-16 0l4-4v8l-4-4z'/%3E%3C/svg%3E") 12 12, crosshair;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-3px); }
          }

          @keyframes ping {
            75%, 100% {
              transform: scale(2);
              opacity: 0;
            }
          }

          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.7;
            }
          }
        `}</style>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={session.audioFile.url}
        onEnded={() => {
          setIsPlaying(false);
          setIsCompleted(true);
          triggerCelebration();
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration);
          }
        }}
      />

      {/* Always Visible Back Arrow */}
      <div className="fixed top-24 left-4 z-50">
        <Link
          href="/aarti"
          className="flex items-center px-3 py-2 bg-white/90 hover:bg-white backdrop-blur-md text-gray-700 hover:text-orange-600 transition-all duration-300 rounded-full shadow-lg hover:shadow-xl border border-white/20 text-sm"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span className="font-medium hidden sm:inline">{t.backToAartiSessions}</span>
          <span className="font-medium sm:hidden">Back</span>
        </Link>
      </div>

      {/* Action Buttons - Always Visible */}
      <div className="fixed top-24 right-4 z-50 flex items-center space-x-2">
        {session.images && session.images.length > 0 && (
          <button
            onClick={() => setShowImageSelector(true)}
            className="p-2 sm:p-3 bg-white/90 hover:bg-white backdrop-blur-md text-gray-700 hover:text-orange-600 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl border border-white/20"
            title={t.chooseImage}
          >
            <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        )}
        <button
          onClick={() => setShowInstructions(!showInstructions)}
          className="p-2 sm:p-3 bg-white/90 hover:bg-white backdrop-blur-md text-gray-700 hover:text-orange-600 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl border border-white/20"
          title={t.howToPerformAarti}
        >
          <Info className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      {/* Instructions Overlay */}
      {showInstructions && (
        <div className="fixed top-36 right-4 z-40 w-80 max-w-[calc(100vw-2rem)]">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 flex items-center">
                <Info className="h-4 w-4 mr-2 text-orange-500" />
                {t.howToPerformAarti}
              </h3>
              <button
                onClick={() => setShowInstructions(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-4 w-4 text-gray-500" />
              </button>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-start space-x-2">
                <span className="flex-shrink-0 w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-semibold">1</span>
                <p>{t.clickPlayToStart}</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="flex-shrink-0 w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-semibold">2</span>
                <p>{t.moveMouseOrFinger}</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="flex-shrink-0 w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-semibold">3</span>
                <p>{t.moveDiyaInCircles}</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="flex-shrink-0 w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-semibold">4</span>
                <p>{t.watchSparklesAndFeel}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Selector Modal */}
      {showImageSelector && session.images && session.images.length > 0 && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{t.chooseGodGoddessImage}</h2>
                <button
                  onClick={() => setShowImageSelector(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="h-6 w-6 text-gray-600" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {session.images.map((image, index) => (
                  <div
                    key={image.publicId}
                    className={`relative cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                      selectedImage?.publicId === image.publicId 
                        ? 'ring-4 ring-orange-500 shadow-lg' 
                        : 'hover:shadow-lg'
                    }`}
                    onClick={() => handleImageSelect(image)}
                  >
                    <div className="aspect-square">
                      <img
                        src={image.url}
                        alt={`God image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {selectedImage?.publicId === image.publicId && (
                      <div className="absolute inset-0 bg-orange-500/20 flex items-center justify-center">
                        <CheckCircle className="h-8 w-8 text-white drop-shadow-lg" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Image Container - Full Screen */}
      <div className="relative h-[calc(100vh-5rem)] flex items-center justify-center">
        <div className="relative w-full h-full max-w-none">
          {/* Image with optimized full-screen sizing */}
          <div className="relative w-full h-full">
            {selectedImage ? (
              <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50">
                <img
                  src={selectedImage.url}
                  alt="Selected deity"
                  className="max-w-full max-h-full object-contain"
                  style={{
                    width: 'auto',
                    height: 'auto',
                    maxWidth: '95vw',
                    maxHeight: '85vh'
                  }}
                />
              </div>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-6">🙏</div>
                  <p className="text-gray-600 text-lg mb-4">{t.noImageSelected}</p>
                  {session.images && session.images.length > 0 && (
                    <button
                      onClick={() => setShowImageSelector(true)}
                      className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg font-medium"
                    >
                      {t.chooseImage}
                    </button>
                  )}
                </div>
              </div>
            )}
            
            {/* Interactive Diya Overlay - Only on image area */}
            <div
              ref={diyaContainerRef}
              className="absolute inset-0 diya-cursor touch-none"
              onMouseMove={handleMouseMove}
              onMouseDown={(e) => {
                // Only start dragging if clicking on image area
                if (selectedImage) {
                  setIsDragging(true);
                }
              }}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onTouchMove={handleTouchMove}
              onTouchStart={() => {
                if (selectedImage) {
                  setIsDragging(true);
                }
              }}
              onTouchEnd={() => setIsDragging(false)}
            >
              {/* Enhanced Diya Trail - Smoother */}
              {diyaTrail.map((point, index) => (
                <div
                  key={index}
                  className="absolute w-3 h-3 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full pointer-events-none transition-opacity duration-300 ease-out"
                  style={{
                    left: `${point.x}%`,
                    top: `${point.y}%`,
                    opacity: point.opacity * 0.5, // Reduced opacity
                    transform: 'translate(-50%, -50%)',
                    boxShadow: `0 0 ${point.opacity * 15}px rgba(255, 165, 0, ${point.opacity * 0.6})` // Reduced glow
                  }}
                />
              ))}
              
              {/* Enhanced Sparkles - Reduced */}
              {sparkles.map((sparkle) => (
                <div
                  key={sparkle.id}
                  className="absolute pointer-events-none animate-pulse"
                  style={{
                    left: `${sparkle.x}%`,
                    top: `${sparkle.y}%`,
                    transform: 'translate(-50%, -50%)',
                    animationDuration: '1s'
                  }}
                >
                  <Sparkles className="h-4 w-4 text-yellow-400 drop-shadow-md" /> {/* Reduced size */}
                </div>
              ))}
              
              {/* Enhanced Diya - Bold and Non-blinking */}
              <div
                className="absolute transition-all duration-200 ease-out pointer-events-none"
                style={{
                  left: `${diyaPosition.x}%`,
                  top: `${diyaPosition.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="relative flex items-center justify-center">
                  {/* Enhanced Glow effect - Steady */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full blur-xl opacity-60 w-24 h-24"
                    style={{
                      animation: isDragging ? 'pulse 0.8s ease-in-out infinite' : 'none'
                    }}
                  ></div>
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-full blur-lg opacity-40 w-28 h-28"
                    style={{
                      animation: isDragging ? 'pulse 1.2s ease-in-out infinite' : 'none',
                      animationDelay: '0.4s'
                    }}
                  ></div>
                  
                  {/* Main Diya - Bold and Steady */}
                  <div 
                    className="relative text-7xl font-bold drop-shadow-2xl filter brightness-110 contrast-125"
                    style={{
                      textShadow: '0 0 20px rgba(255, 165, 0, 0.8), 0 0 40px rgba(255, 69, 0, 0.6)',
                      transform: isDragging ? 'scale(1.1)' : 'scale(1)',
                      transition: 'transform 0.2s ease-out'
                    }}
                  >
                    🪔
                  </div>
                  
                  {/* Enhanced Flame effect - Steady with subtle movement */}
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <div 
                      className="w-6 h-6 bg-gradient-to-t from-orange-600 via-yellow-500 to-yellow-300 rounded-full opacity-95 shadow-xl"
                      style={{
                        animation: isDragging ? 'bounce 0.6s ease-in-out infinite' : 'float 2s ease-in-out infinite',
                        filter: 'brightness(1.2)'
                      }}
                    ></div>
                    <div 
                      className="absolute inset-0 bg-gradient-to-t from-orange-400 to-yellow-200 rounded-full blur-sm"
                      style={{
                        animation: 'pulse 1.5s ease-in-out infinite'
                      }}
                    ></div>
                  </div>
                  
                  {/* Enhanced Ring effect when dragging - Smoother */}
                  {isDragging && (
                    <>
                      <div 
                        className="absolute inset-0 border-3 border-orange-400 rounded-full w-28 h-28 opacity-80"
                        style={{
                          animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite'
                        }}
                      ></div>
                      <div 
                        className="absolute inset-0 border-2 border-yellow-400 rounded-full w-32 h-32 opacity-60"
                        style={{
                          animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
                          animationDelay: '0.3s'
                        }}
                      ></div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Floating Audio Controls */}
      <div className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40 transition-all duration-300 ${showControls ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-white/20 p-3">
          <div className="flex items-center space-x-3">
            {/* Progress indicator - more compact */}
            <div className="hidden sm:flex items-center text-xs text-gray-600 min-w-[60px]">
              <span className="text-xs">{formatTime(currentTime)}</span>
              <span className="mx-1 text-xs">/</span>
              <span className="text-xs">{formatTime(duration)}</span>
            </div>
            
            {/* Progress bar - more compact */}
            <div className="w-24 sm:w-32">
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-red-500 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Control buttons - more compact */}
            <div className="flex items-center space-x-1.5">
              <button
                onClick={handlePlayPause}
                className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 ml-0.5" />
                )}
              </button>
              
              <button
                onClick={handleVolumeToggle}
                className="flex items-center justify-center w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-all duration-200 hover:scale-105"
              >
                {volume > 0 ? (
                  <Volume2 className="h-3.5 w-3.5" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
              </button>
              
              <button
                onClick={handleRestart}
                className="flex items-center justify-center w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-all duration-200 hover:scale-105"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Volume slider - more compact */}
            <div className="hidden lg:flex items-center space-x-1.5 min-w-[80px]">
              <Volume2 className="h-3 w-3 text-gray-500" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-16 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Completion Status - more compact */}
      {isCompleted && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-40">
          <div className="bg-green-50/95 backdrop-blur-md border border-green-200 rounded-xl p-4 shadow-xl max-w-xs">
            <div className="flex items-center space-x-2 mb-2 justify-center">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <h3 className="text-base font-semibold text-green-900">{t.aartiComplete}</h3>
            </div>
            <p className="text-green-700 text-xs mb-3 text-center">
              {t.divineBlessingsMessage}
            </p>
            <button
              onClick={handleRestart}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-md text-sm font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.performAgain}</span>
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Celebration Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/30 via-red-500/30 to-pink-500/30 animate-pulse"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 animate-ping"></div>
          
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="text-9xl mb-6 animate-bounce drop-shadow-2xl">🎉</div>
            <h2 className="text-5xl font-bold text-white mb-4 drop-shadow-2xl animate-pulse">
              {t.blessed}
            </h2>
            <p className="text-white text-xl drop-shadow-lg">
              {t.yourAartiCompleted}
            </p>
            
            {/* Floating hearts */}
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
              <Heart className="h-8 w-8 text-red-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
            <div className="absolute -top-8 left-1/4 transform -translate-x-1/2">
              <Star className="h-6 w-6 text-yellow-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
            <div className="absolute -top-8 right-1/4 transform translate-x-1/2">
              <Star className="h-6 w-6 text-yellow-400 animate-bounce" style={{ animationDelay: '0.6s' }} />
            </div>
          </div>
        </div>
      )}

      {/* Touch indicator for mobile */}
      <div className="fixed bottom-4 left-4 z-30 md:hidden">
        <div className="bg-black/30 text-white text-xs px-3 py-2 rounded-full backdrop-blur-sm">
          {isDragging ? '✋ Dragging diya' : '👆 Touch & drag diya'}
        </div>
      </div>
    </div>
  );
} 