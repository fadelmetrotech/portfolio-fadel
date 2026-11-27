'use client';

import { motion } from 'framer-motion';
import {
  SiAndroidstudio,
  SiArduino,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

import { Aura, MagneticButton, ParallaxReveal } from '@/components';
import { AboutIntro, Navbar, Transition, WaveformSection } from '@/layout';

const techStack = [
  {
    category: 'AI, Automation & Hardware',
    items: [
      { label: 'Agno (Phidata)', color: '#000000', badge: true },
      { label: 'Gemma & Groq', color: '#FF6C37', badge: true },
      { label: 'Custom TTS Models', color: '#4A90E2', badge: true },
      { label: 'ESP32 & Arduino', color: '#00979D', badge: true },
    ],
  },
  {
    category: 'Languages',
    items: [
      { label: 'Python', Icon: SiPython, color: '#3776AB' },
      { label: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
      { label: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
      { label: 'C++', Icon: SiCplusplus, color: '#00599C' },
      { label: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
      { label: 'CSS3', Icon: SiCss, color: '#1572B6' },
    ],
  },
  {
    category: 'Backend & Databases',
    items: [
      { label: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
      { label: 'FastAPI', Icon: SiFastapi, color: '#009688' },
      { label: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
      { label: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { label: 'Redis', Icon: SiRedis, color: '#DC382D' },
      { label: 'Firebase', Icon: SiFirebase, color: '#FFCA28' },
    ],
  },
  {
    category: 'Frontend & Mobile',
    items: [
      { label: 'Next.js', Icon: SiNextdotjs, color: '#000000' },
      { label: 'React', Icon: SiReact, color: '#61DAFB' },
      { label: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
      { label: 'Android Studio', Icon: SiAndroidstudio, color: '#3DDC84' },
    ],
  },
  {
    category: 'Tools & Workflows',
    items: [
      { label: 'Git', Icon: SiGit, color: '#F05032' },
      { label: 'GitHub', Icon: SiGithub, color: '#181717' },
      { label: 'Linux', Icon: SiLinux, color: '#FCC624' },
      { label: 'Docker', Icon: SiDocker, color: '#2496ED' },
    ],
  },
];

const timeline = [
  {
    year: '2024',
    event: 'Voice213',
    detail:
      'CTO of the first dedicated Algerian Darija TTS platform — 214+ hours of training data, custom CFM architecture, real-time inference API.',
  },
  {
    year: '2025',
    event: 'Confirmili',
    detail:
      'AI e-commerce chatbot automating order confirmations in native Darija via TTS, STT, and LLM pipelines.',
  },
  {
    year: '2025',
    event: 'NCS Hackathon',
    detail:
      'Shipped a full Next.js application from zero under hackathon pressure at NCS 2025.',
  },
  {
    year: '2026',
    event: 'QResto',
    detail:
      'Co-founded an AI-powered QR menu and table-ordering platform for Algerian restaurants.',
  },
  {
    year: '2026',
    event: 'Amana',
    detail:
      'Project leader of a Canada → Algeria (CAD to DZD) transfer service with live tracking and receipts.',
  },
];

const stats = [
  { value: '57', label: 'Repositories' },
  { value: '214h', label: 'Darija audio trained' },
  { value: '4', label: 'Live client products' },
  { value: '4', label: 'Hackathon projects' },
];

export default function About() {
  return (
    <Transition>
      {/* ── Waveform hero (Giats style) ── */}
      <WaveformSection />

      {/* ── Giats Intro Section ── */}
      <AboutIntro />

      {/* ── White stack / icons ── */}
      <section className='relative overflow-hidden bg-[#f0f4f1]'>
        <div className='container py-24 lg:py-32'>
          <motion.h2
            className='mb-24 font-semibold leading-[0.88] tracking-tighter'
            style={{ fontSize: 'clamp(3.5em, 8vw, 9em)' }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
          >
            Stack
          </motion.h2>

          <div className='flex flex-col gap-24'>
            {techStack.map(({ category, items }, i) => (
              <motion.div
                key={category}
                className='flex flex-col gap-12'
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <div className='flex items-center gap-6'>
                  <span className='text-xl font-semibold uppercase tracking-[0.2em] text-foreground/80 lg:text-2xl'>
                    {category}
                  </span>
                  <div className='h-px flex-1 bg-foreground/10' />
                </div>
                <div className='flex flex-wrap gap-5 lg:gap-10'>
                  {items.map(({ label, Icon, color, badge }, j) =>
                    badge ? (
                      <motion.div
                        key={label + j}
                        className='flex h-14 items-center justify-center rounded-xl px-8 text-sm font-bold uppercase tracking-widest text-white shadow-xl'
                        style={{ backgroundColor: color }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: i * 0.05 + j * 0.03,
                        }}
                        whileHover={{ y: -6, rotate: -2, scale: 1.05 }}
                      >
                        {label}
                      </motion.div>
                    ) : (
                      <motion.div
                        key={label + j}
                        className='group flex flex-col items-center gap-3'
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: i * 0.05 + j * 0.03,
                        }}
                      >
                        <motion.div
                          className='flex size-24 items-center justify-center rounded-3xl border border-foreground/[0.03] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all duration-300 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]'
                          whileHover={{ y: -10, rotate: 2, scale: 1.1 }}
                        >
                          <Icon
                            size={48}
                            style={{ color }}
                            className='transition-transform duration-300 group-hover:scale-110'
                          />
                        </motion.div>
                        <span className='text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
                          {label}
                        </span>
                      </motion.div>
                    ),
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dark timeline ── */}
      <section className='bg-secondary-foreground text-background'>
        <div className='container py-24 lg:py-32'>
          <motion.h2
            className='mb-16 font-semibold leading-[0.88]'
            style={{ fontSize: 'clamp(3.5em, 8vw, 9em)' }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
          >
            Timeline
          </motion.h2>
          <div className='flex flex-col'>
            {timeline.map(({ year, event, detail }, i) => (
              <motion.div
                key={event}
                className='flex flex-col gap-4 border-t border-background/10 py-12 last:border-b last:border-background/10 lg:flex-row lg:gap-16'
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <span className='w-20 shrink-0 pt-2 text-base tabular-nums text-background/35'>
                  {year}
                </span>
                <div className='flex flex-col gap-3'>
                  <h3
                    className='font-semibold leading-tight text-background'
                    style={{ fontSize: 'clamp(1.8em, 3vw, 3em)' }}
                  >
                    {event}
                  </h3>
                  <p className='max-w-xl text-xl leading-relaxed text-background/55'>
                    {detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Transition>
  );
}
