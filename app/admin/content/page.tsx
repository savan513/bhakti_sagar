'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminGuard from '@/components/AdminGuard';
import AdminLayout from '@/components/AdminLayout';
import { DevotionalContent } from '@/lib/data';
import { Category } from '@/lib/db-service';
import CategoryIcon from '@/components/CategoryIcon';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Calendar,
  Tag,
  Loader2,
  AlertTriangle,
  X,
  FileText,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ContentManagement() {
  const [content, setContent] = useState<DevotionalContent[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    content: DevotionalContent | null;
  }>({ isOpen: false, content: null });
  const { t } = useLanguage();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [contentResponse, categoriesResponse] = await Promise.all([
        fetch('/api/content'),
        fetch('/api/categories')
      ]);

      const [contentData, categoriesData] = await Promise.all([
        contentResponse.json(),
        categoriesResponse.json()
      ]);

      if (contentData.success) {
        setContent(contentData.data);
      }

      if (categoriesData.success) {
        setCategories(categoriesData.data);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteClick = (contentItem: DevotionalContent) => {
    setDeleteModal({ isOpen: true, content: contentItem });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.content) return;

    try {
      setIsDeleting(deleteModal.content.id);
      const response = await fetch(`/api/content/${deleteModal.content.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setContent(prev => prev.filter(item => item.id !== deleteModal.content!.id));
        alert(t.contentDeleted);
      } else {
        alert(t.error);
      }
    } catch (error) {
      console.error('Error deleting content:', error);
      alert(t.error);
    } finally {
      setIsDeleting(null);
      setDeleteModal({ isOpen: false, content: null });
    }
  };

  const getCategoryInfo = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId);
  };

  // Filter content based on search and category
  const filteredContent = content.filter(item => {
    const matchesSearch = !searchTerm ||
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = !selectedCategory || item.categoryId === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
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
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 font-hindi">
                {t.contentManagement}
              </h1>
              <p className="text-gray-600">
                {t.totalContent} {content.length}, {filteredContent.length} {t.viewAll}
              </p>
            </div>
            <Link
              href="/admin/create"
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>{t.createNewContent}</span>
            </Link>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input pl-10"
                />
              </div>

              {/* Category Filter */}
              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="input pl-10 appearance-none"
                  >
                    <option value="">{t.allCategories}</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.icon && (category.icon.startsWith('http') || category.icon.startsWith('https')) ? '🖼️' : category.icon} {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {(searchTerm || selectedCategory) && (
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('');
                    }}
                    className="btn-secondary flex items-center space-x-1"
                  >
                    <X className="h-4 w-4" />
                    <span>{t.clearFilters}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Content List */}
          {filteredContent.length === 0 ? (
            <div className="bg-white rounded-lg shadow border border-gray-200 p-12">
              <div className="text-center">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {t.noContentFound}
                </h3>
                <p className="text-gray-500 mb-6">
                  {searchTerm || selectedCategory ?
                    t.adjustSearchCriteria :
                    t.addFirstContent
                  }
                </p>
                <Link href="/admin/create" className="btn-primary">
                  {t.createNewContent}
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t.contentTitle}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t.categories}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t.publishedDate}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t.contentTags}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t.interactions}
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t.actions}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredContent.map((item) => {
                      const categoryInfo = getCategoryInfo(item.categoryId);

                      return (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="max-w-xs">
                              <div className="text-sm font-medium text-gray-900 font-hindi truncate">
                                {item.title}
                              </div>
                              <div className="text-sm text-gray-500 truncate">
                                {item.description}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {categoryInfo && (
                              <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-${categoryInfo.color}-100 text-${categoryInfo.color}-800`}>
                                <CategoryIcon icon={categoryInfo.icon} size="sm" />
                                <span>{categoryInfo.label}</span>
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center text-sm text-gray-500">
                              <Calendar className="h-4 w-4 mr-1" />
                              {new Date(item.publishedAt).toLocaleDateString('hi-IN')}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {item.tags.slice(0, 2).map((tag, index) => (
                                <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                  {tag}
                                </span>
                              ))}
                              {item.tags.length > 2 && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                  +{item.tags.length - 2}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center text-green-600" title="Likes">
                                <ThumbsUp className="h-3 w-3 mr-1" />
                                {item.likes || 0}
                              </div>
                              <div className="flex items-center text-red-600" title="Dislikes">
                                <ThumbsDown className="h-3 w-3 mr-1" />
                                {item.dislikes || 0}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end space-x-2">
                              <Link
                                href={`/content/${item.slug}`}
                                className="text-gray-400 hover:text-primary-600"
                                title={t.viewAll}
                              >
                                <Eye className="h-4 w-4" />
                              </Link>
                              <Link
                                href={`/admin/edit/${item.slug}`}
                                className="text-gray-400 hover:text-blue-600"
                                title={t.editContent}
                              >
                                <Edit className="h-4 w-4" />
                              </Link>
                              <button
                                onClick={() => handleDeleteClick(item)}
                                className="text-gray-400 hover:text-red-600"
                                title={t.deleteContent}
                                disabled={isDeleting === item.id}
                              >
                                {isDeleting === item.id ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Trash2 className="h-4 w-4" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Delete Modal */}
        {deleteModal.isOpen && deleteModal.content && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <div className="flex items-center justify-center mx-auto w-12 h-12 rounded-full bg-red-100 mb-4">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {t.confirmDelete}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {t.deleteConfirmMessage}
                  </p>
                  <p className="text-sm font-medium text-gray-900 mb-6 font-hindi">
                    &quot;{deleteModal.content.title}&quot;
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={() => setDeleteModal({ isOpen: false, content: null })}
                      className="btn-secondary"
                    >
                      {t.cancel}
                    </button>
                    <button
                      onClick={handleDeleteConfirm}
                      className="btn-danger"
                      disabled={isDeleting === deleteModal.content.id}
                    >
                      {isDeleting === deleteModal.content.id ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          {t.loading}
                        </>
                      ) : (
                        t.deleteContent
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </AdminLayout>
    </AdminGuard>
  );
} 