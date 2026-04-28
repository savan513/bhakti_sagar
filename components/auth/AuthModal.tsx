'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '@/contexts/AuthContext';
import { X, Phone, KeyRound, User as UserIcon, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
    const { t } = useLanguage();
    const { sendOtp, login } = useAuth();
    const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [name, setName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [isNewUser, setIsNewUser] = useState(false);

    if (!isOpen) return null;

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const result = await sendOtp(mobile);
            if (result.success) {
                setStep('otp');
                if (result.isNewUser) {
                    setIsNewUser(true);
                }
            } else {
                setError(result.error || 'Failed to send OTP');
            }
        } catch (err) {
            setError('Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const result = await login(mobile, otp, name);
            if (result.success) {
                onClose();
                // Reset state
                setStep('mobile');
                setMobile('');
                setOtp('');
                setName('');
                setIsNewUser(false);
            } else {
                setError(result.error || 'Verification failed');
            }
        } catch (err) {
            setError('Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    // Use React Portal to render modal at root level to avoid z-index/transform issues
    if (typeof document === 'undefined') return null;

    return createPortal(
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in relative">
                {/* Close Button - Moved outside header for better visibility */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>

                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 text-white text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('/pattern.png')] opacity-10"></div>
                    <h2 className="text-3xl font-bold font-hindi mb-2 relative z-10">
                        {step === 'mobile' ? t.welcome : (isNewUser ? t.register : t.verifyOtp)}
                    </h2>
                    <p className="text-orange-50 text-sm relative z-10">
                        {step === 'mobile'
                            ? t.loginToAccess
                            : (isNewUser ? t.pleaseEnterName : t.enterOtpSentTo.replace('{mobile}', mobile))}
                    </p>
                </div>

                {/* Body */}
                <div className="p-8">
                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-6 flex items-center border border-red-100">
                            <span className="mr-2">⚠️</span>
                            {error}
                        </div>
                    )}

                    {step === 'mobile' ? (
                        <form onSubmit={handleSendOtp} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">
                                    {t.mobileNumber}
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Phone className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                                    </div>
                                    <input
                                        type="tel"
                                        required
                                        value={mobile}
                                        onChange={(e) => setMobile(e.target.value)}
                                        placeholder="9876543210"
                                        className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition-all duration-200"
                                        pattern="[0-9]{10}"
                                        title={t.enterValidMobile}
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
                            >
                                {isLoading ? (
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
                                    t.sendOtp
                                )}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerify} className="space-y-5">
                            {isNewUser && (
                                <div className="animate-fade-in-up">
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">
                                        {t.yourName}
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <UserIcon className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder={t.enterName}
                                            className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition-all duration-200"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">
                                    {t.otp}
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <KeyRound className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        placeholder="123456"
                                        className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm tracking-[0.5em] font-medium text-center transition-all duration-200"
                                        maxLength={6}
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-2 text-center">
                                    {t.devUseOtp}
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] animate-fade-in-up"
                                style={{ animationDelay: '0.2s' }}
                            >
                                {isLoading ? (
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
                                    isNewUser ? t.registerAndLogin : t.login
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setStep('mobile');
                                    setError('');
                                    setIsNewUser(false);
                                    setOtp('');
                                }}
                                className="w-full text-sm text-gray-500 hover:text-orange-600 transition-colors mt-4"
                            >
                                ← {t.changeNumber}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
}
