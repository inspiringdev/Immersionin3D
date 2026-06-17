import { useEffect, useRef } from 'react';
import { useAppStore } from '@/store/appStore';

export const useFPS = () => {
  const setFps = useAppStore((state) => state.setFps);
  const frameCount = useRef(0);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const currentTime = Date.now();
      const elapsed = currentTime - lastTime.current;
      const fps = Math.round((frameCount.current / elapsed) * 1000);
      setFps(fps);
      frameCount.current = 0;
      lastTime.current = currentTime;
    }, 1000);

    return () => clearInterval(interval);
  }, [setFps]);

  const incrementFrame = () => {
    frameCount.current++;
  };

  return { incrementFrame };
};

export const useScrollAnimation = (callback: (progress: number) => void) => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? scrollTop / docHeight : 0;
      callback(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [callback]);
};

export const useWindowSize = () => {
  const [size, setSize] = React.useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
};
