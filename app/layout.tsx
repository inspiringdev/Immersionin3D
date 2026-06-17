import type { Metadata } from 'next';
import { ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
    title: 'Nexus - Immersive 3D Web Experiences',
    description:
        'Experience the future of web design with cutting-edge 3D rendering, particle systems, and interactive animations powered by React, Three.js, and Next.js.',
    keywords: [
        'WebGL',
        '3D',
        'React',
        'Three.js',
        'Next.js',
        'Interactive',
        'Immersive',
    ],
    viewport: 'width=device-width, initial-scale=1.0',
    robots: 'index, follow',
    authors: [{ name: 'Nexus Studio' }],
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://nexus.example.com',
        siteName: 'Nexus',
        title: 'Nexus - Immersive 3D Web Experiences',
        description:
            'Experience the future of web design with cutting-edge 3D technology',
    },
};

export default function RootLayout({
                                       children,
                                   }: {
    children: ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
        <head>
            <meta charSet="utf-8" />
            <meta httpEquiv="x-ua-compatible" content="IE=edge" />
            <meta name="theme-color" content="#0a0e27" />
            <link rel="icon" href="/favicon.ico" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        </head>
        <body>{children}</body>
        </html>
    );
}