'use client';

import { useState } from 'react';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const websiteItems = [
  {
    src: '/projects/mouline.webp',
    alt: 'Mouline',
    href: 'https://mouline.site',
    internal: false,
  },
  {
    src: '/projects/doramoto.webp',
    alt: 'Dora Moto',
    href: 'https://doramoto.store',
    internal: false,
  },
  {
    src: '/projects/qresto.webp',
    alt: 'QResto',
    href: 'https://qresto.food',
    internal: false,
  },
  {
    src: '/projects/elevate.png',
    alt: 'Elevate',
    href: 'https://github.com/fadelmetrotech',
    bg: '#f2f0ec',
    internal: false,
  },
  {
    src: '/projects/hirevo/landing.png',
    alt: 'Hirevo',
    href: 'https://github.com/fadelmetrotech',
    bg: '#080c18',
    internal: false,
  },
  {
    src: '/projects/elevate-dashboard.png',
    alt: 'Elevate Dashboard',
    href: 'https://github.com/fadelmetrotech',
    bg: '#13131a',
    internal: false,
  },
  {
    src: '/projects/nexus.png',
    alt: 'Nexus',
    title: 'Nexus',
    year: '2025',
    description:
      'Platform for a medical hackathon connecting future healthcare leaders with engineering talent to build real solutions.',
    href: 'https://github.com/fadelmetrotech',
    bg: '#0b0e1a',
    internal: false,
  },
];

const appItems = [
  {
    src: '/projects/wassile-app.webp',
    alt: 'Wassile Login',
    label: 'Wassile',
  },
  {
    src: '/projects/qresto-app.webp',
    alt: 'QResto Login',
    label: 'QResto',
    href: 'https://qresto.food',
    internal: false,
  },
  {
    src: '/projects/amana-app.webp',
    alt: 'Amana Login',
    label: 'Amana',
  },
  {
    src: '/projects/voice213-screen1.png',
    alt: 'Voice213',
    label: 'Voice213',
    href: 'https://github.com/fadelmetrotech',
    internal: false,
  },
  {
    src: '/projects/voice213-app.png',
    alt: 'Voice213 Tools',
    label: 'Voice213',
    href: 'https://github.com/fadelmetrotech',
    internal: false,
  },
  {
    src: '/projects/hirevo/app-home.png',
    alt: 'Hirevo App',
    label: 'Hirevo',
    href: 'https://github.com/fadelmetrotech',
    internal: false,
  },
  {
    src: '/projects/hirevo/app-ai-chat.png',
    alt: 'Hirevo AI Chat',
    label: 'Hirevo',
    href: 'https://github.com/fadelmetrotech',
    internal: false,
  },
];

/** Renders a Link when the project has a public URL, otherwise a plain div. */
function ProjectLink({ href, internal, children, ...props }) {
  if (!href) return <div {...props}>{children}</div>;
  return (
    <Link
      href={href}
      target={internal ? undefined : '_blank'}
      rel={internal ? undefined : 'noopener noreferrer'}
      {...props}
    >
      {children}
    </Link>
  );
}

function IPhoneFrame({ src, alt, href, label, internal, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
      whileHover={{ y: -8, scale: 1.03 }}
      className='flex flex-col items-center gap-4'
    >
      <ProjectLink href={href} internal={internal}>
        {/* iPhone 13 Pro Max body */}
        <div
          className='relative overflow-hidden'
          style={{
            width: 'clamp(160px, 42vw, 260px)',
            aspectRatio: '428/926',
            borderRadius: 'clamp(28px, 5vw, 52px)',
            border: 'clamp(8px, 1.5vw, 14px) solid #1c1c1e',
            background: '#000',
            boxShadow: '0 0 0 2px #3a3a3c, 0 48px 90px -12px rgba(0,0,0,0.85)',
          }}
        >
          {/* Notch — flush at top, rounded bottom corners */}
          <div
            className='absolute left-1/2 top-0 z-10 -translate-x-1/2 bg-[#1c1c1e]'
            style={{
              width: '38%',
              height: '26px',
              borderBottomLeftRadius: '18px',
              borderBottomRightRadius: '18px',
            }}
          />
          {/* Screenshot — starts below the notch so content is never hidden */}
          <div className='absolute inset-x-0 bottom-0' style={{ top: '26px' }}>
            <Image
              src={src}
              fill
              sizes='(max-width: 640px) 42vw, 260px'
              alt={alt}
              className='object-cover object-top'
            />
          </div>
          {/* Home indicator */}
          <div
            className='absolute bottom-2 left-1/2 z-10 -translate-x-1/2 bg-white/50'
            style={{ width: '30%', height: '5px', borderRadius: '5px' }}
          />
        </div>
      </ProjectLink>
      <span className='text-base font-medium uppercase tracking-[0.2em] text-background/50'>
        {label}
      </span>
    </motion.div>
  );
}

