'use client';

import React, { useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/appStore';
import { SceneProvider } from '@/context/SceneContext';
import { Navigation } from '@/components/ui/Navigation';
import { Hero } from '@/components/ui/Hero';
import { Features } from '@/components/ui/Features';
import { Footer } from '@/components/ui/Footer';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

// Dynamic imports with suspense for 3D components
const Scene = dynamic(() => import('@/components/3d/Scene').then(m => ({ default: m.Scene })), {
  loading: () => <div className="w-full h-screen bg-dark flex items-center justify-center"><p className="text-gray-400">Loading 3D scene...</p></div>,
  ssr: false,
});

export default function Home() {
  const setIsLoaded = useAppStore((state) => state.setIsLoaded);

  useEffect(() => {
    // Simulate asset loading
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [setIsLoaded]);

  return (
      <SceneProvider>
        <main className="relative overflow-hidden">
          <LoadingScreen />

          {/* 3D Scene Background */}
          <div className="fixed inset-0 z-0">
            <Suspense fallback={<div className="w-full h-screen bg-dark" />}>
              <Scene />
            </Suspense>
          </div>

          {/* Content Overlay */}
          <div className="relative z-20">
            {/* Navigation */}
            <Navigation />

            {/* Hero Section */}
            <Hero />

            {/* Features Section */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
              <Features />
            </motion.div>

            {/* About Section */}
            <section id="about" className="min-h-screen flex items-center justify-center py-20 px-4 relative">
              <div className="max-w-4xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                  <h2 className="text-display-md font-display font-bold mb-6">
                  <span className="text-gradient bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary bg-clip-text text-transparent">
                    About Nexus
                  </span>
                  </h2>
                  <p className="text-body-lg text-gray-300 mb-6 leading-relaxed">
                    Nexus is a cutting-edge platform for creating immersive web experiences that
                    blend the boundaries between digital art and interactive technology. Our
                    mission is to empower developers and designers to create breathtaking 3D
                    experiences that captivate and inspire.
                  </p>
                  <p className="text-body-lg text-gray-300 leading-relaxed">
                    Built with modern web technologies including React, Three.js, and Next.js,
                    Nexus provides the tools and inspiration needed to push the boundaries of
                    what's possible on the web.
                  </p>
                </motion.div>
              </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-dark-secondary to-dark">
              <div className="max-w-6xl w-full">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                  <h2 className="text-display-md font-display font-bold mb-4">
                  <span className="text-gradient bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary bg-clip-text text-transparent">
                    Gallery
                  </span>
                  </h2>
                  <p className="text-body-lg text-gray-300">
                    Showcase of immersive experiences created with Nexus
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[1, 2, 3, 4].map((i) => (
                      <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="glass rounded-2xl overflow-hidden group cursor-pointer"
                      >
                        <div className="aspect-video bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center relative overflow-hidden">
                          <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary opacity-20"
                              animate={{ x: ['0%', '100%'] }}
                              transition={{ duration: 3, repeat: Infinity }}
                          />
                          <p className="text-gray-400 font-display text-heading-lg relative z-10">
                            Project {i}
                          </p>
                        </div>
                        <div className="p-6">
                          <h3 className="font-display font-bold text-heading-md text-white mb-2">
                            Experience {i}
                          </h3>
                          <p className="text-gray-400 text-body-md">
                            A stunning 3D web experience showcasing the power of modern web technologies.
                          </p>
                        </div>
                      </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-4">
              <div className="max-w-2xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                  <h2 className="text-display-md font-display font-bold mb-4">
                  <span className="text-gradient bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary bg-clip-text text-transparent">
                    Get in Touch
                  </span>
                  </h2>
                  <p className="text-body-lg text-gray-300 mb-8">
                    Ready to create something amazing? Let's collaborate to bring your vision to life.
                  </p>

                  <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-3 bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold rounded-lg hover:shadow-glow transition-all duration-300"
                  >
                    Send us an Email
                  </motion.button>
                </motion.div>
              </div>
            </section>

            {/* Footer */}
            <Footer />
          </div>
        </main>
      </SceneProvider>
  );
}