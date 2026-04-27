'use client';

import { Canvas } from '@react-three/fiber';
import dynamic from 'next/dynamic';

const FruitNinja = dynamic(
  () => import('./FruitNinja').then(m => ({ default: m.FruitNinja })),
  { ssr: false },
);

export function ThreeCanvas({ isMobile }) {
  const dpr = Math.min(1, window.devicePixelRatio);

  return (
    <Canvas
      dpr={[dpr, 1]}
      gl={{ antialias: true }}
      flat
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <FruitNinja isMobile={isMobile} />
    </Canvas>
  );
}
