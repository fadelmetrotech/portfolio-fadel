'use client';

import { Canvas } from '@react-three/fiber';
import dynamic from 'next/dynamic';

const WaveformMesh = dynamic(() => import('./Mesh'), { ssr: false });

export function WaveformCanvas({ isMobile }) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 18], fov: 25 }}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    >
      <WaveformMesh isMobile={isMobile} />
    </Canvas>
  );
}
