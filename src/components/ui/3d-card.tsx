// Aceternity UI 3D Card container. Only the preview tilts, with reduced-motion support.
'use client';

import { cn } from '@/lib/utils';

import React, { useRef } from 'react';

export const CardContainer = ({
  children,
  className,
  containerClassName,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    if (
      !matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
        .matches
    )
      return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 42;
    const y = (e.clientY - top - height / 2) / 42;
    containerRef.current.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;

    containerRef.current.style.transform = `rotateY(0deg) rotateX(0deg)`;
  };
  return (
    <div
      className={cn('py-20 flex items-center justify-center', containerClassName)}
      style={{
        perspective: '1000px',
      }}
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          'flex items-center justify-center relative transition-all duration-200 ease-linear',
          className
        )}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </div>
    </div>
  );
};
