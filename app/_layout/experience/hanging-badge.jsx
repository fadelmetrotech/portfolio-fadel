'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import Image from 'next/image';

const MAX_SWING = 16; // degrees
const VELOCITY_TO_DEG = 0.0055; // px/s → degrees

/** Metal swivel clip that hooks the lanyard to the card slot. */
function Clip() {
  return (
    <svg
      width='34'
      height='58'
      viewBox='0 0 34 58'
      className='relative z-20 mb-[-14px] drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)]'
      aria-hidden='true'
    >
      <defs>
        <linearGradient id='metal' x1='0' y1='0' x2='1' y2='0'>
          <stop offset='0' stopColor='#8e9196' />
          <stop offset='0.35' stopColor='#f4f5f7' />
          <stop offset='0.55' stopColor='#c9ccd1' />
          <stop offset='1' stopColor='#6f7277' />
        </linearGradient>
      </defs>
      {/* ring the strap loops through */}
      <rect
        x='7'
        y='1.5'
        width='20'
        height='12'
        rx='6'
        fill='none'
        stroke='url(#metal)'
        strokeWidth='3'
      />
      {/* swivel neck */}
      <rect x='14' y='12' width='6' height='8' rx='2' fill='url(#metal)' />
      {/* clasp body */}
      <rect x='9' y='19' width='16' height='22' rx='5' fill='url(#metal)' />
      <rect
        x='12'
        y='23'
        width='3'
        height='14'
        rx='1.5'
        fill='#5d6065'
        opacity='0.45'
      />
      {/* hook going into the card slot */}
      <path
        d='M13 40 v8 a4 4 0 0 0 8 0 v-8'
        fill='none'
        stroke='url(#metal)'
        strokeWidth='3'
        strokeLinecap='round'
      />
    </svg>
  );
}

/**
 * Printed fabric lanyard strap in the brand color, with the brand logo
 * repeated along it. Fades out toward the top.
 */
function Strap({ color, pattern }) {
  return (
    <div
      className='relative z-10 h-[clamp(120px,22vh,230px)] w-[30px] overflow-hidden rounded-b-[4px]'
      style={{
        backgroundColor: color,
        maskImage: 'linear-gradient(to bottom, transparent, #000 35%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 35%)',
      }}
      aria-hidden='true'
    >
      {/* printed logos, anchored at the clip end */}
      <div
        className='absolute inset-0 opacity-90'
        style={{
          backgroundImage: `url(${pattern})`,
          backgroundRepeat: 'repeat-y',
          backgroundSize: '30px auto',
          backgroundPosition: 'center bottom',
        }}
      />
      {/* fabric shading */}
      <div
        className='absolute inset-0'
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.28), rgba(255,255,255,0.1) 35%, rgba(0,0,0,0.04) 65%, rgba(0,0,0,0.3))',
        }}
      />
      {/* stitching */}
      <div className='absolute inset-y-0 left-[3px] border-l border-dashed border-white/30' />
      <div className='absolute inset-y-0 right-[3px] border-r border-dashed border-white/30' />
    </div>
  );
}

/**
 * ID badge hanging from a lanyard. Scrolling pushes it to the right and it
 * swings back to rest with a damped pendulum spring when scrolling stops.
 */
export function HangingBadge({ src, alt, strap, index = 0 }) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);

  // Scrolling down (positive velocity) swings the badge to the right.
  const target = useTransform(velocity, v =>
    reduceMotion
      ? 0
      : Math.max(-MAX_SWING, Math.min(MAX_SWING, -v * VELOCITY_TO_DEG)),
  );

  // Underdamped spring → natural pendulum overshoot before settling.
  const swing = useSpring(target, {
    stiffness: 38 + index * 4,
    damping: 4.2,
    mass: 1.15,
  });

  // The card lags slightly behind the strap (second joint at the clip).
  const lag = useSpring(swing, { stiffness: 90, damping: 9 });
  const cardRotate = useTransform([swing, lag], ([s, l]) => (l - s) * 0.7);

  // A little 3D twist and a sheen that slides across the plastic as it moves.
  const twist = useTransform(swing, [-MAX_SWING, MAX_SWING], [14, -14]);
  const sheenX = useTransform(swing, [-MAX_SWING, MAX_SWING], ['100%', '0%']);
  const shadowX = useTransform(swing, [-MAX_SWING, MAX_SWING], [28, -28]);
  const shadow = useTransform(
    shadowX,
    x =>
      `${x}px 36px 80px -14px rgba(0,0,0,0.38), ${x / 3}px 10px 24px -4px rgba(0,0,0,0.16)`,
  );

  return (
    <div style={{ perspective: '1400px' }}>
      <motion.div
        className='flex flex-col items-center will-change-transform'
        style={{ rotate: swing, rotateY: twist, transformOrigin: '50% 0%' }}
      >
        <Strap color={strap.color} pattern={strap.pattern} />
        <Clip />

        <motion.div
          className='relative aspect-[300/380] w-[min(300px,75vw)] overflow-hidden rounded-2xl bg-secondary lg:aspect-[360/460] lg:w-[360px]'
          style={{
            rotate: cardRotate,
            transformOrigin: '50% 0%',
            boxShadow: shadow,
          }}
        >
          <Image
            src={src}
            fill
            sizes='360px'
            alt={alt}
            className='object-cover'
          />

          {/* punched slot for the clip */}
          <div
            className='absolute left-1/2 top-[3.2%] z-10 h-[3.4%] w-[24%] -translate-x-1/2 rounded-full bg-background'
            style={{ boxShadow: 'inset 0 2px 3px rgba(0,0,0,0.45)' }}
          />

          {/* plastic sheen */}
          <motion.div
            className='pointer-events-none absolute inset-0 z-10'
            style={{
              backgroundImage:
                'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.22) 48%, transparent 62%)',
              backgroundSize: '260% 100%',
              backgroundPositionX: sheenX,
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
