import { create } from 'zustand';

interface AppStore {
  // UI State
  isLoaded: boolean;
  setIsLoaded: (loaded: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  
  // 3D State
  activeObject: string | null;
  setActiveObject: (id: string | null) => void;
  autoRotate: boolean;
  setAutoRotate: (enabled: boolean) => void;
  showParticles: boolean;
  setShowParticles: (show: boolean) => void;
  
  // Navigation
  currentSection: string;
  setCurrentSection: (section: string) => void;
  
  // Performance
  fps: number;
  setFps: (fps: number) => void;
  showFpsCounter: boolean;
  setShowFpsCounter: (show: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  isLoaded: false,
  setIsLoaded: (loaded) => set({ isLoaded: loaded }),
  isMobileMenuOpen: false,
  setIsMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  soundEnabled: true,
  setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
  
  activeObject: null,
  setActiveObject: (id) => set({ activeObject: id }),
  autoRotate: true,
  setAutoRotate: (enabled) => set({ autoRotate: enabled }),
  showParticles: true,
  setShowParticles: (show) => set({ showParticles: show }),
  
  currentSection: 'hero',
  setCurrentSection: (section) => set({ currentSection: section }),
  
  fps: 60,
  setFps: (fps) => set({ fps }),
  showFpsCounter: false,
  setShowFpsCounter: (show) => set({ showFpsCounter: show }),
}));
