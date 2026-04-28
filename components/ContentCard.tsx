'use client';

import Link from 'next/link';
import { DevotionalContent } from '@/lib/data';
import { Category } from '@/lib/db-service';
import CategoryIcon from '@/components/CategoryIcon';
import InteractionButtons from '@/components/InteractionButtons';
import { Calendar, Tag, Heart, ArrowRight, Clock } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

interface ContentCardProps {
  content: DevotionalContent & { category?: Category | null };
  categories: Category[];
  index?: number;
  featured?: boolean;
}

export default function ContentCard({ content, categories, index = 0, featured = false }: ContentCardProps) {
  // Use the category from content if available, otherwise find by categoryId
  const categoryInfo = content.category || categories.find(cat => cat.id === content.categoryId);

  // Fallback to default if category not found
  const defaultCategory = {
    icon: '📄',
    label: content.categoryId || 'Unknown',
    color: 'gray'
  };

  const category = categoryInfo || defaultCategory;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('hi-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group h-full"
    >
      <Link href={`/content/${content.slug}`} className="block h-full">
        <div className={`h-full flex flex-col bg-white rounded-2xl border-2 border-gray-100 hover:border-${category.color}-200 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${featured ? 'border-gradient-to-r from-saffron-200 to-gold-200' : ''}`}>
          {/* Category Badge */}
          <div className="p-4 pb-2">
            <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-${category.color}-100 text-${category.color}-800 border border-${category.color}-200`}>
              <Tag className="h-3 w-3" />
              <CategoryIcon
                icon={category.icon}
                alt={category.label}
                size="sm"
              />
              <span>{category.label}</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col p-4 pt-2 relative z-10">
            <h3 className={`font-bold text-gray-900 font-hindi mb-3 line-clamp-2 group-hover:text-${category.color}-700 transition-colors ${featured ? 'text-xl' : 'text-lg'}`}>
              {content.title}
            </h3>

            <p className="text-gray-600 font-serif text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
              {content.description}
            </p>

            {/* Tags */}
            {content.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-4">
                {content.tags.slice(0, 3).map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="inline-flex items-center px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-md border"
                  >
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </span>
                ))}
                {content.tags.length > 3 && (
                  <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-gray-100 text-gray-500 rounded-md border">
                    +{content.tags.length - 3}
                  </span>
                )}
              </div>
            )}

            {/* Meta Information */}
            <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <time dateTime={content.publishedAt}>
                  {formatDate(content.publishedAt)}
                </time>
              </div>

              <div className="flex items-center space-x-3">
                <div onClick={(e) => e.preventDefault()}>
                  <InteractionButtons
                    slug={content.slug}
                    contentId={content.id}
                    initialLikes={content.likes}
                    initialDislikes={content.dislikes}
                    size="sm"
                    showLabels={true}
                  />      </div>
                <div className="flex items-center space-x-1 text-gray-400 group-hover:text-primary-600 transition-colors">
                  <span className="text-xs">पढ़ें</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
} 