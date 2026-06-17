'use client';

import React from 'react';
import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing';

export const Effects: React.FC = () => {
    return (
        <EffectComposer multisampling={8}>
            {/* Bloom effect for glowing materials */}
            <Bloom
                intensity={1.5}
                luminanceThreshold={0.2}
                luminanceSmoothing={0.9}
                resolutionScale={2}
                blendFunction={0} // 0 = SCREEN (No longer needed to import BlendFunction manually)
            />

            {/* Vignette effect for better focus */}
            <Vignette
                offset={0.5}
                darkness={0.4}
                eskil={false}
                blendFunction={1} // 1 = NORMAL
            />

            {/* REMOVED: ColorGrading is no longer exported in the current version */}

            {/* REPLACED WITH: ToneMapping for better color handling */}
            <ToneMapping adaptive />
        </EffectComposer>
    );
};

// Fallback for postprocessing not available
export const EffectsSimplified: React.FC = () => {
    // We need to import useThree if we are using it here
    const { useThree } = require('@react-three/fiber');
    const { gl } = useThree();

    React.useEffect(() => {
        // Add subtle tone mapping for better colors
        gl.toneMappingExposure = 1;
    }, [gl]);

    return null;
};