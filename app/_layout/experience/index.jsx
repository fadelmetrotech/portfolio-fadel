'use client';

import { useRef } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';

import { HangingBadge } from './hanging-badge';

const experiences = [
  {
    period: '2024 — Present',
    title: 'Voice213',
    role: 'CTO',
    color: '#ea580c',
    tagline:
      'Building the AI voice of Algeria: Darija text-to-speech, from model training to production.',
    stats: [
      { value: '214h', label: 'Darija audio trained' },
      { value: 'Real-time', label: 'TTS inference API' },
      { value: 'End-to-end', label: 'Model → product' },
    ],
    badge: '/badges/voice213.webp',
    strap: { color: '#c54714', pattern: '/badges/strap-voice213.png' },
    align: 'left',
  },
  {
    period: '2026 — Present',
    title: 'QResto',
    role: 'Co-founder',
    color: '#d9472a',
    tagline: 'AI-powered QR menus and table ordering for Algerian restaurants.',
    stats: [
      { value: '3 apps', label: 'Client · Waiter · Owner' },
      { value: 'GPT-4o', label: 'Paper menu → digital' },
      { value: 'FR · AR · EN', label: 'Multilingual' },
    ],
    badge: '/badges/qresto.webp',
    strap: { color: '#ce4123', pattern: '/badges/strap-qresto.png' },
    align: 'right',
  },
  {
    period: '2026 — Present',
    title: 'Amana',
    role: 'Project Leader',
    color: '#1652f0',
    tagline: 'Canada → Algeria money transfers, tracked step by step.',
    stats: [
      { value: 'CAD → DZD', label: 'Canada to Algeria' },
      { value: '4 steps', label: 'Live transfer tracking' },
      { value: '4 payouts', label: 'CCP · BaridiMob · Bank · Cash' },
    ],
    badge: '/badges/amana.webp',
    strap: { color: '#174ddd', pattern: '/badges/strap-amana.png' },
    align: 'left',
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: i => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.33, 1, 0.68, 1] },
  }),
};

function ExperienceCard({
  period,
  title,
  role,
  color,
  tagline,
  stats,
  badge,
  strap,
  align,
  index,
}) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.95, 1, 1, 0.95],
  );

  const isRight = align === 'right';

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, scale }}
      className={`flex flex-col gap-6 py-10 lg:gap-8 lg:py-24 ${
        index !== experiences.length - 1
          ? 'border-b border-muted-foreground/20'
          : ''
      } ${isRight ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
    >
      {/* Text Side */}
      <motion.div
        style={{ y }}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, margin: '-15%' }}
        className='flex flex-1 flex-col justify-center gap-6 lg:gap-8'
      >
        <motion.div
          custom={0}
          variants={reveal}
          className='flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground sm:text-sm'
        >
          <span className='font-semibold text-foreground'>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className='h-px w-10 bg-foreground/30' />
          <span>{period}</span>
        </motion.div>

        <motion.h3
          custom={1}
          variants={reveal}
          className='text-[clamp(3rem,8vw,8.5rem)] font-bold leading-[0.9] tracking-tighter'
        >
          {title}
        </motion.h3>

        <motion.span
          custom={2}
          variants={reveal}
          className='inline-flex w-fit items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white sm:text-sm'
          style={{ backgroundColor: color }}
        >
          <span className='size-1.5 rounded-full bg-white/80' />
          {role}
        </motion.span>

        <motion.p
          custom={3}
          variants={reveal}
          className='max-w-xl text-[clamp(1.25rem,2.1vw,2rem)] font-medium leading-snug tracking-tight text-foreground/85'
        >
          {tagline}
        </motion.p>

        <motion.dl
          custom={4}
          variants={reveal}
          className='grid max-w-xl grid-cols-3 gap-4 border-t border-foreground/15 pt-6 sm:gap-8'
        >
          {stats.map(stat => (
            <div key={stat.label} className='flex flex-col gap-1.5'>
              <dt
                className='text-[clamp(1.05rem,2.2vw,2rem)] font-semibold leading-none tracking-tight'
                style={{ color }}
              >
                {stat.value}
              </dt>
              <dd className='text-[0.7rem] uppercase leading-snug tracking-[0.14em] text-muted-foreground sm:text-xs'>
                {stat.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Badge Side */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [40, -40]) }}
        className='flex flex-1 items-center justify-center'
      >
        <HangingBadge
          src={badge}
          alt={`${title} badge`}
          strap={strap}
          index={index}
        />
      </motion.div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section className='container relative py-10 lg:py-32'>
      <div className='mb-8 lg:mb-20'>
        <motion.h2
          className='text-[clamp(2.5rem,10vw,11em)] font-semibold leading-[0.88]'
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        >
          Experience
        </motion.h2>
      </div>

      <div className='flex flex-col'>
        {experiences.map((exp, index) => (
          <ExperienceCard key={exp.title} {...exp} index={index} />
        ))}
      </div>
    </section>
  );
}
