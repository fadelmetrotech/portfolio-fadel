'use client';

import { useEffect, useState } from 'react';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';

export function CursorPreview({ activeProject }) {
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

  if (!activeProject) return null;

  return (
    <motion.div
      className='pointer-events-none fixed z-[999] hidden h-[250px] w-[350px] overflow-hidden rounded-xl shadow-2xl lg:block'
      style={{
        left: x,
        top: y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
    >
      <div className='relative size-full'>
        <Image
          src={activeProject.image}
          fill
          alt={activeProject.title}
          className='object-cover'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />
        <div className='absolute bottom-6 left-6 text-white'>
          <p className='text-xs font-bold uppercase tracking-widest opacity-60'>
            {activeProject.year}
          </p>
          <h4 className='text-xl font-bold'>{activeProject.title}</h4>
        </div>
      </div>
    </motion.div>
  );
}
