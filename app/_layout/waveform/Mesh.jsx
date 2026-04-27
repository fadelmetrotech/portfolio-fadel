'use client';

import { useMemo, useRef } from 'react';

import { Environment, PerspectiveCamera } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function WaveformMesh({ isMobile }) {
  const count = isMobile ? 80 : 160;
  const radius = isMobile ? 3 : 5.5;
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(state => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const px = state.pointer.x;
    const py = state.pointer.y;

    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const wave1 = Math.sin(theta * 4 + t * 2) * 0.4;
      const wave2 = Math.sin(theta * 9 - t * 3) * 0.25;
      const wave3 = Math.sin(theta * 15 + t * 5) * 0.15;
      const pulse = Math.sin(t * 0.5) * 0.2;
      const amplitude = Math.max(0.1, 0.8 + wave1 + wave2 + wave3 + pulse);

      dummy.position.set(Math.cos(theta) * radius, 0, Math.sin(theta) * radius);
      dummy.scale.set(0.04, amplitude * 3, 0.04);
      dummy.rotation.set(0, -theta, 0);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
    meshRef.current.rotation.y = t * 0.1 + px * 0.8;
    meshRef.current.rotation.x = py * 0.4 + Math.sin(t * 0.2) * 0.1;
    meshRef.current.rotation.z = Math.sin(t * 0.15) * 0.05;
    meshRef.current.position.y = py * 1.5;
    meshRef.current.position.x = px * 1.5;
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 18]} fov={25} />
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={2.5}
        color='#ffffff'
      />
      <directionalLight
        position={[-10, -10, -5]}
        intensity={1.5}
        color='#d4d4d4'
      />

      <instancedMesh ref={meshRef} args={[null, null, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color='#ffffff'
          metalness={0.9}
          roughness={0.15}
          emissive='#1a1a1a'
        />
      </instancedMesh>

      <Environment files='/other/studio_small_09_1k.hdr' blur={0.8} />
    </>
  );
}

export default WaveformMesh;
