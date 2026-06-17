'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/appStore';

export const LoadingScreen: React.FC = () => {
    const { isLoaded } = useAppStore();
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (isLoaded) return;

        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 90) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + Math.random() * 30;
            });
        }, 200);

        return () => clearInterval(interval);
    }, [isLoaded]);

    useEffect(() => {
        if (isLoaded) {
            setProgress(100);
        }
    }, [isLoaded]);

    return (
        <AnimatePresence>
            {!isLoaded && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-dark"
                >
                    <div className="text-center">
                        {/* Logo animation */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="mb-8"
                        >
                            <h1 className="text-display-md font-display font-bold bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary text-transparent bg-clip-text animate-gradient-shift bg-200%">
                                Nexus
                            </h1>
                        </motion.div>

                        {/* Loading bar */}
                        <div className="w-64 h-1 rounded-full bg-dark-tertiary overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary"
                                initial={{ width: '0%' }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>

                        {/* Progress text */}
                        <motion.p
                            className="mt-4 text-body-md text-gray-400"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            {Math.round(progress)}%
                        </motion.p>

                        {/* Loading text */}
                        <motion.p
                            className="mt-6 text-body-sm text-gray-500"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            Initializing experience...
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};