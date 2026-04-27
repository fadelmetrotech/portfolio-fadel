'use client';

import { useRef } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

import { ParallaxReveal } from '@/components';

export default function AboutIntro() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section
      ref={containerRef}
      className='relative bg-[#f0f4f1] py-24 lg:py-48'
    >
      <div className='px-[3vw]'>
        {/* Large Name Header */}
        <div className='mb-24 lg:mb-32'>
          <h1 className='text-[10vw] font-bold leading-[0.9] tracking-tighter lg:text-[6.7vw]'>
            Hey, My name&apos;s <br />
            Fadel!
          </h1>
        </div>

        {/* 16-Column Grid Content */}
        <div className='grid grid-cols-1 items-center lg:grid-cols-[repeat(16,minmax(0,1fr))] lg:gap-[1.25vw]'>
          {/* Left Quote */}
          <div className='lg:col-span-6 lg:col-start-2'>
            <div className='text-4xl italic leading-none text-foreground lg:text-[3vw] lg:leading-[1.0]'>
              “My academic foundation in AI and Automation empowers me to solve
              complex problems creatively and efficiently, guaranteeing the
              successful completion of your project goals”
            </div>
          </div>

          {/* Right Image Container */}
          <div className='relative mt-12 lg:col-span-8 lg:col-start-9 lg:mt-0'>
            <div className='mb-12'>
              <h6 className='text-xl leading-relaxed text-muted-foreground lg:text-[1.5vw]'>
                A passionate software engineer hailing from Algeria.
                Specializing in AI-driven applications and full-stack solutions.
                I am dedicated to bringing high-performance systems to life
                with clean, scalable, and efficient code.
              </h6>
            </div>
            <motion.div
              className='relative aspect-square w-full overflow-hidden rounded-[2.5vw]'
              style={{ y }}
            >
              <Image
                src='/giats/me.png'
                alt='Fadel'
                fill
                className='object-cover'
                unoptimized
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
