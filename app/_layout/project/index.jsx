'use client';

import { useState } from 'react';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

/** Websites: each project shows several pages, the first one featured. */
const websiteProjects = [
  {
    name: 'Mouline',
    tagline:
      'Algerian purées and chorbas, ordered online and delivered to all 58 wilayas.',
    url: 'https://mouline.site',
    pages: [
      {
        src: '/projects/mouline/home.webp',
        label: 'Home',
        href: 'https://mouline.site/fr',
      },
      {
        src: '/projects/mouline/epicerie.webp',
        label: 'Grocery shelf',
        href: 'https://mouline.site/fr',
      },
      {
        src: '/projects/mouline/commande.webp',
        label: 'Checkout',
        href: 'https://mouline.site/fr/commande',
      },
    ],
  },
  {
    name: 'QResto',
    tagline: 'AI-powered QR menus and table ordering for Algerian restaurants.',
    url: 'https://qresto.food',
    pages: [
      {
        src: '/projects/qresto/home.webp',
        label: 'Home',
        href: 'https://qresto.food',
      },
      {
        src: '/projects/qresto/menu.webp',
        label: 'Client menu',
        href: 'https://qresto.food/menu/demo',
      },
      {
        src: '/projects/qresto/menu-street.webp',
        label: 'Street menu template',
        href: 'https://qresto.food/menu/cheway-staifi?template=street',
      },
      {
        src: '/projects/qresto/features.webp',
        label: 'Features',
        href: 'https://qresto.food',
      },
      {
        src: '/projects/qresto/demo.webp',
        label: 'Book a demo',
        href: 'https://qresto.food/demo',
      },
      {
        src: '/projects/qresto/login.webp',
        label: 'Owner login',
        href: 'https://qresto.food/login',
      },
    ],
  },
  {
    name: 'Elevate',
    tagline: 'Next.js · TypeScript · Tailwind',
    url: 'https://github.com/fadelmetrotech',
    urlLabel: 'GitHub',
    pages: [
      {
        src: '/projects/elevate.png',
        label: 'Landing',
        href: 'https://github.com/fadelmetrotech',
      },
      {
        src: '/projects/elevate-dashboard.png',
        label: 'Dashboard',
        href: 'https://github.com/fadelmetrotech',
      },
    ],
  },
];

/** Mobile apps: each project shows several screens side by side. */
const appProjects = [
  {
    name: 'Wassile',
    tagline: 'Rides, food, shopping and parcels in one app.',
    screens: [
      { src: '/projects/wassile/home.webp', label: 'Home' },
      { src: '/projects/wassile/food.webp', label: 'Food order' },
      { src: '/projects/wassile/shop.webp', label: 'Shop' },
      { src: '/projects/wassile/documents.webp', label: 'Driver documents' },
    ],
  },
  {
    name: 'Amana',
    tagline: 'Canada → Algeria money transfers, tracked step by step.',
    screens: [
      { src: '/projects/amana/landing.webp', label: 'Home' },
      { src: '/projects/amana/how-it-works.webp', label: 'How it works' },
      { src: '/projects/amana/arabic.webp', label: 'Arabic' },
      { src: '/projects/amana/login.webp', label: 'Client space' },
    ],
  },
  {
    name: 'Voice213',
    tagline: 'AI studio for voice, text, image and video, built for Darija.',
    screens: [
      {
        src: '/projects/voice213-screen1.png',
        label: 'Home',
        href: 'https://github.com/fadelmetrotech',
      },
      {
        src: '/projects/voice213-tools.png',
        label: 'Tools',
        href: 'https://github.com/fadelmetrotech',
      },
      {
        src: '/projects/voice213-app.png',
        label: 'Virtual try-on',
        href: 'https://github.com/fadelmetrotech',
      },
      {
        src: '/projects/voice213-dashboard.png',
        label: 'Sign in',
        href: 'https://github.com/fadelmetrotech',
      },
    ],
  },
];

const pad = n => String(n).padStart(2, '0');

/** Renders an external Link when the page has a public URL, otherwise a plain div. */
function ProjectLink({ href, children, ...props }) {
  if (!href) return <div {...props}>{children}</div>;
  return (
    <Link href={href} target='_blank' rel='noopener noreferrer' {...props}>
      {children}
    </Link>
  );
}

function IPhoneFrame({ src, alt, href, label, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
      whileHover={{ y: -8, scale: 1.03 }}
      className='flex shrink-0 snap-center flex-col items-center gap-4'
    >
      <ProjectLink href={href}>
        {/* iPhone 13 Pro Max body */}
        <div
          className='relative overflow-hidden'
          style={{
            width: 'clamp(160px, 42vw, 230px)',
            aspectRatio: '428/926',
            borderRadius: 'clamp(28px, 5vw, 46px)',
            border: 'clamp(8px, 1.5vw, 12px) solid #1c1c1e',
            background: '#000',
            boxShadow: '0 0 0 2px #3a3a3c, 0 40px 70px -12px rgba(0,0,0,0.8)',
          }}
        >
          {/* Notch — flush at top, rounded bottom corners */}
          <div
            className='absolute left-1/2 top-0 z-10 -translate-x-1/2 bg-[#1c1c1e]'
            style={{
              width: '38%',
              height: '24px',
              borderBottomLeftRadius: '16px',
              borderBottomRightRadius: '16px',
            }}
          />
          {/* Screenshot — starts below the notch so content is never hidden */}
          <div className='absolute inset-x-0 bottom-0' style={{ top: '24px' }}>
            <Image
              src={src}
              fill
              sizes='(max-width: 640px) 42vw, 230px'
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
      <span className='flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-background/70 sm:text-sm'>
        <span className='text-background/40'>{pad(i + 1)}</span>
        {label}
      </span>
    </motion.div>
  );
}

