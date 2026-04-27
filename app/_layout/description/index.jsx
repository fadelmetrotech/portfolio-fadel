'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Balancer from 'react-wrap-balancer';

import { MagneticButton, ParallaxFade, ParallaxReveal } from '@/components';

import { Title, Wrapper } from './index.styled';

const phrase =
  'Building the AI Voice of Algeria. From training TTS models on 214 hours of Darija to shipping full-stack platforms that automate real business workflows.';

export function Description() {
  return (
    <article className='container relative'>
      <Wrapper>
        <div className='basis-full lg:basis-9/12'>
          <Title>
            <ParallaxReveal paragraph={phrase} />
          </Title>
        </div>

        <div className='basis-full lg:basis-4/12'>
          <ParallaxFade>
            <Balancer
              as='p'
              className='mt-2 text-base leading-relaxed text-muted-foreground sm:text-xl lg:text-2xl'
            >
              57 repositories. 6+ Hirevo iterations. 4 hackathon wins. My stack
              spans PyTorch, Next.js, TypeScript, and Python — from model
              training to production deployment.
            </Balancer>
          </ParallaxFade>
        </div>
      </Wrapper>
    </article>
  );
}
