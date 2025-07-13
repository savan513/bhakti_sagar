'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { DevotionalContent } from '@/lib/data';
import { Category } from '@/lib/db-service';
import ContentCard from '@/components/ContentCard';
import { Heart, Sparkles, ArrowRight, BookOpen, Users, Zap, Calendar } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import CategoryIcon from '@/components/CategoryIcon';

export default function Home() {
  const [latestContent, setLatestContent] = useState<(DevotionalContent & { category?: Category | null })[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [contentStats, setContentStats] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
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
        
        if (contentData.success) {
          const content: (DevotionalContent & { category?: Category | null })[] = contentData.data;
          setLatestContent(content.slice(0, 6)); // Get latest 6 items
          
          // Calculate content stats by categoryId
          const stats: Record<string, number> = {};
          content.forEach(item => {
            const categoryId = item.categoryId;
            stats[categoryId] = (stats[categoryId] || 0) + 1;
          });
          setContentStats(stats);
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

    loadData();
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const heroVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: 'Rich Content Library',
      description: 'Thousands of authentic devotional content'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Content curated by devotional experts'
    },
    {
      icon: Zap,
      title: 'Daily Updates',
      description: 'Fresh spiritual content every day'
    }
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 lg:pt-24 lg:pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-saffron-50 via-cream-50 to-gold-50"></div>
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-saffron-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold-200/15 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={heroVariants}
            className="text-center"
          >
            {/* Compact Logo and Title Section */}
            <div className="mb-8">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-3xl px-8 py-6 shadow-lg border border-saffron-100"
              >
                <motion.div 
                  whileHover={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 0.6 }}
                  className="relative mr-4"
                >
                  <Heart className="h-12 w-12 text-saffron-600" />
                  <Sparkles className="h-4 w-4 text-gold-500 absolute -top-1 -right-1 animate-pulse" />
                </motion.div>
                <div className="text-left">
                  <h1 className="text-4xl lg:text-6xl font-bold text-saffron-600 font-hindi leading-none">
                    {t.heroSubtitle}
                  </h1>
                  <p className="text-lg text-saffron-700 font-medium mt-1">
                    {t.siteSubtitle}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Main Content */}
            <div className="text-center mb-8">
              <motion.h2 
                variants={heroVariants}
                className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight"
              >
                {t.heroTitle}
              </motion.h2>
              <motion.p 
                variants={heroVariants}
                className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed font-serif"
              >
                {t.heroDescription}
              </motion.p>
            </div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
            >
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-saffron-600 font-hindi">
                  {latestContent.length}+
                </div>
                <div className="text-sm text-gray-600 font-serif">{t.devotionalContent}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-crimson-600 font-hindi">
                  {categories.length}+
                </div>
                <div className="text-sm text-gray-600 font-serif">{t.categories}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-gold-600 font-hindi">
                  24/7
                </div>
                <div className="text-sm text-gray-600 font-serif">{t.available}</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter Section */}
      {!isLoading && categories.length > 0 && (
        <section className="py-12 bg-gradient-to-br from-white to-saffron-50/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3 font-hindi">
                {t.categoriesTitle}
              </h2>
              <p className="text-base text-gray-600 font-serif max-w-2xl mx-auto">
                {t.categoriesDescription}
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
              {categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group cursor-pointer"
                >
                  <Link
                    href={`/category/${category.name}`}
                    className="block"
                  >
                    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center group hover:-translate-y-1 border border-gray-100 hover:border-primary-200">
                      {/* Icon Container */}
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden shadow-inner">
                        <CategoryIcon 
                          icon={category.icon} 
                          alt={category.label}
                          size="lg"
                          className="text-primary-700"
                        />
                      </div>
                      
                      {/* Category Info */}
                      <div className="space-y-1">
                        <h3 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors text-lg font-hindi">
                          {category.label}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {category.description}
                        </p>
                        {contentStats[category.id] && (
                          <div className="text-xs text-primary-600 font-medium">
                            {contentStats[category.id]} सामग्री
                          </div>
                        )}
                      </div>
                      
                      {/* Hover Effect Arrow */}
                      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ArrowRight className="h-4 w-4 text-primary-500 mx-auto" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            
            {/* View All Categories Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center mt-8"
            >
              <Link 
                href="/categories" 
                className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                सभी श्रेणियां देखें
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-3 font-hindi">
              {t.featuresTitle}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-serif">
              {t.featuresDescription}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-saffron-50 to-orange-50 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-saffron-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {t.featureRichLibraryTitle}
              </h3>
              <p className="text-gray-600">
                {t.featureRichLibraryDesc}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-crimson-50 to-red-50 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-crimson-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {t.featureCommunityTitle}
              </h3>
              <p className="text-gray-600">
                {t.featureCommunityDesc}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-gold-50 to-yellow-50 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-gold-500 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {t.featureDailyUpdatesTitle}
              </h3>
              <p className="text-gray-600">
                {t.featureDailyUpdatesDesc}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Virtual Aarti Section */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-3 font-hindi">
                {t.virtualAartiExperience}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto font-serif">
                {t.virtualAartiDescription}
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Description */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🪔</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.interactiveDiyaMovement}</h3>
                    <p className="text-gray-600">{t.interactiveDiyaDescription}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🎵</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.sacredAudioExperience}</h3>
                    <p className="text-gray-600">{t.sacredAudioDescription}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">✨</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.visualEffects}</h3>
                    <p className="text-gray-600">{t.visualEffectsDescription}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">📱</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{t.mobileFriendly}</h3>
                    <p className="text-gray-600">{t.mobileFriendlyDescription}</p>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Link
                  href="/aarti"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
                >
                  <span className="mr-2">🪔</span>
                  {t.startVirtualAarti}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Right side - Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-50 opacity-50"></div>
                
                {/* Mock deity image */}
                <div className="relative z-10 text-center">
                  <div className="w-48 h-48 bg-gradient-to-br from-orange-200 to-red-200 rounded-lg mx-auto mb-6 flex items-center justify-center text-6xl">
                    🙏
                  </div>
                  
                  {/* Mock diya */}
                  <motion.div
                    animate={{
                      x: [0, 20, -20, 0],
                      y: [0, -10, 10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="w-8 h-8 bg-yellow-600 rounded-full relative">
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-2 h-6 bg-gradient-to-t from-red-500 to-yellow-300 rounded-full"></div>
                      <div className="absolute -inset-4 bg-yellow-400 rounded-full opacity-30 animate-pulse"></div>
                    </div>
                  </motion.div>
                  
                  {/* Mock sparkles */}
                  <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-1/4 right-1/4 text-yellow-400 text-xl"
                  >
                    ✨
                  </motion.div>
                  <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    className="absolute bottom-1/4 left-1/4 text-yellow-400 text-xl"
                  >
                    ✨
                  </motion.div>
                  
                  <p className="text-gray-600 mt-4 font-hindi">
                    {t.hanumanAartiExample}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest Content Section */}
      <section className="py-16 bg-gradient-to-br from-cream-50 to-saffron-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-3 font-hindi">
              {t.latestContentTitle}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-serif">
              {t.latestContentDescription}
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <p className="text-gray-600">{t.loading}</p>
              </div>
            </div>
          ) : latestContent.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestContent.map((content, index) => (
                <ContentCard 
                  key={content.id} 
                  content={content} 
                  categories={categories}
                  index={index}
                  featured={index === 0}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                {t.noContentYet}
              </p>
            </div>
          )}

          {latestContent.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center mt-12"
            >
              <Link href="/category" className="btn-spiritual group">
                {t.viewAllContentHome}
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>
    </motion.div>
  );
}