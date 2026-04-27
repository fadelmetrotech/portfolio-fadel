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
      {/* Desktop Image */}
      <Image
        src='/fadel-hero.png'
        className='hidden object-cover object-center md:block'
        fill={true}
        sizes='100vw'
        alt='Fadel Abderrahmane - AI Engineer & Full-Stack Developer'
        priority
        quality={100}
      />
      {/* Mobile Image */}
      <Image
        src='/fadel-hero-mobile.png'
        className='object-cover object-center md:hidden'
        fill={true}
        sizes='100vw'
        alt='Fadel Abderrahmane - AI Engineer & Full-Stack Developer'
        priority
        quality={100}
      />

      <div className='relative flex h-full flex-col-reverse justify-between gap-4 p-4 md:justify-normal md:p-0'>
        <div className='-mb-4 select-none'>
          <h1 className='text-[max(5em,10vw)] md:text-[max(6em,10vw)]'>
            <ParallaxSlider repeat={4} baseVelocity={2}>
              <span className='pe-12'>
                Fadel Abderrahmane
                <span className='spacer'>—</span>
              </span>
            </ParallaxSlider>
          </h1>
        </div>

        <div className='mt-[42vh] mr-auto md:mb-60 md:ml-auto md:mr-0 md:mt-0'>
          <div className='mx-2 sm:mx-10 md:mx-36'>
            <div className='relative -left-2 top-0 mb-2 md:mb-1'>
              <MoveDownRight size={36} strokeWidth={1.5} className='max-md:rotate-0' />
            </div>

            <h4 className='text-[clamp(1.25em,2.5vw,2.75em)] md:text-[clamp(1.5em,2.5vw,2.75em)]'>
              <span className='block text-background/90'>AI Engineer</span>
              <span className='block text-background/90'>&amp; Full-Stack Developer</span>
            </h4>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
