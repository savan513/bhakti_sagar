'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { User, Phone, Calendar, Heart, LogOut } from 'lucide-react';
import { DevotionalContent } from '@/lib/data';
import ContentCard from '@/components/ContentCard';
import { Category } from '@/lib/db-service';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ProfilePage() {
    const { user, isLoading, logout } = useAuth();
    const { t } = useLanguage();
    const router = useRouter();
    const [favorites, setFavorites] = useState<DevotionalContent[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoadingFavorites, setIsLoadingFavorites] = useState(true);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        const loadData = async () => {
            if (!user?.favorites?.length) {
                setIsLoadingFavorites(false);
                setFavorites([]);
                return;
            }

            try {
                // Fetch categories first for the cards
                const catResponse = await fetch('/api/categories');
                const catData = await catResponse.json();
                if (catData.success) setCategories(catData.data);

                // Fetch favorite content by IDs
                const contentResponse = await fetch('/api/content/by-ids', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ids: user.favorites })
                });

                const contentData = await contentResponse.json();
                if (contentData.success) {
                    setFavorites(contentData.data);
                } else {
                    setFavorites([]);
                }
            } catch (error) {
                console.error('Error loading favorites:', error);
                setFavorites([]);
            } finally {
                setIsLoadingFavorites(false);
            }
        };

        if (user) {
            loadData();
        }
    }, [user]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Profile Header */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-orange-500 to-red-600 h-32 relative">
                        <div className="absolute -bottom-16 left-8">
                            <div className="w-32 h-32 rounded-full bg-white p-2 shadow-lg">
                                <div className="w-full h-full rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                    <User className="w-16 h-16" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="pt-20 pb-8 px-8">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 font-hindi">{user.name}</h1>
                                <div className="flex items-center mt-2 text-gray-600">
                                    <Phone className="w-4 h-4 mr-2" />
                                    <span>{user.mobile}</span>
                                </div>
                                <div className="flex items-center mt-1 text-gray-500 text-sm">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    <span>{t.joined} {new Date(user.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                                    {user.role === 'admin' ? t.admin : t.user}
                                </div>
                            </div>
                            <button
                                onClick={logout}
                                className="flex items-center px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                            >
                                <LogOut className="w-4 h-4 mr-2" />
                                {t.logout}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Favorites Section */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                        <Heart className="w-6 h-6 text-red-500 mr-2 fill-current" />
                        {t.myFavorites}
                    </h2>

                    {isLoadingFavorites ? (
                        <div className="flex justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                        </div>
                    ) : favorites.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {favorites.map((content) => {
                                const category = categories.find(cat => cat.name === content.categoryId);
                                return (
                                    <ContentCard
                                        key={content.slug}
                                        content={{
                                            ...content,
                                            category: category || null
                                        }}
                                        categories={categories}
                                    />
                                );
                            })}
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Heart className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">{t.noFavoritesYet}</h3>
                            <p className="text-gray-500 mb-6">{t.exploreContent}</p>
                            <a
                                href="/"
                                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 transition-colors"
                            >
                                {t.exploreContent}
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
