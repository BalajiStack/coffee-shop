'use client';

import React, { useEffect, useState } from 'react';
import { Coffee } from 'lucide-react';

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseDown = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 150);
    };

    const handleMouseUp = () => {
      setClicked(false);
    };

    // Detect hover over interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) {
    return null;
  }

  return (
    <>
      {/* Dot cursor */}
      <div
        className="cursor-dot"
        style={{
          transform: `translate(${position.x - 4}px, ${position.y - 4}px) scale(${clicked ? 0.8 : 1})`,
          opacity: hidden ? 0 : 1,
          backgroundColor: hovering ? '#d4af37' : '#5dade2',
        }}
      />

      {/* Outline cursor (mug shape) */}
      <div
        className="cursor-outline"
        style={{
          transform: `translate(${position.x - 20}px, ${position.y - 20}px) scale(${
            hovering ? 1.5 : clicked ? 0.9 : 1
          })`,
          opacity: hidden ? 0 : 1,
          borderColor: hovering ? '#d4af37' : '#8b4513',
          background: hovering
            ? 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)'
            : 'transparent',
        }}
      >
        {/* Mug icon inside when hovering */}
        {hovering && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: 'scale(0.6)' }}
          >
            <Coffee className="h-6 w-6 text-accent-gold" />
          </div>
        )}
      </div>
    </>
  );
};

export default Cursor;