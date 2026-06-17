import { useEffect, useRef, useState } from 'react';

interface MousePosition {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export const useMouse = (): MousePosition => {
  const [mouse, setMouse] = useState<MousePosition>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
  });

  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const vx = x - lastPos.current.x;
      const vy = y - lastPos.current.y;

      setMouse({ x, y, vx, vy });
      lastPos.current = { x, y };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return mouse;
};

export const useIntersectionObserver = (
  callback: (isVisible: boolean) => void,
  options = {}
) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      callback(entry.isIntersecting);
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [callback]);

  return ref;
};

export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
};
