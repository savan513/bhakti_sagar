'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { DevotionalContent } from '@/lib/data';
import { Category } from '@/lib/db-service';
import ContentCard from '@/components/ContentCard';
import CategoryIcon from '@/components/CategoryIcon';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

interface PageProps {
  params: {
    categoryName: string;
  };
}

export default function CategoryPage({ params }: PageProps) {
  const [content, setContent] = useState<(DevotionalContent & { category?: Category | null })[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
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
          
          // Find the current category by name
          const category = categoriesData.data.find((cat: Category) => cat.name === params.categoryName);
          if (category) {
            setCurrentCategory(category);
          } else {
            setNotFoundError(true);
            return;
          }
        }
        
        if (contentData.success) {
          // Filter content by categoryId (not category name)
          const category = categoriesData.data.find((cat: Category) => cat.name === params.categoryName);
          if (category) {
            const filteredContent = contentData.data.filter((item: DevotionalContent & { category?: Category | null }) => 
              item.categoryId === category.id
            );
            setContent(filteredContent);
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
  }, [params.categoryName]);

  const otherCategories = categories.filter(cat => cat.name !== params.categoryName);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cream-50 to-saffron-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-hindi">{t.loading}</p>
        </div>
      </div>
    );
  }

  if (notFoundError || !currentCategory) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-saffron-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link 
            href="/" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToHome}
          </Link>
        </div>

        {/* Category Header - Compact Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-16 h-16 rounded-full bg-${currentCategory.color}-100 flex items-center justify-center shadow-lg overflow-hidden`}>
                <CategoryIcon 
                  icon={currentCategory.icon} 
                  alt={currentCategory.label}
                  size="xl"
                />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 font-hindi">
                  {currentCategory.label}
                </h1>
                <p className="text-gray-600 font-serif mt-1">
                  {currentCategory.description}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-${currentCategory.color}-100 text-${currentCategory.color}-800`}>
                <Calendar className="h-4 w-4 mr-1" />
                <span>{content.length} {t.content}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content Grid */}
        {content.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {content.map((item, index) => (
              <ContentCard 
                key={item.id} 
                content={item} 
                categories={categories}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center py-12"
          >
            <div className={`text-6xl mb-6 text-${currentCategory.color}-300`}>
              <CategoryIcon 
                icon={currentCategory.icon} 
                alt={currentCategory.label}
                size="xl"
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 font-hindi">
              {t.noContentYet}
            </h2>
            <p className="text-gray-600 mb-8">
              {t.contentComingSoon}
            </p>
            <Link href="/" className="btn-primary">
              {t.viewAllContent}
            </Link>
          </motion.div>
        )}

        {/* Other Categories */}
        {otherCategories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4 font-hindi">
                {t.otherCategories}
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full"></div>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                {t.exploreOtherCategories}
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {otherCategories.slice(0, 6).map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    href={`/category/${category.name}`}
                    className="group block relative overflow-hidden"
                  >
                    <div className={`
                      relative p-6 bg-gradient-to-br from-white to-${category.color}-50 
                      rounded-2xl shadow-lg border border-${category.color}-100
                      transform transition-all duration-300 ease-out
                      hover:scale-105 hover:shadow-2xl hover:border-${category.color}-300
                      hover:-translate-y-2
                    `}>
                      {/* Background Pattern */}
                      <div className={`
                        absolute inset-0 bg-gradient-to-br from-${category.color}-50/20 to-${category.color}-100/30 
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300
                      `}></div>
                      
                      {/* Icon Container */}
                      <div className={`
                        relative w-16 h-16 mx-auto mb-4 rounded-2xl 
                        bg-gradient-to-br from-${category.color}-100 to-${category.color}-200
                        flex items-center justify-center shadow-lg
                        transform transition-all duration-300
                        group-hover:scale-110 group-hover:rotate-6
                        group-hover:shadow-xl
                      `}>
                        <div className={`
                          text-3xl text-${category.color}-600 
                          transform transition-all duration-300
                          group-hover:scale-110
                        `}>
                          <CategoryIcon 
                            icon={category.icon} 
                            alt={category.label}
                            size="lg"
                          />
                        </div>
                        
                        {/* Glow Effect */}
                        <div className={`
                          absolute inset-0 rounded-2xl bg-${category.color}-400 
                          opacity-0 group-hover:opacity-20 blur-xl 
                          transition-opacity duration-300
                        `}></div>
                      </div>
                      
                      {/* Category Label */}
                      <h3 className={`
                        text-center text-sm font-bold text-gray-800 font-hindi
                        transform transition-all duration-300
                        group-hover:text-${category.color}-800
                        group-hover:scale-105
                      `}>
                        {category.label}
                      </h3>
                      
                      {/* Hover Indicator */}
                      <div className={`
                        absolute bottom-0 left-0 right-0 h-1
                        bg-gradient-to-r from-${category.color}-400 to-${category.color}-600
                        transform scale-x-0 group-hover:scale-x-100
                        transition-transform duration-300 ease-out
                        rounded-b-2xl
                      `}></div>
                      
                      {/* Shimmer Effect */}
                      <div className="
                        absolute inset-0 -translate-x-full group-hover:translate-x-full
                        bg-gradient-to-r from-transparent via-white/20 to-transparent
                        transform transition-transform duration-700 ease-out
                        skew-x-12
                      "></div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            
            {/* View All Categories Link */}
            {otherCategories.length > 6 && (
              <div className="text-center mt-8">
                <Link
                  href="/categories"
                  className="
                    inline-flex items-center px-6 py-3 
                    bg-gradient-to-r from-primary-500 to-primary-600
                    text-white font-medium rounded-xl
                    transform transition-all duration-300
                    hover:from-primary-600 hover:to-primary-700
                    hover:scale-105 hover:shadow-lg
                    focus:outline-none focus:ring-4 focus:ring-primary-200
                  "
                >
                  <span className="font-hindi">{t.viewAllCategories}</span>
                  <svg 
                    className="ml-2 w-4 h-4 transform transition-transform group-hover:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
} 