'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

import { Navbar, Transition } from '@/layout';

const links = [
  {
    label: 'Email',
    value: 'fadelabderrahmane4@gmail.com',
    href: 'mailto:fadelabderrahmane4@gmail.com',
    Icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'fadelmetrotech',
    href: 'https://github.com/fadelmetrotech',
    Icon: Github,
  },
  {
    label: 'LinkedIn',
    value: 'fadel-abderrahmane',
    href: 'https://www.linkedin.com/in/fadel-abderrahmane/',
    Icon: Linkedin,
  },
];

export default function Contact() {
  return (
    <Transition>
      <Navbar />

      {/* Dark hero */}
      <motion.section
        className='relative flex min-h-[60vh] items-end overflow-hidden bg-secondary-foreground pb-16 text-background'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className='container'>
          <motion.p
            className='mb-4 text-sm uppercase tracking-[0.3em] text-background/40'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.6 }}
          >
            Get in touch
          </motion.p>
          <motion.h1
            className='font-medium leading-[0.88]'
            style={{ fontSize: 'clamp(4em, 11vw, 11em)' }}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 2.1, ease: [0.33, 1, 0.68, 1] }}
          >
            Let&apos;s work
            <br />
            together
          </motion.h1>
        </div>
      </motion.section>

      {/* Contact links */}
      <section className='container py-16'>
        <motion.p
          className='mb-16 max-w-md text-lg leading-relaxed text-muted-foreground'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.6 }}
        >
          Open to freelance projects, collaborations, and full-time roles in AI
          engineering and full-stack development.
        </motion.p>

        <div className='flex flex-col'>
          {links.map(({ label, value, href, Icon }, i) => (
            <motion.div
              key={label}
              className='border-t border-foreground/10 last:border-b'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.7 + i * 0.1 }}
            >
              <Link
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel='noopener noreferrer'
                className='group flex items-center justify-between py-8 transition-opacity duration-300 hover:opacity-50'
              >
                <div className='flex items-center gap-6'>
                  <Icon
                    size={20}
                    strokeWidth={1.25}
                    className='shrink-0 text-muted-foreground'
                  />
                  <div className='flex flex-col gap-1'>
                    <span className='text-xs uppercase tracking-[0.2em] text-muted-foreground'>
                      {label}
                    </span>
                    <span
                      className='font-medium leading-tight'
                      style={{ fontSize: 'clamp(1.2em, 3vw, 2.8em)' }}
                    >
                      {value}
                    </span>
                  </div>
                </div>
                <motion.div
                  whileHover={{ x: 4, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className='shrink-0'
                >
                  <ArrowUpRight size={28} strokeWidth={1.25} />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dark footer strip — same pattern as homepage contact */}
      <footer className='bg-secondary-foreground text-background'>
        <div className='container flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center'>
          <p className='text-base text-background/50'>
            Based in Algeria &middot; Available worldwide
          </p>
          <a href='mailto:fadelabderrahmane4@gmail.com'>
            <motion.div
              className='flex items-center gap-3 rounded-full border border-background/20 px-6 py-3 text-sm text-background transition-colors hover:bg-background/10'
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              Send a message <ArrowUpRight size={16} strokeWidth={1.5} />
            </motion.div>
          </a>
        </div>
      </footer>
    </Transition>
  );
}
