'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      
      // Calculate scroll progress percentage (0 - 100)
      if (docHeight > 0) {
        const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        setScrollProgress(progress);
      }

      // Show button once user has scrolled past 300px
      if (scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // SVG circular progress calculation
  // radius = 20, circumference = 2 * PI * 20 ≈ 125.66
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div
      className={`fixed bottom-[72px] right-4 sm:bottom-[90px] sm:right-6 z-40 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <button
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#121215]/90 backdrop-blur-md border border-white/10 hover:border-[#A6A182]/60 text-zinc-300 hover:text-white shadow-[0_8px_24px_rgba(0,0,0,0.6)] hover:shadow-[0_10px_28px_rgba(166,161,130,0.2)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
      >
        {/* Architectural Progress Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          {/* Subtle track circle */}
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-white/[0.08]"
          />
          {/* Active champagne gold progress indicator */}
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#A6A182"
            strokeWidth="1.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>

        {/* Upward Arrow Icon */}
        <ArrowUp className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-zinc-300 group-hover:text-[#A6A182] group-hover:-translate-y-0.5 transition-all duration-300 relative z-10" />

        {/* Desktop Tooltip */}
        <span className="hidden sm:block absolute right-full mr-3 px-2.5 py-1.5 rounded bg-[#18181c] border border-white/10 text-white text-xs font-light tracking-wide whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl">
          Back to Top
        </span>
      </button>
    </div>
  );
}

