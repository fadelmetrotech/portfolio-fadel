'use client';

import { motion } from 'framer-motion';
import { MoveDownRight } from 'lucide-react';
import Image from 'next/image';

import { ParallaxSlider } from '@/components';

import { slideUp } from './variants';

export function Header() {
  return (
    <motion.header
      className='relative h-screen overflow-hidden bg-secondary-foreground text-background'
      variants={slideUp}
      initial='initial'
      animate='enter'
    >
      <Image
        src='/fadel-hero.png'
        className='object-cover object-center'
        fill={true}
        sizes='100vw'
        alt='Fadel Abderrahmane - AI Engineer & Full-Stack Developer'
        priority
        quality={100}
      />

      <div className='relative flex h-full flex-col justify-end gap-2 md:flex-col-reverse md:justify-normal'>
        <div className='-mb-4 select-none'>
          <h1 className='text-[max(6em,10vw)]'>
            <ParallaxSlider repeat={4} baseVelocity={2}>
              <span className='pe-12'>
                Fadel Abderrahmane
                <span className='spacer'>—</span>
              </span>
            </ParallaxSlider>
          </h1>
        </div>

        <div className='mb-16 sm:mb-24 md:mb-60 md:ml-auto'>
          <div className='mx-4 max-md:my-8 sm:mx-10 md:mx-36'>
            <div className='relative -left-6 top-2 mb-2 md:mb-1'>
              <MoveDownRight size={36} strokeWidth={1.5} />
            </div>

            <h4 className='text-[clamp(1.55em,2.5vw,2.75em)]'>
              <span className='block'>AI Engineer</span>
              <span className='block'>&amp; Full-Stack Developer</span>
            </h4>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
