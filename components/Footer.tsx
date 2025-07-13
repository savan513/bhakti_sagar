'use client';

import { useState, useEffect } from 'react';
import { Category } from '@/lib/db-service';
import { Heart, Mail, Instagram, Twitter, Youtube, Facebook, ArrowUp } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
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

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-red-500' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-blue-600' },
  ];

  const quickLinks = categories.slice(0, 4).map(category => ({
    href: `/category/${category.name}`,
    label: category.label
  }));

  const aboutLinks = [
    { href: '/about', label: t.aboutFooter },
    { href: '/contact', label: t.connectWith },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ];

  return (
    <motion.footer 
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative bg-gradient-to-br from-sandalwood-900 via-saffron-900 to-crimson-900 text-white mt-auto overflow-hidden"
    >
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <Heart className="h-12 w-12 text-gold-400" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-saffron-400 rounded-full animate-pulse"></div>
              </div>
          <div>
                <h3 className="text-3xl font-bold font-hindi bg-gradient-to-r from-gold-300 to-saffron-300 bg-clip-text text-transparent">
                  {t.siteTitle}
                </h3>
                <p className="text-cream-200 text-sm font-medium">
                  {t.siteSubtitle}
                </p>
              </div>
            </div>
            
            <p className="text-cream-200 mb-6 leading-relaxed font-serif max-w-md">
              {t.footerDescription}
            </p>

            {/* Newsletter Signup */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gold-300 font-hindi">
                {t.newsletter}
              </h4>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <div className="flex">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.newsletterPlaceholder}
                    className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-l-xl text-white placeholder-cream-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
                    required
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-gold-500 to-saffron-500 hover:from-gold-600 hover:to-saffron-600 text-white font-semibold rounded-r-xl transition-all duration-200 flex items-center"
                  >
                    <Mail className="h-4 w-4" />
                  </motion.button>
                </div>
                {isSubscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-300 text-sm font-medium"
                  >
                    ✓ {t.subscribeSuccess}
                  </motion.p>
                )}
              </form>
          </div>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6 text-gold-300 font-hindi">
              {t.categoriesFooter}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a 
                    href={link.href} 
                    className="text-cream-200 hover:text-gold-300 transition-colors font-medium flex items-center group"
                  >
                    <span className="w-2 h-2 bg-saffron-400 rounded-full mr-3 group-hover:bg-gold-400 transition-colors"></span>
                    {link.label}
                </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* About Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6 text-gold-300 font-hindi">
              {t.aboutFooter}
            </h4>
            <ul className="space-y-3">
              {aboutLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a 
                    href={link.href} 
                    className="text-cream-200 hover:text-gold-300 transition-colors font-medium flex items-center group"
                  >
                    <span className="w-2 h-2 bg-saffron-400 rounded-full mr-3 group-hover:bg-gold-400 transition-colors"></span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Social Media */}
            <div className="mt-8">
              <h5 className="text-md font-semibold mb-4 text-gold-300">
                {t.connectWith}
              </h5>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ scale: 1.2, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-3 bg-white/10 backdrop-blur-sm rounded-xl text-cream-200 ${social.color} transition-all duration-200 hover:bg-white/20`}
                      aria-label={social.label}
                    >
                      <IconComponent className="h-5 w-5" />
                    </motion.a>
                  );
                })}
              </div>
          </div>
          </motion.div>
        </div>
        
        {/* Bottom Bar */}
        <motion.div 
          variants={itemVariants}
          className="border-t border-white/20 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center"
        >
          <p className="text-cream-300 text-sm mb-4 sm:mb-0 text-center sm:text-left">
            {t.copyright} | 
            <span className="ml-1 font-hindi">{t.madeWithLove}</span>
          </p>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-gradient-to-r from-gold-500 to-saffron-500 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-200"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-gold-500/10 to-transparent rounded-full -translate-x-32 translate-y-32"></div>
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-saffron-500/10 to-transparent rounded-full translate-x-24 -translate-y-24"></div>
    </motion.footer>
  );
} 