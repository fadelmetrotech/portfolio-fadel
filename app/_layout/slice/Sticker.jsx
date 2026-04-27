'use client';

import { useEffect, useRef, useState } from 'react';

import { Plane } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';

const TORQUE_IMPULSE_MIN = 1;
const TORQUE_IMPULSE_MAX = 3;
const IMPULSE_TIMEOUT = 100;

const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export function Sticker({ positionX, image, imageSliced, isMobile }) {
  const bodyRef = useRef();
  const [sliced, setSliced] = useState(false);
  const { viewport } = useThree();

  useEffect(() => {
    const rigidBody = bodyRef.current;
    if (!rigidBody) return undefined;

    const torque = getRandomInt(TORQUE_IMPULSE_MIN, TORQUE_IMPULSE_MAX);
    const impulseY = isMobile
      ? getRandomInt(viewport.height * 2, viewport.height * 2.8)
      : getRandomInt(viewport.height * 2, viewport.height * 3 + 2);

    const t = setTimeout(() => {
      rigidBody.applyImpulse({ x: 0, y: impulseY, z: 0 }, true);
      rigidBody.addTorque({ x: 0, y: 0, z: torque }, true);
    }, IMPULSE_TIMEOUT);

    return () => clearTimeout(t);
  }, [isMobile, viewport.height]);

  const cfg = isMobile
    ? { position: [positionX, -5, 0], scale: 0.8 }
    : { position: [positionX, -7, 0], scale: 1 };

  return (
    <RigidBody
      ref={bodyRef}
      collisionGroups={0x00000001}
      position={cfg.position}
      colliders='ball'
    >
      <Plane
        scale={cfg.scale}
        castShadow
        receiveShadow
        onPointerEnter={() => !sliced && setSliced(true)}
      >
        <meshPhysicalMaterial
          transparent
          polygonOffset
          polygonOffsetFactor={-10}
          map={sliced ? imageSliced : image}
          mapFlipY={false}
          mapAnisotropy={16}
          iridescence={2}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1400]}
          roughness={1}
          clearcoat={0.5}
          metalness={0.75}
          toneMapped={false}
        />
      </Plane>
    </RigidBody>
  );
}