function MacbookFrame({ src, alt, href, internal, i }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = e => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation based on mouse position
    const multiplier = 8; // Adjust for more/less tilt
    setRotateX(((y - centerY) / centerY) * -multiplier);
    setRotateY(((x - centerX) / centerX) * multiplier);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay: i * 0.15, ease: [0.33, 1, 0.68, 1] }}
      className='flex flex-col items-center'
      style={{ perspective: '2000px' }}
    >
      <ProjectLink
        href={href}
        internal={internal}
        className='group relative w-full'
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          animate={{ rotateX, rotateY }}
          transition={{ type: 'spring', damping: 25, stiffness: 150 }}
          style={{ transformStyle: 'preserve-3d' }}
          className='relative w-full'
        >
          {/* Floating Shadow */}
          <div className='absolute bottom-[-4vw] left-1/2 h-[2vw] w-4/5 -translate-x-1/2 rounded-full bg-black/20 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-black/30' />

          {/* Macbook Body */}
          <div
            className='relative mx-auto w-full max-w-[800px] overflow-hidden'
            style={{ aspectRatio: '16/10' }}
          >
            {/* Bezel */}
            <div className='pointer-events-none absolute inset-0 z-20 rounded-[1.5vw] border-[0.8vw] border-[#1c1c1e] bg-transparent shadow-inner' />

            {/* Camera Dot */}
            <div className='absolute left-1/2 top-[0.4vw] z-30 h-[0.3vw] w-[0.3vw] -translate-x-1/2 rounded-full bg-[#3a3a3c]' />

            {/* Screen Content */}
            <div className='absolute inset-[0.8vw] z-10 overflow-hidden rounded-[0.8vw] bg-black'>
              <Image
                src={src}
                fill
                sizes='(max-width: 1024px) 100vw, 50vw'
                alt={alt}
                className='object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105'
              />

              {/* Glass Reflection Overlay */}
              <div className='absolute inset-0 z-20 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
            </div>
          </div>

          {/* Macbook Base */}
          <div className='relative mx-auto mt-[-0.2vw] h-[0.8vw] w-[90%] rounded-b-[1vw] bg-[#3a3a3c] shadow-lg' />
          <div className='mx-auto h-[0.4vw] w-[15%] rounded-b-[0.5vw] bg-[#1c1c1e]' />
        </motion.div>
      </ProjectLink>
      <span className='mt-12 text-base font-bold uppercase tracking-[0.4em] text-foreground/40'>
        {alt}
      </span>
    </motion.div>
  );
}

export function Project() {
  return (
    <section className='bg-[#f0f4f1] py-16 sm:py-24 lg:py-48'>
      <div className='px-4 sm:px-[3vw]'>
        <motion.h2
          className='mb-16 text-[12vw] font-bold tracking-tighter text-foreground sm:mb-24 lg:mb-32 lg:text-[7vw]'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Selected Websites
        </motion.h2>

        {/* ── Websites grid ── */}
        <div className='grid grid-cols-1 gap-16 sm:gap-24 lg:grid-cols-2 lg:gap-x-[5vw] lg:gap-y-[8vw]'>
          {websiteItems.map((item, i) => (
            <MacbookFrame key={item.alt} {...item} i={i} />
          ))}
        </div>
      </div>

      {/* ── Mobile apps section ── */}
      <div className='bg-secondary-foreground px-4 py-16 sm:px-6 sm:py-24 lg:py-48'>
        <motion.h2
          className='mb-16 text-center text-[12vw] font-bold tracking-tighter text-background sm:mb-24 lg:mb-32 lg:text-[7vw]'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Mobile Apps
        </motion.h2>
        <div className='flex flex-wrap items-end justify-center gap-8 sm:gap-12 lg:gap-20'>
          {appItems.map(({ src, alt, href, label, internal }, i) => (
            <IPhoneFrame
              key={alt}
              src={src}
              alt={alt}
              href={href}
              label={label}
              internal={internal}
              i={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
