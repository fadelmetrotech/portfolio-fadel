'use client';

import { motion } from 'framer-motion';

export function InfiniteText({ text, speed = 20 }) {
  return (
    <div className='flex overflow-hidden whitespace-nowrap py-4'>
      <motion.div
        className='flex gap-12 px-6'
        animate={{ x: [0, -1000] }}
        transition={{
          repeat: Infinity,
          duration: speed,
          ease: 'linear',
        }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className='text-xs font-bold uppercase tracking-[0.4em] text-background/20'
          >
            {text}
          </span>
        ))}
      </motion.div>
      <motion.div
        className='flex gap-12 px-6'
        animate={{ x: [0, -1000] }}
        transition={{
          repeat: Infinity,
          duration: speed,
          ease: 'linear',
        }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className='text-xs font-bold uppercase tracking-[0.4em] text-background/20'
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
