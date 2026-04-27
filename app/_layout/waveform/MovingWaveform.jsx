'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { gsap } from 'gsap';

const moveRect = (rect, direction, gridWidth, gridHeight) => {
  const moveMap = {
    left: () => {
      rect.x = `${(parseFloat(rect.x) - gridWidth).toFixed(2)}%`;
    },
    right: () => {
      rect.x = `${(parseFloat(rect.x) + gridWidth).toFixed(2)}%`;
    },
    up: () => {
      rect.y = `${(parseFloat(rect.y) - gridHeight).toFixed(2)}%`;
    },
    down: () => {
      rect.y = `${(parseFloat(rect.y) + gridHeight).toFixed(2)}%`;
    },
  };
  moveMap[direction]?.();
};

const arePositionsEqual = (p1, p2) => p1.x === p2.x && p1.y === p2.y;
const isPositionOccupied = (rects, pos) =>
  rects.some(r => arePositionsEqual(r, pos));

const performMoves = (rectangles, gridWidth, gridHeight) => {
  const totalGroups = Math.floor(Math.random() * 8) + 1;
  const allMovements = [];

  for (let i = 0; i < totalGroups; i++) {
    const validMoves = [];
    const togetherMoves = Math.floor(Math.random() * 3) + 1;

    for (let k = 0; k < togetherMoves; k++) {
      const randomRectIndex =
        k === 0 || validMoves.length === 0
          ? Math.floor(Math.random() * rectangles.length)
          : rectangles.findIndex(
              (_, idx) => !validMoves.some(m => m.index === idx),
            );

      if (randomRectIndex === -1) break;

      const rect = { ...rectangles[randomRectIndex] };
      const original = { ...rectangles[randomRectIndex] };
      let moved = false;

      ['left', 'right', 'up', 'down'].forEach(dir => {
        if (moved) return;
        moveRect(rect, dir, gridWidth, gridHeight);
        const { x, y } = { x: parseFloat(rect.x), y: parseFloat(rect.y) };
        if (
          x > -0.5 &&
          x < 90 &&
          y > -0.5 &&
          y < 90 &&
          !isPositionOccupied(rectangles, rect)
        ) {
          moved = true;
          validMoves.push({ index: rect.index, x: rect.x, y: rect.y });
          Object.assign(rectangles[rect.index], rect);
        } else {
          Object.assign(rect, original);
        }
      });
    }

    if (validMoves.length > 0) allMovements.push(validMoves);
  }

  return allMovements;
};

export default function MovingWaveform({ children, isMobile }) {
  const [timeline, setTimeline] = useState(null);
  const rectRefs = useRef([]);
  const svgRef = useRef(null);

  // Exact same hover behaviour as giats — default GSAP timing (0.5 s, power1.out)
  const onMouseEnter = useCallback(() => {
    gsap.to(svgRef.current, { autoAlpha: 0 });
  }, []);

  const onMouseLeave = useCallback(() => {
    gsap.to(svgRef.current, { autoAlpha: 1 });
  }, []);

  // Exact giats initial positions for desktop (7 rects) and mobile (11 rects)
  const initialPositions = useMemo(
    () =>
      !isMobile
        ? [
            { index: 0, x: '0.00%', y: '50.00%' },
            { index: 1, x: '16.67%', y: '0.00%' },
            { index: 2, x: '33.34%', y: '0.00%' },
            { index: 3, x: '50.01%', y: '0.00%' },
            { index: 4, x: '66.68%', y: '50.00%' },
            { index: 5, x: '83.35%', y: '50.00%' },
            { index: 6, x: '33.34%', y: '50.00%' },
          ]
        : [
            { index: 0, x: '0.00%', y: '50.00%' },
            { index: 1, x: '16.67%', y: '0.00%' },
            { index: 2, x: '33.34%', y: '0.00%' },
            { index: 3, x: '50.01%', y: '0.00%' },
            { index: 4, x: '66.68%', y: '50.00%' },
            { index: 5, x: '83.35%', y: '50.00%' },
            { index: 6, x: '33.34%', y: '50.00%' },
          ],
    [isMobile],
  );

  const gridWidth = useMemo(() => 16.67, []);
  const gridHeight = useMemo(() => 50.0, []);

  const animateRectangles = useCallback(
    movements => {
      const tl = gsap.timeline({
        onComplete: () => {
          const next = performMoves(initialPositions, gridWidth, gridHeight);
          setTimeline(animateRectangles(next));
        },
      });

      movements.forEach((group, gi) => {
        group.forEach(({ index, x, y }, ri) => {
          const pos = gi === 0 && ri === 0 ? 0 : ri === 0 ? '>' : '<';
          tl.to(
            rectRefs.current[index],
            {
              ease: 'power2.inOut',
              duration: 1,
              attr: { x, y },
              delay: gi === 0 && ri === 0 ? 2 : 0,
            },
            pos,
          );
        });
      });

      return tl;
    },
    [gridWidth, gridHeight, initialPositions],
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (timeline) timeline.kill();
      const tl = animateRectangles(
        performMoves(initialPositions, gridWidth, gridHeight),
      );
      setTimeline(tl);
    });
    return () => ctx.revert();
  }, [animateRectangles, initialPositions, gridWidth, gridHeight]);

  const renderRects = useMemo(
    () =>
      initialPositions.map(({ index, x, y }) => (
        <rect
          key={index}
          ref={el => (rectRefs.current[index] = el)}
          x={x}
          y={y}
          width={`${gridWidth}%`}
          height={`${gridHeight}%`}
        />
      )),
    [initialPositions, gridWidth, gridHeight],
  );

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* 3-D waveform sits below */}
      <div
        style={{ position: 'absolute', inset: 0, backgroundColor: '#28282b' }}
      >
        {children}
      </div>

      {/* SVG overlay — identical to giats svgWrapper + mask structure.
          Hover fades it out (autoAlpha 0) to reveal the full waveform behind. */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100.1%',
          height: '100%',
          display: isMobile ? 'none' : 'block',
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <svg
          ref={svgRef}
          width='100%'
          height='100%'
          viewBox='0 0 100 100'
          preserveAspectRatio='none'
          style={{ display: 'block' }}
        >
          {/* mask1 = white → reveals; renderRects (default black) = cut-outs */}
          <mask id='waveform-mask' x='0' y='0'>
            <rect x='0' y='0' width='100%' height='100.3%' fill='white' />
            {renderRects}
          </mask>
          {/* Page-colour overlay, punched through by the animated rects */}
          <rect
            x='0'
            y='0'
            width='100%'
            height='100.3%'
            fill='#f0f4f1'
            mask='url(#waveform-mask)'
          />
        </svg>
      </div>
    </div>
  );
}
