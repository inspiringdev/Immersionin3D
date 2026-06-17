// Animation utilities for common patterns
export const easing = {
    easeInOutQuad: (t: number): number => {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    },
    easeInOutCubic: (t: number): number => {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * (t - 2)) * (2 * (t - 2)) + 1;
    },
    easeOutBounce: (t: number): number => {
        const n1 = 7.5625;
        const d1 = 2.75;

        if (t < 1 / d1) {
            return n1 * t * t;
        } else if (t < 2 / d1) {
            return n1 * (t -= 1.5 / d1) * t + 0.75;
        } else if (t < 2.5 / d1) {
            return n1 * (t -= 2.25 / d1) * t + 0.9375;
        } else {
            return n1 * (t -= 2.625 / d1) * t + 0.984375;
        }
    },
};

// Color utilities
export const colorUtils = {
    hexToRgb: (hex: string): { r: number; g: number; b: number } => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
            ? {
                r: parseInt(result[1], 16) / 255,
                g: parseInt(result[2], 16) / 255,
                b: parseInt(result[3], 16) / 255,
            }
            : { r: 0, g: 0, b: 0 };
    },

    rgbToHex: (r: number, g: number, b: number): string => {
        return (
            '#' +
            [r, g, b]
                .map((x) => {
                    const hex = x.toString(16);
                    return hex.length === 1 ? '0' + hex : hex;
                })
                .join('')
        );
    },

    lerpColor: (
        color1: { r: number; g: number; b: number },
        color2: { r: number; g: number; b: number },
        t: number
    ): { r: number; g: number; b: number } => {
        return {
            r: color1.r + (color2.r - color1.r) * t,
            g: color1.g + (color2.g - color1.g) * t,
            b: color1.b + (color2.b - color1.b) * t,
        };
    },
};

// Math utilities
export const mathUtils = {
    clamp: (value: number, min: number, max: number): number => {
        return Math.max(min, Math.min(max, value));
    },

    lerp: (a: number, b: number, t: number): number => {
        return a + (b - a) * t;
    },

    map: (
        value: number,
        inMin: number,
        inMax: number,
        outMin: number,
        outMax: number
    ): number => {
        return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;
    },

    random: (min: number, max: number): number => {
        return Math.random() * (max - min) + min;
    },

    randomInt: (min: number, max: number): number => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    distance: (x1: number, y1: number, x2: number, y2: number): number => {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    },

    angle: (x1: number, y1: number, x2: number, y2: number): number => {
        return Math.atan2(y2 - y1, x2 - x1);
    },
};

// Performance utilities
export const performanceUtils = {
    measureTime: async (fn: () => Promise<void>): Promise<number> => {
        const start = performance.now();
        await fn();
        const end = performance.now();
        return end - start;
    },

    debounce: <T extends (...args: any[]) => any>(
        fn: T,
        delay: number
    ): ((...args: Parameters<T>) => void) => {
        let timeoutId: NodeJS.Timeout;
        return (...args: Parameters<T>) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn(...args), delay);
        };
    },

    throttle: <T extends (...args: any[]) => any>(
        fn: T,
        delay: number
    ): ((...args: Parameters<T>) => void) => {
        let lastRun = 0;
        return (...args: Parameters<T>) => {
            const now = Date.now();
            if (now - lastRun >= delay) {
                fn(...args);
                lastRun = now;
            }
        };
    },

    requestAnimationFrameThrottle: <T extends (...args: any[]) => any>(
        fn: T
    ): ((...args: Parameters<T>) => void) => {
        let frameId: number | null = null;
        return (...args: Parameters<T>) => {
            if (frameId !== null) {
                cancelAnimationFrame(frameId);
            }
            frameId = requestAnimationFrame(() => {
                fn(...args);
                frameId = null;
            });
        };
    },
};

// Local storage utilities
export const storageUtils = {
    setItem: (key: string, value: any): void => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.warn('Failed to set item in localStorage:', error);
        }
    },

    getItem: <T = any>(key: string, defaultValue?: T): T | undefined => {
        try {
            const item = localStorage.getItem(key);
            return item ? (JSON.parse(item) as T) : defaultValue;
        } catch (error) {
            console.warn('Failed to get item from localStorage:', error);
            return defaultValue;
        }
    },

    removeItem: (key: string): void => {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.warn('Failed to remove item from localStorage:', error);
        }
    },

    clear: (): void => {
        try {
            localStorage.clear();
        } catch (error) {
            console.warn('Failed to clear localStorage:', error);
        }
    },
};

// DOM utilities
export const domUtils = {
    addClass: (element: HTMLElement, className: string): void => {
        element.classList.add(className);
    },

    removeClass: (element: HTMLElement, className: string): void => {
        element.classList.remove(className);
    },

    toggleClass: (element: HTMLElement, className: string): void => {
        element.classList.toggle(className);
    },

    hasClass: (element: HTMLElement, className: string): boolean => {
        return element.classList.contains(className);
    },

    getScrollbarWidth: (): number => {
        const outer = document.createElement('div');
        outer.style.visibility = 'hidden';
        outer.style.overflow = 'scroll';
        document.body.appendChild(outer);

        const inner = document.createElement('div');
        outer.appendChild(inner);

        const scrollbarWidth = outer.offsetWidth - inner.offsetWidth;
        outer.parentNode?.removeChild(outer);

        return scrollbarWidth;
    },
};

// URL utilities
export const urlUtils = {
    getQueryParam: (param: string): string | null => {
        const params = new URLSearchParams(window.location.search);
        return params.get(param);
    },

    setQueryParam: (param: string, value: string): void => {
        const params = new URLSearchParams(window.location.search);
        params.set(param, value);
        window.history.pushState(
            {},
            '',
            `${window.location.pathname}?${params.toString()}`
        );
    },

    isExternalUrl: (url: string): boolean => {
        try {
            return new URL(url).origin !== window.location.origin;
        } catch {
            return false;
        }
    },
};