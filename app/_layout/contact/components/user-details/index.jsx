'use client';

import { motion } from 'framer-motion';
import { ArrowDownLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { MagneticButton } from '@/components';

import { Container, ImageWrapper, MainTitle, Row } from './index.styled';

/**
 * @param {Object} props
 * @param {import('framer-motion').MotionValue<number>} props.transformX
 */
export function UserDetails({ transformX }) {
  return (
    <Container>
      <Row>
        <div className='flex items-center gap-3 sm:gap-8'>
          <ImageWrapper>
            <Image
              src='/fadel-hero.png'
              className='rounded-full object-cover'
              fill={true}
              sizes='120px'
              alt='Fadel Abderrahmane Profile Picture'
            />
          </ImageWrapper>
          <MainTitle>Let&apos;s work</MainTitle>
        </div>
        <div className='flex items-center justify-between'>
          <MainTitle>together</MainTitle>
          <div>
            <ArrowDownLeft size={28} strokeWidth={1.25} />
          </div>
        </div>
      </Row>

      <Row>
        <div className='relative w-full'>
          <div className='h-px bg-muted-foreground' />
          <div className='absolute right-0 top-0 z-20 -translate-x-1/2 -translate-y-1/2'>
            <motion.div style={{ x: transformX }}>
              <Link href='/contact' passHref>
                <MagneticButton variant='primary' size='lg'>
                  Get in touch
                </MagneticButton>
              </Link>
            </motion.div>
          </div>
        </div>
      </Row>

      <Row>
        <div className='flex w-full flex-col gap-12 lg:flex-row lg:justify-between'>
          <div className='flex flex-col gap-4'>
            <h6 className='text-sm uppercase text-muted-foreground'>Work With Me:</h6>
            <a href='mailto:contact@fadel.dev'>
              <h4 className='text-3xl font-medium lg:text-[2.3vw]'>contact@fadel.dev</h4>
            </a>
          </div>
          <div className='flex flex-col gap-4'>
            <h6 className='text-sm uppercase text-muted-foreground'>Sitemap</h6>
            <ul className='flex flex-col gap-2'>
              <li>
                <Link href='/'>Home</Link>
              </li>
              <li>
                <Link href='/about'>About</Link>
              </li>
              <li>
                <Link href='/contact'>Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </Row>
    </Container>
  );
}
