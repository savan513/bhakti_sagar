'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Category } from '@/lib/db-service';
import CategoryIcon from '@/components/CategoryIcon';
import { ArrowLeft, ArrowRight, Grid3X3 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [contentStats, setContentStats] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoriesResponse, contentResponse] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/content')
        ]);
        
        const [categoriesData, contentData] = await Promise.all([
          categoriesResponse.json(),
          contentResponse.json()
        ]);
        
        if (categoriesData.success) {
          setCategories(categoriesData.data);
        }
        
        if (contentData.success) {
          // Calculate content stats by categoryId
          const stats: Record<string, number> = {};
          contentData.data.forEach((item: any) => {
            const categoryId = item.categoryId;
            stats[categoryId] = (stats[categoryId] || 0) + 1;
          });
          setContentStats(stats);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-saffron-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToHome}
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-primary-100 mb-6">
              <Grid3X3 className="h-8 w-8 text-primary-600 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 font-hindi">
                सभी श्रेणियां
              </h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-serif">
              अपनी पसंदीदा आध्यात्मिक सामग्री की श्रेणी चुनें और भक्ति की यात्रा शुरू करें।
            </p>
          </motion.div>
        </div>

        {/* Categories Grid */}
        {categories.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group cursor-pointer"
              >
                <Link
                  href={`/category/${category.name}`}
                  className="block"
                >
                  <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center group hover:-translate-y-1 border border-gray-100 hover:border-primary-200 h-full">
                    {/* Icon Container */}
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden shadow-inner">
                      <CategoryIcon 
                        icon={category.icon} 
                        alt={category.label}
                        size="xl"
                        className="text-primary-700"
                      />
                    </div>
                    
                    {/* Category Info */}
                    <div className="space-y-2">
                      <h3 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors text-xl font-hindi">
                        {category.label}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {category.description}
                      </p>
                      {contentStats[category.id] && (
                        <div className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                          {contentStats[category.id]} सामग्री
                        </div>
                      )}
                    </div>
                    
                    {/* Hover Effect Arrow */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowRight className="h-5 w-5 text-primary-500 mx-auto" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Grid3X3 className="h-12 w-12 text-gray-400" />
            </div>
            <p className="text-gray-600 text-lg font-hindi">
              अभी तक कोई श्रेणी उपलब्ध नहीं है।
            </p>
          </div>
        )}

        {/* Back to Home Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link 
            href="/" 
            className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            मुख्य पृष्ठ पर वापस जाएं
          </Link>
        </motion.div>
      </div>
    </div>
  );
} 