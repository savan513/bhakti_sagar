'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AartiSession } from '@/lib/db-service';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Music, 
  Play, 
  Clock, 
  Calendar, 
  Search, 
  Filter,
  X,
  Loader2,
  Heart,
  Star,
  Users
} from 'lucide-react';

export default function AartiPage() {
  const [sessions, setSessions] = useState<AartiSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useLanguage();

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/aarti-sessions');
      const data = await response.json();
      
      if (data.success) {
        setSessions(data.data);
      }
    } catch (error) {
      console.error('Error loading aarti sessions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter sessions based on search only
  const filteredSessions = sessions.filter(session => 
    searchTerm === '' || 
    session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    session.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getImagesCount = (session: AartiSession) => {
    return session.images?.length || 0;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600 text-lg">{t.loadingAartiSessions}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 font-hindi">
            {t.virtualAarti}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.aartiPageDescription}
          </p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder={t.searchAartiSessions}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors flex items-center space-x-2"
              >
                <X className="h-4 w-4" />
                <span>{t.clear}</span>
              </button>
            )}
          </div>
        </div>

        {/* Sessions Grid */}
        {filteredSessions.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🪔</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {t.noAartiSessions}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm ? 
                t.tryAdjustingSearchCriteria : 
                t.noAartiSessionsAvailable
              }
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="bg-primary-600 text-white px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors"
              >
                {t.clearFilters}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSessions.map((session) => (
              <div key={session.id} className="group">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02]">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">🪔</span>
                      <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs font-medium">
                        {t.aarti}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-hindi">
                      {session.title}
                    </h3>
                    <p className="text-orange-100 text-sm overflow-hidden">
                      <span className="block truncate">{session.description}</span>
                    </p>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-gray-600">
                        <Clock className="h-4 w-4 mr-1" />
                        <span className="text-sm">{formatDuration(session.duration)}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users className="h-4 w-4 mr-1" />
                        <span className="text-sm">{getImagesCount(session)} {t.images}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-gray-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span className="text-xs">
                          {new Date(session.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="h-4 w-4 text-gray-400" />
                        <Star className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>

                    {/* Action Button */}
                    <Link
                      href={`/aarti/${session.slug}`}
                      className="group/button w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                    >
                      <Play className="h-5 w-5 group-hover/button:scale-110 transition-transform" />
                      <span className="font-semibold">{t.startAarti}</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <div className="text-4xl mb-4">🙏</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-hindi">
              {t.gainSpiritualExperience}
            </h3>
            <p className="text-gray-600 mb-6">
              {t.connectWithDivine}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center">
                <span className="text-orange-500 mr-1">✨</span>
                {t.interactiveExperience}
              </span>
              <span className="flex items-center">
                <span className="text-orange-500 mr-1">🎵</span>
                {t.sacredAudio}
              </span>
              <span className="flex items-center">
                <span className="text-orange-500 mr-1">📱</span>
                {t.mobileFriendly}
              </span>
              <span className="flex items-center">
                <span className="text-orange-500 mr-1">🪔</span>
                {t.authenticRituals}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 