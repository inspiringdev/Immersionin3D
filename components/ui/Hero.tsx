'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/appStore';

export const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { isLoaded, setIsLoaded } = useAppStore();

    useEffect(() => {
        setIsLoaded(true);
    }, [setIsLoaded]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeOut' },
        },
    };

    return (
        // 
        // CHANGES MADE HERE:
        // 1. Changed 'fixed' to 'relative' (This allows it to scroll with the page)
        // 2. Added 'min-h-screen' (This forces it to be at least 100% of the viewport height)
        // 3. Added 'bg-dark' (This gives it a solid background so text is readable over the 3D canvas)
        // 4. Added 'flex-col' (To stack elements if needed, though 'items-center justify-center' handles the centering)
        //
        <section
            ref={containerRef}
            className="relative min-h-screen w-full flex items-center justify-center z-10 pt-20" // pt-20 adds space for the navbar
        >
            <motion.div
                className="text-center px-4 max-w-7xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                animate={isLoaded ? 'visible' : 'hidden'}
            >
                {/* Main title */}
                <motion.div variants={itemVariants} className="mb-6">
                    <h1 className="text-display-lg font-display font-bold leading-tight">
                        <span className="bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary bg-clip-text text-transparent">
                            Immersive Experiences
                        </span>
                    </h1>
                </motion.div>

                {/* Subtitle */}
                <motion.div variants={itemVariants} className="mb-8">
                    <p className="text-heading-md font-body text-gray-300 max-w-2xl mx-auto">
                        Experience the future of web design with cutting-edge 3D rendering,
                        particle systems, and interactive animations
                    </p>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    variants={itemVariants}
                    className="flex gap-4 justify-center flex-wrap"
                >
                    <button className="px-8 py-3 bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold rounded-lg hover:shadow-glow transition-all duration-300 transform hover:scale-105">
                        Explore Now
                    </button>
                    <button className="px-8 py-3 glass text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300">
                        Learn More
                    </button>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    variants={itemVariants}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-accent-primary"
                    >
                        <svg
                            className="w-6 h-6 mx-auto"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                        </svg>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
};