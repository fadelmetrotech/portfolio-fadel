'use client';

import { useRef } from 'react';

import { motion } from 'framer-motion';
import Link from 'next/link';

import { LocalTime } from '@/components';
import { socialMedias } from '@/data';

export function Contact() {
  const containerRef = useRef(null);

  return (
    <footer
      ref={containerRef}
      className='relative bg-foreground px-8 py-24 text-background lg:px-24 lg:py-32'
    >
      <div className='grid grid-cols-1 gap-16 lg:grid-cols-3'>
        {/* Sitemap */}
        <div>
          <h6 className='mb-8 text-sm font-bold uppercase text-muted-foreground'>
            Sitemap
          </h6>
          <ul className='flex flex-col gap-4 text-2xl font-medium lg:text-3xl'>
            <li>
              <Link href='/' className='transition-opacity hover:opacity-70'>
                Home
              </Link>
            </li>
            <li>
              <Link
                href='/about'
                className='transition-opacity hover:opacity-70'
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href='/contact'
                className='transition-opacity hover:opacity-70'
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h6 className='mb-8 text-sm font-bold uppercase text-muted-foreground'>
            Follow me
          </h6>
          <ul className='flex flex-col gap-4 text-2xl font-medium lg:text-3xl'>
            {socialMedias.map(social => (
              <li key={social.title}>
                <a
                  href={social.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='transition-opacity hover:opacity-70'
                >
                  {social.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Work With Me */}
        <div>
          <h6 className='mb-8 text-sm font-bold uppercase text-muted-foreground'>
            Work With Me:
          </h6>
          <a href='mailto:fadelabderrahmane4@gmail.com'>
            <h4 className='break-all text-xl font-medium transition-opacity hover:opacity-70 sm:text-2xl lg:text-4xl'>
              fadelabderrahmane4@gmail.com
            </h4>
          </a>
        </div>
      </div>

      {/* Middle Container */}
      <div className='mt-24 grid grid-cols-1 gap-8 border-t border-muted-foreground/30 pt-12 lg:grid-cols-3'>
        <div>
          <h6 className='text-xs uppercase text-muted-foreground'>Location</h6>
          <p className='mt-2 text-lg'>Based in Algeria</p>
        </div>
        <div>
          <h6 className='text-xs uppercase text-muted-foreground'>
            Availability
          </h6>
          <p className='mt-2 text-lg'>Currently available for projects</p>
        </div>
        <div>
          <h6 className='text-xs uppercase text-muted-foreground'>
            Local Time
          </h6>
          <p className='mt-2 text-lg'>
            <LocalTime />
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className='mt-16 flex flex-col items-center justify-between gap-4 border-t border-muted-foreground/30 pt-8 lg:flex-row'>
        <p className='text-muted-foreground'>
          © 2026 · Fadel. All Rights Reserved
        </p>
        <h2 className='text-[15vw] font-bold uppercase leading-none tracking-tighter opacity-10 lg:text-[10vw]'>
          FADEL
        </h2>
      </div>
    </footer>
  );
}
