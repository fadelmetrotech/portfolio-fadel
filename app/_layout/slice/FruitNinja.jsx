'use client';

import { useEffect, useState } from 'react';

import { PerspectiveCamera, useTexture } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';

import { Sticker } from './Sticker';

const LOGOS = [
  '/logos/threejs.webp',
  '/logos/docker.webp',
  '/logos/git.webp',
  '/logos/nodejs.webp',
  '/logos/react.webp',
  '/logos/typescript.webp',
  '/logos/vscode.webp',
  '/logos/npm.webp',
  '/logos/gsap.webp',
  '/logos/bug.webp',
];

const LOGOS_SLICED = [
  '/logos/sliced/threejsSliced.webp',
  '/logos/sliced/dockerSliced.webp',
  '/logos/sliced/gitSliced.webp',
  '/logos/sliced/nodejsSliced.webp',
  '/logos/sliced/reactSliced.webp',
  '/logos/sliced/typescriptSliced.webp',
  '/logos/sliced/vscodeSliced.webp',
  '/logos/sliced/npmSliced.webp',
  '/logos/sliced/gsapSliced.webp',
  '/logos/sliced/bugSliced.webp',
];

function Lighting() {
  return (
    <>
      <ambientLight intensity={1.3} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-5, 5, 5]} intensity={1} />
      <directionalLight position={[0, 5, -5]} intensity={1} />
    </>
  );
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function FruitNinja({ isMobile }) {
  const { viewport } = useThree();
  const textures = useTexture(LOGOS);
  const slicedTextures = useTexture(LOGOS_SLICED);
  const [fruits, setFruits] = useState([]);

  useEffect(() => {
    const interval = setInterval(
      () => {
        const half = viewport.width / 2 - 1;
        setFruits(prev => {
          const next = Array.from({ length: getRandomInt(1, 5) }, (_, i) => {
            const x = getRandomInt(half * -1, half);
            const idx = getRandomInt(0, textures.length - 1);
            return (
              <Sticker
                key={`${Date.now()}-${i}`}
                positionX={x}
                image={textures[idx]}
                imageSliced={slicedTextures[idx]}
                isMobile={isMobile}
              />
            );
          });
          return [...prev, ...next];
        });
      },
      isMobile ? 5000 : 3000,
    );

    return () => clearInterval(interval);
  }, [isMobile, viewport.width, textures, slicedTextures]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      <Lighting />
      <Physics
        interpolate
        timeStep={1 / 60}
        gravity={[0, -15, 0]}
        colliders={false}
      >
        {fruits}
      </Physics>
    </>
  );
}
