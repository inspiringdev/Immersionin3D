'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface SceneContextType {
    particlesRef: any;
    torusKnotRef: any;
    ringGroupRef: any;
    setCameraTarget: (target: [number, number, number]) => void;
    triggerParticleBurst: (position: [number, number, number]) => void;
    rotateActiveObject: () => void;
}

const SceneContext = createContext<SceneContextType | undefined>(undefined);

export const SceneProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [particlesRef, setParticlesRef] = useState(null);
    const [torusKnotRef, setTorusKnotRef] = useState(null);
    const [ringGroupRef, setRingGroupRef] = useState(null);

    const setCameraTarget = useCallback((target: [number, number, number]) => {
        // Implementation handled in camera controller
    }, []);

    const triggerParticleBurst = useCallback((position: [number, number, number]) => {
        if (particlesRef) {
            // Particle burst animation handled in particles component
        }
    }, [particlesRef]);

    const rotateActiveObject = useCallback(() => {
        if (torusKnotRef) {
            // Rotation handled in torus knot component
        }
    }, [torusKnotRef]);

    const value: SceneContextType = {
        particlesRef,
        torusKnotRef,
        ringGroupRef,
        setCameraTarget,
        triggerParticleBurst,
        rotateActiveObject,
    };

    return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>;
};

export const useScene = () => {
    const context = useContext(SceneContext);
    if (!context) {
        throw new Error('useScene must be used within SceneProvider');
    }
    return context;
};