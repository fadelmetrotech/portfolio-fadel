'use client';

import { useRef } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const experiences = [
  {
    year: '2024',
    title: 'Voice213',
    company: 'CTO — Chief Technology Officer',
    description:
      'Leading the technology behind a dedicated Text-to-Speech platform for the Algerian dialect (Darija), trained on 214+ hours of processed audio. Owns the complete stack — from PyTorch model training and fine-tuning to the Next.js frontend and real-time inference API.',
    badge: '/badges/voice213.webp',
    align: 'left',
  },
  {
    year: '2026',
    title: 'QResto',
    company: 'Co-founder',
    description:
      'Co-founded QResto, an AI-powered QR menu and table-ordering platform for Algerian restaurants. Guests scan the table QR code, browse the menu, get AI dish recommendations and send their order straight to staff; owners digitize paper menus in seconds with GPT-4o vision.',
    badge: '/badges/qresto.webp',
    align: 'right',
  },
  {
    year: '2026',
    title: 'Amana',
    company: 'Project Leader',
    description:
      'Leading Amana, a Canada → Algeria (CAD to DZD) transfer service. Customers sign in with Google, send a request and follow every transfer step by step with receipts, while the operations team works from a secure dashboard with permissions, audit trail and reports.',
    badge: '/badges/amana.webp',
    align: 'left',
  },
];

function ExperienceCard({
  year,
  title,
  company,
  description,
  badge,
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
        className='flex flex-1 flex-col justify-center gap-4 lg:gap-6'
      >
        <span className='text-xs uppercase tracking-[0.3em] text-muted-foreground sm:text-sm'>
          {year}
        </span>
        <h3 className='text-[clamp(2em,5vw,5.5em)] font-semibold leading-[1.05]'>
          {title}
        </h3>
        <p className='text-base font-semibold text-foreground/75 sm:text-xl lg:text-2xl'>
          {company}
        </p>
        <p className='mt-1 max-w-xl text-[0.95rem] leading-[1.8] text-foreground/60 sm:text-lg lg:text-xl lg:leading-[1.75]'>
          {description}
        </p>
      </motion.div>

      {/* Badge Side */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [40, -40]) }}
        className='flex flex-1 items-center justify-center'
      >
        <div
          className='relative aspect-[300/380] h-auto w-[min(300px,75vw)] overflow-hidden rounded-2xl bg-secondary lg:aspect-[360/460] lg:w-[360px]'
          style={{
            boxShadow:
              '0 32px 80px -12px rgba(0,0,0,0.35), 0 8px 24px -4px rgba(0,0,0,0.15)',
          }}
        >
          <Image
            src={badge}
            fill
            sizes='360px'
            alt={`${title} badge`}
            className='object-cover'
          />
        </div>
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
