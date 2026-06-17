'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// FIX 1: Remove the broken import. We will write a simple hook right here.
// import { useIntersectionObserver } from '@/hooks/useMouse'; 

// FIX 2: Create a working Intersection Observer hook locally
const useOnScreen = (ref: React.RefObject<HTMLDivElement>) => {
    const [isIntersecting, setIntersecting] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIntersecting(true);
                    observer.disconnect(); // Only trigger once
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) observer.unobserve(ref.current);
        };
    }, [ref]);

    return isIntersecting;
};

interface FeatureCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string; // 'accent-primary', 'accent-secondary', etc.
}

const FeatureCard: React.FC<FeatureCardProps> = ({
                                                     title,
                                                     description,
                                                     icon,
                                                     color,
                                                 }) => {
    const ref = useRef<HTMLDivElement>(null);

    // FIX 3: Use the working hook
    const isVisible = useOnScreen(ref);

    // FIX 4: Map color names to real CSS classes to ensure they work
    const getGradientClass = (c: string) => {
        switch (c) {
            case 'accent-primary': return 'from-accent-primary/50 to-accent-primary/20';
            case 'accent-secondary': return 'from-accent-secondary/50 to-accent-secondary/20';
            case 'accent-tertiary': return 'from-accent-tertiary/50 to-accent-tertiary/20';
            default: return 'from-gray-500/50 to-gray-500/20';
        }
    };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8 group hover:shadow-lg transition-all duration-300 border border-white/10"
        >
            <motion.div
                // FIX 5: Use the mapped class instead of the dynamic template literal
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getGradientClass(color)} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                whileHover={{ scale: 1.1 }}
            >
                <div className="text-white">
                    {icon}
                </div>
            </motion.div>

            <h3 className="font-display font-bold text-heading-md text-white mb-2">
                {title}
            </h3>

            <p className="font-body text-body-md text-gray-300 leading-relaxed">
                {description}
            </p>
        </motion.div>
    );
};

export const Features: React.FC = () => {
    const features: FeatureCardProps[] = [
        {
            title: 'Advanced 3D Graphics',
            description:
                'Cutting-edge WebGL rendering with real-time shadows, reflections, and dynamic lighting for stunning visual depth.',
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                </svg>
            ),
            color: 'accent-primary',
        },
        {
            title: 'Interactive Particles',
            description:
                'Over 15,000 animated particles responding to mouse movement and creating mesmerizing visual effects.',
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z" />
                </svg>
            ),
            color: 'accent-secondary',
        },
        {
            title: 'Smooth Animations',
            description:
                'Performance-optimized animations powered by Framer Motion and Three.js for silky-smooth interactions.',
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
            ),
            color: 'accent-tertiary',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    return (
        <section id="features" className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-dark to-dark-secondary">
            <motion.div
                className="max-w-6xl w-full"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={containerVariants}
            >
                <div className="text-center mb-16">
                    <h2 className="text-display-md font-display font-bold mb-4">
                        {/* This is already correct from your previous message */}
                        <span className="text-gradient bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary bg-clip-text text-transparent">
                            Why Choose Nexus
                        </span>
                    </h2>
                    <p className="text-body-lg text-gray-300 max-w-2xl mx-auto">
                        Experience the future of web design with our cutting-edge features
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <FeatureCard key={feature.title} {...feature} />
                    ))}
                </div>
            </motion.div>
        </section>
    );
};