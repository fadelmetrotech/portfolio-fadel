'use client';

import { useEffect } from 'react';

import { motion, useMotionValue, useSpring } from 'framer-motion';

export function Aura() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = e => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className='pointer-events-none fixed inset-0 z-0 overflow-hidden'
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(55, 118, 171, 0.15), transparent 80%)`,
      }}
    />
  );
}
