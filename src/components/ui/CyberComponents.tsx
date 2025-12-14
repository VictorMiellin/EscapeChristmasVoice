/**
 * Shared Cyber UI Components
 */
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const GlitchText = ({ text, className, speed = 30 }: { text: string; className?: string, speed?: number }) => {
  const [display, setDisplay] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*';

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const triggerGlitch = () => {
      let iterations = 0;
      
      const glitchInterval = setInterval(() => {
        setDisplay(
          text
            .split('')
            .map((char, index) => {
              if (index < iterations) return text[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iterations >= text.length) {
          clearInterval(glitchInterval);
          setDisplay(text);
        }
        iterations += 1 / 3; 
      }, speed);
    };

    interval = setInterval(() => {
      if (Math.random() > 0.8) triggerGlitch();
    }, 4000);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <span className={cn("font-mono", className)}>{display}</span>;
};

export const ScanlineOverlay = () => (
  <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden opacity-10">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] bg-repeat" />
    <motion.div 
      initial={{ top: "-10%" }}
      animate={{ top: "110%" }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="absolute h-[10%] w-full bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent"
    />
  </div>
);
