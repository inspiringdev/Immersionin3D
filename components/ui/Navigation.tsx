'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/appStore';

const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
];

export const Navigation: React.FC = () => {
    const { isMobileMenuOpen, setIsMobileMenuOpen } = useAppStore();
    const [activeItem, setActiveItem] = useState('Home');

    const menuVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.3 },
        },
        exit: { opacity: 0, y: -20 },
    };

    const mobileMenuVariants = {
        hidden: { opacity: 0, height: 0 },
        visible: {
            opacity: 1,
            height: 'auto',
            transition: { duration: 0.3 },
        },
        exit: { opacity: 0, height: 0 },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: (index: number) => ({
            opacity: 1,
            x: 0,
            transition: { delay: index * 0.05 },
        }),
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass backdrop-blur-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="font-display font-bold text-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-transparent bg-clip-text"
                    >
                        Nexus
                    </motion.div>

                    {/* Desktop menu */}
                    <motion.ul
                        variants={menuVariants}
                        initial="hidden"
                        animate="visible"
                        className="hidden md:flex gap-8"
                    >
                        {navItems.map((item, index) => (
                            <motion.li
                                key={item.label}
                                custom={index}
                                variants={itemVariants}
                                className="relative"
                            >
                                <a
                                    href={item.href}
                                    onClick={() => setActiveItem(item.label)}
                                    className="text-gray-300 hover:text-white transition-colors duration-200 font-body relative group"
                                >
                                    {item.label}
                                    <span
                                        className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary transform origin-left transition-transform duration-300 ${
                                            activeItem === item.label ? 'scale-x-100' : 'scale-x-0'
                                        } group-hover:scale-x-100`}
                                    />
                                </a>
                            </motion.li>
                        ))}
                    </motion.ul>

                    {/* Mobile menu button */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="md:hidden flex flex-col gap-1.5 relative z-50"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="w-5 h-0.5 bg-white rounded-full"
                                animate={{
                                    rotate: isMobileMenuOpen ? (i === 1 ? 0 : 45) : 0,
                                    y:
                                        isMobileMenuOpen &&
                                        (i === 0 ? 8 : i === 2 ? -8 : 0),
                                }}
                                transition={{ duration: 0.3 }}
                            />
                        ))}
                    </motion.button>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            variants={mobileMenuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="md:hidden overflow-hidden"
                        >
                            <ul className="flex flex-col gap-4 py-4 px-4">
                                {navItems.map((item, index) => (
                                    <motion.li
                                        key={item.label}
                                        custom={index}
                                        variants={itemVariants}
                                    >
                                        <a
                                            href={item.href}
                                            onClick={() => {
                                                setActiveItem(item.label);
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="text-gray-300 hover:text-white transition-colors duration-200 block"
                                        >
                                            {item.label}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};