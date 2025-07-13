'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Category } from '@/lib/db-service';
import { Heart, Home, Search, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

// Custom diya icon for aarti
const DiyaIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C12.55 2 13 2.45 13 3V4C13 4.55 12.55 5 12 5S11 4.55 11 4V3C11 2.45 11.45 2 12 2M19 12C19.55 12 20 12.45 20 13S19.55 14 19 14H18C17.45 14 17 13.55 17 13S17.45 12 18 12H19M6 13C6 12.45 6.45 12 7 12S8 12.45 8 13S7.55 14 7 14S6 13.55 6 13M12 18C14.21 18 16 19.79 16 22H8C8 19.79 9.79 18 12 18Z"/>
  </svg>
);

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const pathname = usePathname();
  const { t } = useLanguage();

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await fetch('/api/categories');
        const data = await response.json();
        if (data.success) {
          setCategories(data.data);
        }
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };

    loadCategories();
  }, []);

  const navigationItems = [
    { href: '/', label: t.home, icon: Home },
    { href: '/aarti', label: 'Virtual Aarti', icon: DiyaIcon },
    ...categories.slice(0, 3).map(category => ({
      href: `/category/${category.name}`,
      label: category.label,
      icon: undefined
    }))
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-spiritual border-b border-saffron-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <Heart className="h-10 w-10 text-saffron-600 group-hover:text-saffron-700 transition-colors duration-200" />
                <Sparkles className="h-4 w-4 text-gold-500 absolute -top-1 -right-1 animate-bounce-gentle" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-saffron-600 font-hindi">
                  {t.siteTitle}
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  {t.siteSubtitle}
              </span>
              </div>
            </Link>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
              <Link 
                    href={item.href}
                    className={`nav-link ${isActive(item.href) ? 'nav-link-active' : ''} flex items-center space-x-2 px-4 py-2 rounded-xl`}
              >
                    {IconComponent && <IconComponent className="h-4 w-4" />}
                    <span className="font-medium">{item.label}</span>
              </Link>
                </motion.div>
              );
            })}
          </nav>
          
          {/* Search, Language Switcher & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 text-gray-500 hover:text-saffron-600 transition-colors duration-200 rounded-xl hover:bg-saffron-50"
              aria-label={t.search}
            >
              <Search className="h-5 w-5" />
            </motion.button>
            
            {/* Language Switcher */}
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl transition-all duration-300 ${
                isMobileMenuOpen ? 'bg-saffron-100' : 'hover:bg-saffron-50'
              }`}
            >
              <div className={`hamburger-container ${isMobileMenuOpen ? 'hamburger-open' : ''}`}>
                <div className="hamburger-line"></div>
                <div className="hamburger-line"></div>
                <div className="hamburger-line"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-gradient-to-b from-saffron-50 to-cream-50 border-t border-saffron-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {navigationItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Link 
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`nav-link ${isActive(item.href) ? 'nav-link-active' : ''} flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium w-full`}
                    >
                      {IconComponent && <IconComponent className="h-5 w-5" />}
                      <span>{item.label}</span>
          </Link>
                  </motion.div>
                );
              })}
              
              {/* Mobile Language Switcher */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="pt-4 border-t border-saffron-200 mt-4"
              >
                <div className="px-4 py-2">
                  <LanguageSwitcher />
                </div>
              </motion.div>
              
              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="pt-2"
              >
                {categories.length > 0 && (
                  <Link 
                    href={`/category/${categories[0].name}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-spiritual w-full justify-center"
                  >
                    <Heart className="h-5 w-5 mr-2" />
                    Explore {categories[0].label}
          </Link>
                )}
              </motion.div>
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
} 