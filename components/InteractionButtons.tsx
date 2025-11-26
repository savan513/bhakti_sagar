'use client';

import { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

interface InteractionButtonsProps {
    slug: string;
    initialLikes?: number;
    initialDislikes?: number;
    size?: 'sm' | 'md';
}

export default function InteractionButtons({
    slug,
    initialLikes = 0,
    initialDislikes = 0,
    size = 'md'
}: InteractionButtonsProps) {
    const [likes, setLikes] = useState(initialLikes);
    const [dislikes, setDislikes] = useState(initialDislikes);
    const [userVote, setUserVote] = useState<'like' | 'dislike' | null>(null);
    const [isVoting, setIsVoting] = useState(false);

    useEffect(() => {
        // Check local storage for previous vote
        const vote = localStorage.getItem(`vote_${slug}`);
        if (vote === 'like' || vote === 'dislike') {
            setUserVote(vote);
        }
    }, [slug]);

    const handleInteraction = async (action: 'like' | 'dislike') => {
        if (isVoting) return;

        try {
            setIsVoting(true);

            // Determine the API action based on current state
            let apiAction: 'like' | 'unlike' | 'dislike' | 'undislike';
            let secondApiAction: 'like' | 'unlike' | 'dislike' | 'undislike' | null = null;

            if (userVote === action) {
                // Undo vote
                apiAction = action === 'like' ? 'unlike' : 'undislike';

                // Optimistic update
                if (action === 'like') setLikes(prev => Math.max(0, prev - 1));
                else setDislikes(prev => Math.max(0, prev - 1));

                setUserVote(null);
                localStorage.removeItem(`vote_${slug}`);
            } else {
                // New vote or switch vote
                apiAction = action;

                if (userVote) {
                    // Switching vote (e.g. like -> dislike)
                    // We need to undo the previous vote first
                    // Note: Ideally API should handle switch, but for now we'll do it in client logic
                    // Actually, let's just send the new vote and the undo of old vote
                    // But our API is atomic per request. 
                    // Let's send the undo first then the new vote if switching

                    const undoAction = userVote === 'like' ? 'unlike' : 'undislike';
                    await fetch(`/api/content/${slug}/like`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ action: undoAction }),
                    });

                    // Optimistic update for undo
                    if (userVote === 'like') setLikes(prev => Math.max(0, prev - 1));
                    else setDislikes(prev => Math.max(0, prev - 1));
                }

                // Optimistic update for new vote
                if (action === 'like') setLikes(prev => prev + 1);
                else setDislikes(prev => prev + 1);

                setUserVote(action);
                localStorage.setItem(`vote_${slug}`, action);
            }

            // Send the main action
            await fetch(`/api/content/${slug}/like`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: apiAction }),
            });

        } catch (error) {
            console.error('Error updating interaction:', error);
            // Revert state on error (could be improved)
        } finally {
            setIsVoting(false);
        }
    };

    const iconSize = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
    const textSize = size === 'sm' ? 'text-xs' : 'text-sm';
    const padding = size === 'sm' ? 'px-2 py-1' : 'px-3 py-1.5';

    return (
        <div className="flex items-center space-x-2">
            <button
                onClick={(e) => {
                    e.preventDefault(); // Prevent link navigation if inside a card
                    e.stopPropagation();
                    handleInteraction('like');
                }}
                disabled={isVoting}
                className={`inline-flex items-center space-x-1 ${padding} rounded-full ${textSize} font-medium shadow-sm transition-all duration-200 ${userVote === 'like'
                        ? 'bg-green-100 text-green-700 ring-1 ring-green-200'
                        : 'bg-white text-gray-600 hover:text-green-600 hover:bg-green-50 border border-gray-100'
                    }`}
                title="Like"
            >
                <ThumbsUp className={`${iconSize} ${userVote === 'like' ? 'fill-current' : ''}`} />
                <span>{likes}</span>
            </button>

            <button
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleInteraction('dislike');
                }}
                disabled={isVoting}
                className={`inline-flex items-center space-x-1 ${padding} rounded-full ${textSize} font-medium shadow-sm transition-all duration-200 ${userVote === 'dislike'
                        ? 'bg-red-100 text-red-700 ring-1 ring-red-200'
                        : 'bg-white text-gray-600 hover:text-red-600 hover:bg-red-50 border border-gray-100'
                    }`}
                title="Dislike"
            >
                <ThumbsDown className={`${iconSize} ${userVote === 'dislike' ? 'fill-current' : ''}`} />
                <span>{dislikes}</span>
            </button>
        </div>
    );
}
