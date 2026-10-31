import React, { useState, useEffect } from 'react';

interface InteractiveGridProps {
  gridSize?: number;
  spotlightRadius?: number;
  className?: string;
  isFixed?: boolean;
}

/**
 * InteractiveGrid: Renders light, delicate grid lines across the entire website
 * with a high-performance cursor-following hover effect.
 *
 * Designed to strictly meet user requirements:
 * 1. Works across the ENTIRE website seamlessly.
 * 2. Light, thin (1px) lines — not bold or heavy.
 * 3. Non-blocking (pointer-events-none) so all links, buttons, and text remain fully interactive.
 */
export function InteractiveGrid({
  gridSize = 48,
  spotlightRadius = 360,
  className = "",
  isFixed = true,
}: InteractiveGridProps) {
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: -1000, y: -1000 });
  const [isHovered, setIsHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Listen globally on window for pointer movement across the entire website
    const handlePointerMove = (e: PointerEvent) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
      setIsHovered(true);
    };

    const handlePointerLeave = () => {
      setIsHovered(false);
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.body.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial position in hero center so there's an immediate soft preview if user hasn't moved yet
    if (typeof window !== 'undefined') {
      setMousePos({
        x: window.innerWidth / 2,
        y: Math.min(window.innerHeight / 2, 400),
      });
      setIsHovered(true);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.body.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const patternId = React.useId().replace(/:/g, '_');
  const baseGridId = `base_grid_${patternId}`;
  const activeGridId = `active_grid_${patternId}`;
  const dotsId = `dots_${patternId}`;
  const spotlightMaskId = `spotlight_mask_${patternId}`;
  const spotlightGradId = `spotlight_grad_${patternId}`;

  // Keep grid lines anchored to page content during scrolling
  const offsetY = -(scrollY % gridSize);

  return (
    <div
      aria-hidden="true"
      className={`${
        isFixed ? 'fixed' : 'absolute'
      } inset-0 pointer-events-none select-none overflow-hidden z-20 ${className}`}
    >
      {/* Ambient soft glow following cursor */}
      <div
        className="absolute w-[460px] h-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none transition-opacity duration-300"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          opacity: isHovered ? 1 : 0,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.07) 0%, rgba(99, 102, 241, 0.03) 50%, transparent 75%)',
        }}
      />

      {/* SVG Grid Layer: Base subtle grid + Interactive cursor hover spotlight */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          {/* Base ambient grid: very faint, light slate */}
          <pattern
            id={baseGridId}
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(0, ${offsetY})`}
          >
            <path
              d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
          </pattern>

          {/* Active spotlight pattern: light blue/indigo lines (not bold, crisp 1px) */}
          <pattern
            id={activeGridId}
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(0, ${offsetY})`}
          >
            <path
              d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
              fill="none"
              stroke="rgba(59, 130, 246, 0.6)"
              strokeWidth="1"
            />
          </pattern>

          {/* Coordinate intersection dots */}
          <pattern
            id={dotsId}
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(0, ${offsetY})`}
          >
            <circle cx="0" cy="0" r="1.5" fill="rgba(59, 130, 246, 0.75)" />
          </pattern>

          {/* 100% Cross-Browser SVG Radial Mask for the cursor spotlight */}
          <radialGradient
            id={spotlightGradId}
            cx={mousePos.x}
            cy={mousePos.y}
            r={spotlightRadius}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          <mask id={spotlightMaskId}>
            <rect width="100%" height="100%" fill={`url(#${spotlightGradId})`} />
          </mask>
        </defs>

        {/* 1. Base ambient grid across the whole site */}
        <rect
          width="100%"
          height="100%"
          fill={`url(#${baseGridId})`}
          className="opacity-40"
        />

        {/* 2. Active illuminated hover lines around cursor */}
        <g
          mask={`url(#${spotlightMaskId})`}
          className="transition-opacity duration-200"
          style={{ opacity: isHovered ? 1 : 0 }}
        >
          <rect width="100%" height="100%" fill={`url(#${activeGridId})`} />
          <rect width="100%" height="100%" fill={`url(#${dotsId})`} />
        </g>
      </svg>
    </div>
  );
}
