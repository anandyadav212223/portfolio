'use client';

import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(max-width: 900px)').matches);

    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onEnter = () => ringRef.current?.classList.add('cursor-hovered');
    const onLeave = () => ringRef.current?.classList.remove('cursor-hovered');

    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(tick);

    const interactive = document.querySelectorAll('a, button, [data-cursor-hover]');
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] w-1.5 h-1.5 rounded-full pointer-events-none bg-blue-soft shadow-[0_0_12px_2px_rgba(110,168,255,0.8)]"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9999] w-[34px] h-[34px] rounded-full pointer-events-none border border-purple-soft/55 transition-[width,height,background,border-color] duration-200 [&.cursor-hovered]:w-16 [&.cursor-hovered]:h-16 [&.cursor-hovered]:bg-purple-soft/10 [&.cursor-hovered]:border-purple-soft"
      />
    </>
  );
}
