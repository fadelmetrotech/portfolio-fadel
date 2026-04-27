'use client';

import { useEffect, useRef, useState } from 'react';

import { gsap } from 'gsap';
import dynamic from 'next/dynamic';

import { InfiniteText } from '@/components';

import MovingWaveform from './MovingWaveform';

const WaveformCanvas = dynamic(
  () => import('./ThreeCanvas').then(m => ({ default: m.WaveformCanvas })),
  { ssr: false },
);

export function WaveformSection() {
  const [isMobile, setIsMobile] = useState(false);
  const infiniteRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 812px)');
    setIsMobile(mq.matches);
    const handler = e => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!infiniteRef.current) return;
    const handleScroll = () => {
      gsap.to(infiniteRef.current, {
        opacity: window.scrollY / window.innerHeight > 0.03 ? 0 : 1,
        duration: 0.6,
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Desktop uses the exact giats framing technique ── */
  if (!isMobile) {
    return (
      <section
        style={{
          position: 'relative',
          height: '100svh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#f0f4f1',
          color: '#28282b',
          padding: 'calc(1.389vw + 3.1vw) 3.333vw calc(1.389vw * 2)',
          boxShadow: `
            inset 0 calc(1.389vw + 3.2vw) 0 0 #f0f4f1,
            inset calc(3.333vw * -1.05) 0 0 0 #f0f4f1,
            inset 0 calc(1.389vw * -1.0065 * 2) 0 0 #f0f4f1,
            inset calc(3.333vw * 1.05) 0 0 0 #f0f4f1
          `,
        }}
      >
        {/* Title row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(16, minmax(0, 1fr))',
            gap: '1.389vw',
            padding: '1.389vw 0',
            flex: '0 1 auto',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              gridColumn: '1 / 9',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <h2
              style={{
                fontSize: '4.7vw',
                lineHeight: '120%',
                fontWeight: 550,
                margin: 0,
              }}
            >
              Building the AI
            </h2>
            <h2
              style={{
                fontSize: '4.7vw',
                lineHeight: '120%',
                fontWeight: 750,
                margin: 0,
              }}
            >
              Voice of Algeria.
            </h2>
          </div>
          <p
            style={{
              gridColumn: '11 / 17',
              fontSize: '1.5vw',
              lineHeight: '140%',
              fontWeight: 550,
              margin: 0,
            }}
          >
            Specializing in Large Language Models, custom Text-to-Speech
            synthesis, intelligent automation, and high-performance full-stack
            web applications for the Algerian market.
          </p>
        </div>

        {/* Waveform card */}
        <div
          style={{
            position: 'relative',
            flex: '1 1 auto',
            height: '1px',
            width: '100%',
            borderRadius: '1.389vw',
            boxShadow: '0 0 0 1vw #f0f4f1',
            overflow: 'hidden',
          }}
        >
          <MovingWaveform isMobile={false}>
            <WaveformCanvas isMobile={false} />
          </MovingWaveform>
        </div>

        {/* Scroll Down strip */}
        <div
          ref={infiniteRef}
          style={{
            position: 'absolute',
            bottom: 0,
            left: '3.333vw',
            width: 'calc(100% - 6.666vw)',
            height: 'calc(1.389vw * 2)',
            backgroundColor: '#f0f4f1',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <InfiniteText text='Scroll Down' speed={30} />
        </div>
      </section>
    );
  }

  /* ── Mobile: full-screen layout with proportional waveform card ── */
  return (
    <section
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f0f4f1',
        color: '#28282b',
        padding: '20vw 6vw 16vw',
      }}
    >
      {/* Title */}
      <div style={{ paddingBottom: '5vw' }}>
        <h2
          style={{
            fontSize: '8.5vw',
            lineHeight: '120%',
            fontWeight: 550,
            margin: 0,
          }}
        >
          Building the AI
        </h2>
        <h2
          style={{
            fontSize: '8.5vw',
            lineHeight: '120%',
            fontWeight: 750,
            margin: 0,
          }}
        >
          Voice of Algeria.
        </h2>
      </div>

      {/* Waveform card — explicit height so height:100% propagates to Three.js canvas */}
      <div
        style={{
          position: 'relative',
          height: '55vw',
          borderRadius: '4vw',
          overflow: 'hidden',
        }}
      >
        <MovingWaveform isMobile={true}>
          <WaveformCanvas isMobile={true} />
        </MovingWaveform>
      </div>

      {/* Description */}
      <div style={{ paddingTop: '5vw' }}>
        <p
          style={{
            fontSize: '3.8vw',
            lineHeight: '150%',
            fontWeight: 450,
            margin: 0,
          }}
        >
          Specializing in Large Language Models, custom Text-to-Speech
          synthesis, intelligent automation, and high-performance full-stack web
          applications for the Algerian market.
        </p>
      </div>

      {/* Scroll Down strip */}
      <div
        ref={infiniteRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: '6vw',
          width: 'calc(100% - 12vw)',
          height: '10vw',
          backgroundColor: '#f0f4f1',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <InfiniteText text='Scroll Down' speed={30} />
      </div>
    </section>
  );
}
