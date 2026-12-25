import React from 'react';
import { motion } from 'motion/react';

export function Logo({ 
  className = "h-10 sm:h-12 md:h-[52px] w-auto", 
  containerClassName = "flex items-center",
  textClassName = "" 
}: { 
  className?: string; 
  containerClassName?: string;
  textClassName?: string; 
} = {}) {
  return (
    <div className={`inline-flex items-center group cursor-pointer ${containerClassName}`}>
      {/* Temporary Christmas logo — swap back to Orbits_Gradient_Tech_Logo_ef511853.png after the holidays */}
      <img
        src="/assets/aistudio/Orbits_Christmas_Logo.png"
        alt="Orbits"
        className={`${className} object-contain select-none transition-transform duration-200 group-hover:scale-105`} 
      />
    </div>
  );
}

export type ButtonVariant = 'primary' | 'secondary' | 'white';

// The live Orbits app. All primary CTAs across the site send users here.
export const APP_URL = 'https://app.myorbits.in';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Fires a GA4 event for a CTA click, tagged with where on the page it lives.
export function trackCtaClick(eventName: string, params: Record<string, string> = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      destination_url: APP_URL,
      ...params,
    });
  }
}

type ButtonAsButton = React.ComponentPropsWithoutRef<'button'> & {
  href?: undefined;
};

type ButtonAsAnchor = React.ComponentPropsWithoutRef<'a'> & {
  href: string;
};

export type ButtonProps = (ButtonAsButton | ButtonAsAnchor) & {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

export function Button({ variant = 'primary', children, className = '', href, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer";

  const variants = {
    primary: "bg-[#6366F1] hover:bg-[#4F46E5] text-white shadow-[0_4px_16px_rgba(99,102,241,0.3)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.4)] active:scale-[0.98]",
    secondary: "bg-white border-2 border-[#6366F1] text-[#6366F1] hover:bg-indigo-50/70 shadow-xs active:scale-[0.98]",
    white: "bg-[#6366F1] hover:bg-[#4f46e5] text-white shadow-[0_4px_16px_rgba(99,102,241,0.25)] active:scale-[0.98]"
  };

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${variants[variant]} ${className}`}
        {...(props as React.ComponentPropsWithoutRef<'a'>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...(props as React.ComponentPropsWithoutRef<'button'>)}>
      {children}
    </button>
  );
}

/**
 * Animated Section Header: Enters first on scroll
 */
export function ScrollHeader({ 
  children, 
  className = "max-w-4xl mx-auto text-center mb-16 md:mb-20" 
}: { 
  children: React.ReactNode; 
  className?: string; 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated Section Offering: Enters second with a clean stagger delay
 */
export function ScrollOffering({ 
  children, 
  className = "",
  delay = 0.28
}: { 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

