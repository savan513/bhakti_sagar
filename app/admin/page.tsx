'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminGuard from '@/components/AdminGuard';
import AdminLayout from '@/components/AdminLayout';
import CategoryIcon from '@/components/CategoryIcon';
import { DevotionalContent } from '@/lib/data';
import { Category } from '@/lib/db-service';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Plus,
  FileText,
  Eye,
  TrendingUp,
  Calendar,
  Tag,
  Loader2,
  BarChart3,
  Users,
  Clock
} from 'lucide-react';

interface DashboardStats {
  totalContent: number;
  contentByCategory: Record<string, number>;
  recentContent: DevotionalContent[];
  totalCategories: number;
  contentThisMonth: number;
  contentThisWeek: number;
  totalUsers: number;
}

export default function AdminDashboard() {
  const { t } = useLanguage();
  const [stats, setStats] = useState<DashboardStats>({
    totalContent: 0,
    contentByCategory: {},
    recentContent: [],
    totalCategories: 0,
    contentThisMonth: 0,
    contentThisWeek: 0,
    totalUsers: 0
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      const [contentResponse, categoriesResponse, usersResponse] = await Promise.all([
        fetch('/api/content'),
        fetch('/api/categories'),
        fetch('/api/admin/users')
      ]);

      const [contentData, categoriesData, usersData] = await Promise.all([
        contentResponse.json(),
        categoriesResponse.json(),
        usersResponse.json()
      ]);

      if (contentData.success && categoriesData.success) {
        const content: DevotionalContent[] = contentData.data;
        const categories: Category[] = categoriesData.data;
        const totalUsers = usersData.success ? usersData.data.length : 0;

        setCategories(categories);

        // Calculate statistics
        const now = new Date();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

        const contentByCategory: Record<string, number> = {};
        let contentThisWeek = 0;
        let contentThisMonth = 0;

        content.forEach(item => {
          // Count by category
          contentByCategory[item.categoryId] = (contentByCategory[item.categoryId] || 0) + 1;

          // Count by time
          const publishedDate = new Date(item.publishedAt);
          if (publishedDate >= oneWeekAgo) {
            contentThisWeek++;
          }
          if (publishedDate >= oneMonthAgo) {
            contentThisMonth++;
          }
        });

        // Get recent content (last 5)
        const recentContent = content
          .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
          .slice(0, 5);

        setStats({
          totalContent: content.length,
          contentByCategory,
          recentContent,
          totalCategories: categories.length,
          contentThisMonth,
          contentThisWeek,
          totalUsers
        });
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCategoryInfo = (categoryId: string) => {
    return categories.find((cat: Category) => cat.id === categoryId);
  };

  // Helper function to get color classes
  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string, text: string, progress: string }> = {
      'orange': { bg: 'bg-orange-100', text: 'text-orange-800', progress: 'bg-orange-500' },
      'blue': { bg: 'bg-blue-100', text: 'text-blue-800', progress: 'bg-blue-500' },
      'green': { bg: 'bg-green-100', text: 'text-green-800', progress: 'bg-green-500' },
      'purple': { bg: 'bg-purple-100', text: 'text-purple-800', progress: 'bg-purple-500' },
      'red': { bg: 'bg-red-100', text: 'text-red-800', progress: 'bg-red-500' },
      'yellow': { bg: 'bg-yellow-100', text: 'text-yellow-800', progress: 'bg-yellow-500' },
      'pink': { bg: 'bg-pink-100', text: 'text-pink-800', progress: 'bg-pink-500' },
      'indigo': { bg: 'bg-indigo-100', text: 'text-indigo-800', progress: 'bg-indigo-500' },
      'gray': { bg: 'bg-gray-100', text: 'text-gray-800', progress: 'bg-gray-500' }
    };
    return colorMap[color] || colorMap['gray'];
  };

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
          <div>
            <h1 className="text-2xl font-bold text-gray-900 font-hindi">
              {t.dashboard}
            </h1>
            <p className="text-gray-600">
              {t.manageDevotionalContent}
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <FileText className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t.totalContent}</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalContent}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Tag className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t.categories}</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalCategories}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Calendar className="h-8 w-8 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.contentThisMonth}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">This Week</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.contentThisWeek}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 font-hindi">
              {t.quickActions}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/admin/create"
                className="flex items-center justify-center p-4 bg-primary-50 border border-primary-200 rounded-lg hover:bg-primary-100 transition-colors group"
              >
                <Plus className="h-5 w-5 text-primary-600 mr-2" />
                <span className="font-medium text-primary-700 group-hover:text-primary-800">
                  {t.addNewContent}
                </span>
              </Link>

              <Link
                href="/admin/content"
                className="flex items-center justify-center p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors group"
              >
                <FileText className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-medium text-blue-700 group-hover:text-blue-800">
                  {t.viewAllContent}
                </span>
              </Link>

              <Link
                href="/admin/categories"
                className="flex items-center justify-center p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors group"
              >
                <Tag className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium text-green-700 group-hover:text-green-800">
                  {t.manageCategories}
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Distribution */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 font-hindi">
                {t.categoryDistribution}
              </h2>
              {Object.keys(stats.contentByCategory).length > 0 ? (
                <div className="space-y-3">
                  {Object.entries(stats.contentByCategory)
                    .sort(([, a], [, b]) => (b as number) - (a as number))
                    .map(([categoryId, count]) => {
                      const categoryInfo = getCategoryInfo(categoryId);
                      const percentage = (((count as number) / stats.totalContent) * 100).toFixed(1);
                      const colorClasses = getColorClasses(categoryInfo?.color || 'gray');

                      return (
                        <div key={categoryId} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {categoryInfo && (
                              <CategoryIcon
                                icon={categoryInfo.icon}
                                alt={categoryInfo.label}
                                size="md"
                              />
                            )}
                            <span className="font-medium text-gray-900 font-hindi">
                              {categoryInfo?.label || categoryId}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                              <div
                                className={`${colorClasses.progress} h-2 rounded-full`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-600 w-12 text-right">
                              {count as number}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500">No content available yet</p>
                </div>
              )}
            </div>

            {/* Recent Content */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 font-hindi">
                  Recent Content
                </h2>
                <Link
                  href="/admin/content"
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  View All →
                </Link>
              </div>

              {stats.recentContent.length > 0 ? (
                <div className="space-y-3">
                  {stats.recentContent.map((item: DevotionalContent) => {
                    const categoryInfo = getCategoryInfo(item.categoryId);
                    const colorClasses = getColorClasses(categoryInfo?.color || 'gray');

                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            {categoryInfo && (
                              <CategoryIcon
                                icon={categoryInfo.icon}
                                alt={categoryInfo.label}
                                size="sm"
                              />
                            )}
                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${colorClasses.bg} ${colorClasses.text}`}>
                              {categoryInfo?.label || item.categoryId}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 font-hindi truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-gray-500 flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {new Date(item.publishedAt).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex items-center space-x-1 ml-2">
                          <Link
                            href={`/content/${item.slug}`}
                            className="p-1 text-gray-400 hover:text-primary-600"
                            title="View Content"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link
                            href={`/admin/edit/${item.slug}`}
                            className="p-1 text-gray-400 hover:text-primary-600"
                            title="Edit Content"
                          >
                            <FileText className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500">No content available yet</p>
                  <Link
                    href="/admin/create"
                    className="mt-2 text-sm text-primary-600 hover:text-primary-700"
                  >
                    Add New Content →
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Performance Insights */}
          {stats.totalContent > 0 && (
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 font-hindi">
                Performance Insights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {Math.round(stats.totalContent / Math.max(stats.totalCategories, 1))}
                  </div>
                  <div className="text-sm text-blue-800">
                    Avg Content per Category
                  </div>
                </div>

                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {stats.contentThisMonth > 0 ? Math.round(stats.contentThisMonth / 4) : 0}
                  </div>
                  <div className="text-sm text-green-800">
                    Avg per Week
                  </div>
                </div>

                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {stats.totalContent > 0 ?
                      Object.keys(stats.contentByCategory).length : 0}
                  </div>
                  <div className="text-sm text-orange-800">
                    Active Categories
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </AdminLayout>
    </AdminGuard>
  );
} 