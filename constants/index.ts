// Color constants
export const COLORS = {
    PRIMARY: '#6a4aff',
    SECONDARY: '#ff6b9d',
    TERTIARY: '#3acfff',
    DARK: '#0a0e27',
    DARK_SECONDARY: '#1a1f3a',
    DARK_TERTIARY: '#2a2f4a',
    WHITE: '#ffffff',
    GRAY_300: '#d1d5db',
    GRAY_400: '#9ca3af',
    GRAY_500: '#6b7280',
} as const;

// Animation durations (in ms)
export const DURATIONS = {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500,
    VERY_SLOW: 1000,
} as const;

// Animation easing
export const EASING = {
    LINEAR: 'linear',
    EASE_IN: 'ease-in',
    EASE_OUT: 'ease-out',
    EASE_IN_OUT: 'ease-in-out',
    CUBIC_BEZIER: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

// 3D Scene config
export const SCENE_CONFIG = {
    PARTICLE_COUNT: 15000,
    PARTICLE_SPEED: 0.3,
    CAMERA_FOV: 75,
    CAMERA_NEAR: 0.1,
    CAMERA_FAR: 1000,
    CAMERA_POSITION: [0, 3, 15] as [number, number, number],
    CAMERA_DAMPING: 0.05,
    LIGHT_AMBIENT_INTENSITY: 0.5,
    LIGHT_DIRECTIONAL_INTENSITY: 1.2,
    LIGHT_POINT_INTENSITY: 0.8,
    SHADOW_MAP_SIZE: 2048,
} as const;

// Navigation items
export const NAV_ITEMS = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
] as const;

// Feature cards data
export const FEATURES = [
    {
        id: 'graphics',
        title: 'Advanced 3D Graphics',
        description:
            'Cutting-edge WebGL rendering with real-time shadows, reflections, and dynamic lighting.',
        icon: 'shield',
        color: 'accent-primary',
    },
    {
        id: 'particles',
        title: 'Interactive Particles',
        description:
            'Over 15,000 animated particles responding to mouse movement.',
        icon: 'star',
        color: 'accent-secondary',
    },
    {
        id: 'animations',
        title: 'Smooth Animations',
        description:
            'Performance-optimized animations with silky-smooth interactions.',
        icon: 'check',
        color: 'accent-tertiary',
    },
] as const;

// Social media links
export const SOCIAL_LINKS = [
    {
        name: 'Twitter',
        url: 'https://twitter.com',
        icon: 'twitter',
    },
    {
        name: 'GitHub',
        url: 'https://github.com',
        icon: 'github',
    },
    {
        name: 'LinkedIn',
        url: 'https://linkedin.com',
        icon: 'linkedin',
    },
] as const;

// Responsive breakpoints
export const BREAKPOINTS = {
    MOBILE: 640,
    TABLET: 768,
    DESKTOP: 1024,
    WIDE: 1280,
    ULTRA: 1536,
} as const;

// Z-index scale
export const Z_INDEX = {
    BACKGROUND: 0,
    CONTENT: 10,
    OVERLAY: 20,
    MODAL: 30,
    DROPDOWN: 40,
    TOOLTIP: 50,
    LOADING: 9999,
} as const;

// Performance settings
export const PERFORMANCE = {
    ENABLE_BLOOM: true,
    BLOOM_INTENSITY: 1.5,
    BLOOM_THRESHOLD: 0.2,
    ENABLE_VIGNETTE: true,
    VIGNETTE_DARKNESS: 0.4,
    ENABLE_SHADOWS: true,
    ANTI_ALIAS: true,
    DPR_MAX: 2,
} as const;

// Feature flags
export const FEATURES_ENABLED = {
    SOUND: process.env.NEXT_PUBLIC_ENABLE_SOUND !== 'false',
    FPS_COUNTER: process.env.NEXT_PUBLIC_ENABLE_FPS_COUNTER === 'true',
    PARTICLES: process.env.NEXT_PUBLIC_ENABLE_PARTICLES !== 'false',
} as const;

// API endpoints (for future use)
export const API_ENDPOINTS = {
    BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    ANALYTICS: '/api/analytics',
    CONTACT: '/api/contact',
} as const;

// Storage keys
export const STORAGE_KEYS = {
    USER_PREFERENCES: 'nexus:preferences',
    SOUND_ENABLED: 'nexus:sound',
    FPS_COUNTER: 'nexus:fps',
    DARK_MODE: 'nexus:darkMode',
} as const;

// Error messages
export const ERROR_MESSAGES = {
    WEBGL_NOT_SUPPORTED: 'WebGL is not supported in your browser',
    LOAD_FAILED: 'Failed to load resources',
    NETWORK_ERROR: 'Network error occurred',
    NOT_FOUND: 'Resource not found',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
    COPIED: 'Copied to clipboard',
    SENT: 'Message sent successfully',
    SAVED: 'Changes saved',
} as const;

// Regex patterns
export const PATTERNS = {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    URL: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
    PHONE: /^[+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
} as const;

// Default metadata
export const DEFAULT_META = {
    TITLE: 'Nexus - Immersive 3D Web Experiences',
    DESCRIPTION:
        'Experience the future of web design with cutting-edge 3D rendering and interactive animations',
    AUTHOR: 'Nexus Studio',
    KEYWORDS: ['WebGL', '3D', 'React', 'Three.js', 'Interactive', 'Immersive'],
    OG_IMAGE: '/og-image.png',
} as const;