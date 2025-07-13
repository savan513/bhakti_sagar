'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminGuard from '@/components/AdminGuard';
import AdminLayout from '@/components/AdminLayout';
import { AartiSession } from '@/lib/db-service';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Play,
  Pause,
  Image,
  Music,
  Calendar,
  Clock,
  Loader2,
  Search,
  Filter,
  X
} from 'lucide-react';

export default function AartiManagement() {
  const { t } = useLanguage();
  const [sessions, setSessions] = useState<AartiSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    session: AartiSession | null;
  }>({ isOpen: false, session: null });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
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

  const handleDeleteClick = (session: AartiSession) => {
    setDeleteModal({ isOpen: true, session });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.session) return;

    try {
      setIsDeleting(deleteModal.session.id);
      const response = await fetch(`/api/aarti-sessions/${deleteModal.session.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setSessions(sessions.filter(s => s.id !== deleteModal.session!.id));
        setDeleteModal({ isOpen: false, session: null });
      } else {
        console.error('Failed to delete aarti session');
      }
    } catch (error) {
      console.error('Error deleting aarti session:', error);
    } finally {
      setIsDeleting(null);
    }
  };

  // Filter sessions based on search
  const filteredSessions = sessions.filter(session => 
    searchTerm === '' || 
    session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    session.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get images count for a session
  const getImagesCount = (session: AartiSession) => {
    return session.images?.length || 0;
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getTotalImages = () => {
    return sessions.reduce((total, session) => total + getImagesCount(session), 0);
  };

  const getTotalDuration = () => {
    return sessions.reduce((total, session) => total + session.duration, 0);
  };

  if (isLoading) {
    return (
      <AdminGuard>
        <AdminLayout>
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-gray-600">{t.loadingAartiSessionsAdmin}</p>
            </div>
          </div>
        </AdminLayout>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 font-hindi">
                {t.aartiManagement}
              </h1>
              <p className="text-gray-600">
                {t.totalSessionsFiltered.replace('{total}', sessions.length.toString()).replace('{filtered}', filteredSessions.length.toString())}
              </p>
            </div>
            <div className="flex space-x-3">
              <Link
                href="/admin/aarti/create"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>{t.createAartiSession}</span>
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Music className="h-8 w-8 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t.totalAartiSessions}</p>
                  <p className="text-2xl font-bold text-gray-900">{sessions.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Image className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Images</p>
                  <p className="text-2xl font-bold text-gray-900">{getTotalImages()}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Clock className="h-8 w-8 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Duration</p>
                  <p className="text-2xl font-bold text-gray-900">{formatDuration(getTotalDuration())}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder={t.searchAartiSessionsAdmin}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <X className="h-4 w-4" />
                  <span>{t.clear}</span>
                </button>
              )}
            </div>
          </div>

          {/* Sessions List */}
          <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
            {filteredSessions.length === 0 ? (
              <div className="text-center py-12">
                <Music className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {sessions.length === 0 ? t.noAartiSessions : t.noSessionsFound}
                </h3>
                <p className="text-gray-600 mb-6">
                  {sessions.length === 0 
                    ? t.startByCreatingFirstSession
                    : t.tryAdjustingSearchCriteria
                  }
                </p>
                {sessions.length === 0 && (
                  <Link
                    href="/admin/aarti/create"
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors inline-flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>{t.createFirstSession}</span>
                  </Link>
                )}
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filteredSessions.map((session) => (
                  <div key={session.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 font-hindi truncate">
                            {session.title}
                          </h3>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            session.isActive 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {session.isActive ? t.active : t.inactive}
                          </span>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {session.description || t.noDescriptionProvided}
                        </p>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{formatDuration(session.duration)}</span>
                          </div>
                          <div className="flex items-center">
                            <Image className="h-4 w-4 mr-1" />
                            <span>{getImagesCount(session)} {t.images}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{new Date(session.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <Link
                          href={`/aarti/${session.slug}`}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                          title={t.previewAarti}
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/aarti/edit/${session.id}`}
                          className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                          title={t.editSession}
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteClick(session)}
                          disabled={isDeleting === session.id}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
                          title={t.deleteSession}
                        >
                          {isDeleting === session.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Delete Confirmation Modal */}
          {deleteModal.isOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg max-w-md w-full p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {t.deleteAartiSession}
                </h3>
                <p className="text-gray-600 mb-4">
                  {t.deleteAartiConfirmMessage.replace('{title}', deleteModal.session?.title || '')}
                </p>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setDeleteModal({ isOpen: false, session: null })}
                    disabled={isDeleting !== null}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={handleDeleteConfirm}
                    disabled={isDeleting !== null}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
                  >
                    {isDeleting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{t.deleting}</span>
                      </>
                    ) : (
                      <span>{t.delete}</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </AdminLayout>
    </AdminGuard>
  );
} 