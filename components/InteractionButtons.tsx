'use client';

import { useState, useEffect } from 'react';
import { Heart, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';

interface InteractionButtonsProps {
    slug: string;
    contentId: string; // Added contentId
    initialLikes?: number;
    initialDislikes?: number;
    size?: 'sm' | 'md' | 'lg';
    showLabels?: boolean;
}

export default function InteractionButtons({
    slug,
    contentId,
    initialLikes = 0,
    initialDislikes = 0,
    size = 'md',
    showLabels = true
}: InteractionButtonsProps) {
    const { user, openLoginModal, refreshUser } = useAuth();

    const [likes, setLikes] = useState(initialLikes);
    const [dislikes, setDislikes] = useState(initialDislikes);
    const [userAction, setUserAction] = useState<'like' | 'dislike' | null>(null);
    const [isFavorite, setIsFavorite] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Sync with user state
    useEffect(() => {
        if (user) {
            // Check using contentId instead of slug
            setIsFavorite(user.favorites?.includes(contentId) || false);

            if (user.likedContent?.includes(contentId)) {
                setUserAction('like');
            } else if (user.dislikedContent?.includes(contentId)) {
                setUserAction('dislike');
            } else {
                setUserAction(null);
            }
        } else {
            setUserAction(null);
            setIsFavorite(false);
        }
    }, [user, contentId]); // Depend on contentId

    const handleInteraction = async (action: 'like' | 'dislike') => {
        if (!user) {
            openLoginModal();
            return;
        }

        if (isLoading) return;

        // Optimistic update
        const previousAction = userAction;
        const previousLikes = likes;
        const previousDislikes = dislikes;

        // Calculate new state locally
        if (action === 'like') {
            if (userAction === 'like') {
                // Toggle off
                setUserAction(null);
                setLikes(prev => Math.max(0, prev - 1));
            } else {
                // Toggle on
                setUserAction('like');
                setLikes(prev => prev + 1);
                if (userAction === 'dislike') {
                    setDislikes(prev => Math.max(0, prev - 1));
                }
            }
        } else {
            if (userAction === 'dislike') {
                // Toggle off
                setUserAction(null);
                setDislikes(prev => Math.max(0, prev - 1));
            } else {
                // Toggle on
                setUserAction('dislike');
                setDislikes(prev => prev + 1);
                if (userAction === 'like') {
                    setLikes(prev => Math.max(0, prev - 1));
                }
            }
        }

        setIsLoading(true);

        try {
            const response = await fetch(`/api/content/${slug}/like`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ action }),
            });

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error);
            }

            // Refresh user to get latest state (important for syncing across components)
            await refreshUser();
        } catch (error) {
            console.error('Error updating interaction:', error);
            // Revert optimistic update
            setUserAction(previousAction);
            setLikes(previousLikes);
            setDislikes(previousDislikes);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleFavorite = async () => {
        if (!user) {
            openLoginModal();
            return;
        }

        // Optimistic update
        const previousState = isFavorite;
        setIsFavorite(!isFavorite);

        try {
            const response = await fetch('/api/user/favorites', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ contentId }), // Send contentId
            });

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error);
            }

            await refreshUser();
        } catch (error) {
            console.error('Error toggling favorite:', error);
            setIsFavorite(previousState);
        }
    };

    const iconSizes = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-6 h-6'
    };

    const containerClasses = {
        sm: 'space-x-3',
        md: 'space-x-4',
        lg: 'space-x-6'
    };

    return (
        <div className={`flex items-center ${containerClasses[size]}`}>
            {/* Like Button */}
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleInteraction('like')}
                className={`flex items-center space-x-1 transition-colors ${userAction === 'like' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
                    }`}
                title="Like"
            >
                <ThumbsUp className={`${iconSizes[size]} ${userAction === 'like' ? 'fill-current' : ''}`} />
                {showLabels && <span className="text-xs font-medium">{likes}</span>}
            </motion.button>

            {/* Dislike Button */}
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleInteraction('dislike')}
                className={`flex items-center space-x-1 transition-colors ${userAction === 'dislike' ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
                    }`}
                title="Dislike"
            >
                <ThumbsDown className={`${iconSizes[size]} ${userAction === 'dislike' ? 'fill-current' : ''}`} />
                {showLabels && <span className="text-xs font-medium">{dislikes}</span>}
            </motion.button>

            {/* Favorite Button */}
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleFavorite}
                className={`flex items-center space-x-1 transition-colors ${isFavorite ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                    }`}
                title="Add to Favorites"
            >
                <Heart className={`${iconSizes[size]} ${isFavorite ? 'fill-current' : ''}`} />
            </motion.button>
        </div>
    );
}
