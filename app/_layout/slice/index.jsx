'use client';

import { useEffect, useState } from 'react';

import dynamic from 'next/dynamic';

const ThreeCanvas = dynamic(
  () => import('./ThreeCanvas').then(m => ({ default: m.ThreeCanvas })),
  { ssr: false },
);

export function SliceSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    const handler = e => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <section className='relative h-screen w-full overflow-hidden bg-background'>
      {/* Text — centered, above the canvas */}
      <div className='pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 text-center'>
        <div>
          <h2
            className='font-medium leading-[0.9]'
            style={{ fontSize: 'clamp(1.8rem, 8vw, 8em)' }}
          >
            Let&apos;s slice through
          </h2>
          <h2
            className='font-medium leading-[0.9]'
            style={{ fontSize: 'clamp(1.8rem, 8vw, 8em)' }}
          >
            your next challenge
          </h2>
          <h2
            className='font-medium leading-[0.9]'
            style={{ fontSize: 'clamp(1.8rem, 8vw, 8em)' }}
          >
            together!
          </h2>
        </div>
        <p className='px-4 text-base text-muted-foreground sm:text-xl'>
          Start your project with a trusted partner today.
        </p>
      </div>

      {/* 3D Canvas — loaded only in browser */}
      <ThreeCanvas isMobile={isMobile} />
    </section>
  );
}
