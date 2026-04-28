'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { DevotionalContent } from '@/lib/data';
import { Category } from '@/lib/db-service';
import MediaDisplay from '@/components/MediaDisplay';
import CategoryIcon from '@/components/CategoryIcon';
import InteractionButtons from '@/components/InteractionButtons';
import { ArrowLeft, Calendar, Tag, Share2, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

interface PageProps {
  params: {
    slug: string;
  };
}

export default function ContentPage({ params }: PageProps) {
  const [content, setContent] = useState<DevotionalContent & { category?: Category | null } | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notFoundError, setNotFoundError] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [contentResponse, categoriesResponse] = await Promise.all([
          fetch('/api/content'),
          fetch('/api/categories')
        ]);

        const [contentData, categoriesData] = await Promise.all([
          contentResponse.json(),
          categoriesResponse.json()
        ]);

        if (categoriesData.success) {
          setCategories(categoriesData.data);
        }

        if (contentData.success) {
          const foundContent = contentData.data.find((item: DevotionalContent) => item.slug === params.slug);
          if (foundContent) {
            setContent(foundContent);
          } else {
            setNotFoundError(true);
          }
        }
      } catch (error) {
        console.error('Error loading data:', error);
        setNotFoundError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [params.slug]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('hi-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryInfo = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId);
  };

  const shareContent = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: content?.title,
          text: content?.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-600 mx-auto mb-6"></div>
          <p className="text-gray-600 font-hindi text-lg">{t.loading}</p>
        </div>
      </div>
    );
  }

  if (notFoundError || !content) {
    notFound();
  }

  const categoryInfo = getCategoryInfo(content.categoryId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-4">
        {/* Back Navigation */}
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium transition-colors duration-200 group"
          >
            <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
            {t.backToHome}
          </Link>
        </div>

        {/* Content Header - Compact Version */}
        <header className="mb-6">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-hindi leading-tight">
            {content.title}
          </h1>

          {/* Meta Information Row */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-${categoryInfo?.color || 'orange'}-100 to-${categoryInfo?.color || 'orange'}-200 text-${categoryInfo?.color || 'orange'}-800 shadow-sm`}>
              <CategoryIcon
                icon={categoryInfo?.icon || '📄'}
                alt={categoryInfo?.label || content.categoryId}
                size="sm"
              />
              <span className="font-bold">{categoryInfo?.label || content.categoryId}</span>
            </span>
            <div className="flex items-center text-sm text-gray-600 bg-white px-3 py-1.5 rounded-full shadow-sm">
              <Calendar className="h-3 w-3 mr-1" />
              <time dateTime={content.publishedAt}>
                {formatDate(content.publishedAt)}
              </time>
            </div>
            <button
              onClick={shareContent}
              className="inline-flex items-center text-sm text-gray-600 hover:text-orange-600 bg-white px-3 py-1.5 rounded-full shadow-sm transition-colors duration-200"
            >
              <Share2 className="h-3 w-3 mr-1" />
              {t.share}
            </button>

            {/* Interaction Buttons (Like, Dislike, Favorite) */}
            <div className="flex items-center ml-auto sm:ml-0 bg-white px-3 py-1.5 rounded-full shadow-sm">
              <InteractionButtons
                slug={content.slug}
                contentId={content.id}
                initialLikes={content.likes}
                initialDislikes={content.dislikes}
                size="md"
              />
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4 border border-orange-100">
            <p className="text-lg text-gray-700 leading-relaxed font-hindi">
              {content.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center text-sm text-gray-600 mr-2">
              <Tag className="h-3 w-3 mr-1" />
              <span className="font-medium">{t.tags}:</span>
            </div>
            {content.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-block bg-orange-100 text-orange-800 text-xs font-medium px-2 py-1 rounded-full hover:bg-orange-200 transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Media Display - Moved above content */}
        {content.media && content.media.length > 0 && (
          <div className="mb-6">
            <MediaDisplay mediaFiles={content.media} />
          </div>
        )}

        {/* Content Body */}
        <article className="mb-8">
          <div className="flex items-center mb-4">
            <BookOpen className="h-5 w-5 text-orange-600 mr-2" />
            <h2 className="text-xl font-bold text-gray-900 font-hindi">{t.mainContent}</h2>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-orange-100">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 h-1"></div>
            <div
              className="p-6 md:p-8 prose prose-lg max-w-none spiritual-content ql-editor"
              dangerouslySetInnerHTML={{ __html: content.content }}
              style={{
                fontSize: '1.1rem',
                lineHeight: '1.7',
                fontFamily: 'system-ui, -apple-system, sans-serif'
              }}
            />
          </div>
        </article>

        {/* Other Categories Section */}
        {categories.length > 1 && (
          <div className="mb-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-orange-100">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-3">
                <h3 className="text-white font-semibold text-lg flex items-center">
                  <Tag className="h-4 w-4 mr-2" />
                  {t.otherCategories}
                </h3>
              </div>

              <div className="p-4">
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {categories
                    .filter(cat => cat.id !== content.categoryId)
                    .slice(0, 12)
                    .map((category) => (
                      <Link
                        key={category.id}
                        href={`/category/${category.name}`}
                        className="group bg-gradient-to-br from-gray-50 to-white p-3 rounded-lg border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all duration-200 hover:-translate-y-1"
                      >
                        <div className="flex flex-col items-center text-center space-y-2">
                          <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                            <CategoryIcon
                              icon={category.icon}
                              alt={category.label}
                              size="sm"
                            />
                          </div>
                          <span className="text-xs font-medium text-gray-700 group-hover:text-orange-600 transition-colors duration-200 text-center">
                            {category.label}
                          </span>
                        </div>
                      </Link>
                    ))}
                </div>

                {categories.length > 13 && (
                  <div className="mt-4 text-center">
                    <Link
                      href="/categories"
                      className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium transition-colors duration-200 text-sm"
                    >
                      {t.viewAllCategories}
                      <ArrowLeft className="h-3 w-3 ml-2 rotate-180" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="bg-white rounded-lg shadow-lg p-4 border border-orange-100">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2.5 rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-md hover:shadow-lg text-sm"
            >
              {t.viewAllContent}
            </Link>
            <Link
              href={`/category/${categoryInfo?.name || content.categoryId}`}
              className="inline-flex items-center bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2.5 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-md hover:shadow-lg text-sm"
            >
              {t.moreSameCategory}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
} 