/**
 * MacBook mockup. All sizes are in container units (cqw) so the bezel and
 * base stay in proportion whether the frame is featured or small.
 */
function MacbookFrame({ src, alt, href, label, featured, className, i }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = e => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const multiplier = featured ? 6 : 8;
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
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: i * 0.12, ease: [0.33, 1, 0.68, 1] }}
      className={`flex flex-col justify-center ${className ?? ''}`}
      style={{ perspective: '2000px' }}
    >
      <ProjectLink
        href={href}
        className='group relative block w-full [container-type:inline-size]'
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
          <div className='absolute bottom-[-6cqw] left-1/2 h-[4cqw] w-4/5 -translate-x-1/2 rounded-full bg-black/20 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-black/30' />

          {/* Macbook Body */}
          <div
            className='relative w-full overflow-hidden'
            style={{ aspectRatio: '16/10' }}
          >
            {/* Bezel */}
            <div className='pointer-events-none absolute inset-0 z-20 rounded-[3cqw] border-[1.7cqw] border-[#1c1c1e] bg-transparent shadow-inner' />

            {/* Camera Dot */}
            <div className='absolute left-1/2 top-[0.6cqw] z-30 size-[0.55cqw] -translate-x-1/2 rounded-full bg-[#3a3a3c]' />

            {/* Screen Content */}
            <div className='absolute inset-[1.7cqw] z-10 overflow-hidden rounded-[1.4cqw] bg-black'>
              <Image
                src={src}
                fill
                sizes={
                  featured
                    ? '(max-width: 1024px) 100vw, 62vw'
                    : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw'
                }
                alt={alt}
                className='object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105'
              />

              {/* Glass Reflection Overlay */}
              <div className='absolute inset-0 z-20 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
            </div>
          </div>

          {/* Macbook Base */}
          <div className='relative mx-auto mt-[-0.4cqw] h-[1.7cqw] w-[90%] rounded-b-[2cqw] bg-[#3a3a3c] shadow-lg' />
          <div className='mx-auto h-[0.8cqw] w-[15%] rounded-b-[1cqw] bg-[#1c1c1e]' />
        </motion.div>
      </ProjectLink>
      <span className='mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-foreground/40 sm:text-sm'>
        <span className='text-foreground/20'>{pad(i + 1)}</span>
        {label}
      </span>
    </motion.div>
  );
}

function WebsiteProject({ name, tagline, url, urlLabel, pages, index }) {
  // With 3+ pages the first one is featured (2×2), the rest fill around it.
  const hasFeature = pages.length > 2;

  return (
    <article>
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        className='mb-10 flex flex-col gap-6 border-t border-foreground/15 pt-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between lg:mb-20'
      >
        <div>
          <span className='text-xs font-semibold uppercase tracking-[0.3em] text-foreground/40 sm:text-sm'>
            {pad(index + 1)} · {pages.length} pages
          </span>
          <h3 className='mt-3 text-[clamp(2.75rem,7vw,6.5rem)] font-bold leading-[0.9] tracking-tighter text-foreground'>
            {name}
          </h3>
          <p className='mt-4 max-w-xl text-lg font-medium leading-snug text-foreground/60 sm:text-xl'>
            {tagline}
          </p>
        </div>
        <Link
          href={url}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-foreground hover:text-background'
        >
          {urlLabel ?? url.replace(/^https?:\/\//, '')}
          <span aria-hidden='true'>↗</span>
        </Link>
      </motion.header>

      <div
        className={`grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:gap-x-[3vw] lg:gap-y-[5vw] ${
          hasFeature ? 'lg:grid-cols-3' : ''
        }`}
      >
        {pages.map((page, i) => {
          const featured = hasFeature && i === 0;
          return (
            <MacbookFrame
              key={page.src}
              {...page}
              alt={`${name} — ${page.label}`}
              featured={featured}
              className={featured ? 'sm:col-span-2 lg:row-span-2' : ''}
              i={i}
            />
          );
        })}
      </div>
    </article>
  );
}

function AppProject({ name, tagline, screens, index }) {
  return (
    <article>
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        className='mb-10 flex flex-col items-center text-center sm:mb-14'
      >
        <span className='text-xs font-semibold uppercase tracking-[0.3em] text-background/40 sm:text-sm'>
          {pad(index + 1)} · {screens.length} screens
        </span>
        <h3 className='mt-3 text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.9] tracking-tighter text-background'>
          {name}
        </h3>
        <p className='mt-4 max-w-xl text-lg font-medium leading-snug text-background/50 sm:text-xl'>
          {tagline}
        </p>
      </motion.header>

      {/* Swipeable row on phones, centered wrap on larger screens */}
      <div className='-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-16 pt-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:p-0 lg:gap-12'>
        {screens.map((screen, i) => (
          <IPhoneFrame
            key={screen.src}
            {...screen}
            alt={`${name} — ${screen.label}`}
            i={i}
          />
        ))}
      </div>
    </article>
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

        <div className='flex flex-col gap-28 pb-16 sm:gap-36 sm:pb-24 lg:gap-48 lg:pb-48'>
          {websiteProjects.map((project, index) => (
            <WebsiteProject key={project.name} {...project} index={index} />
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

        <div className='mx-auto flex max-w-[1400px] flex-col gap-24 sm:gap-36 lg:gap-48'>
          {appProjects.map((project, index) => (
            <AppProject key={project.name} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
