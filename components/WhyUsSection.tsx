'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  Infinity as InfinityIcon,
  Clock,
  Hammer,
  Sliders,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface Pillar {
  number: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  image: string;
  alt: string;
}

const pillars: Pillar[] = [
  {
    number: '01',
    icon: InfinityIcon,
    title: 'End-to-End Service',
    desc: 'Our atelier shoulders the complete lifecycle from architectural layouts and civil alterations to curtains and styling cushions. You enjoy a single point of accountability.',
    image: '/standards-01-service.jpg',
    alt: '01 End-to-End Service - Luxury penthouse bespoke interior living room',
  },
  {
    number: '02',
    icon: Clock,
    title: 'On-Time Delivery Guarantee',
    desc: 'We value client schedules. Standard residential packages (2BHK/3BHK) maintain strict 45-to-90 day milestone schedules backed by dedicated site project managers.',
    image: '/standards-02-delivery.jpg',
    alt: '02 On-Time Delivery Guarantee - Precision architectural site execution workspace',
  },
  {
    number: '03',
    icon: Hammer,
    title: 'Expert Craftsmanship',
    desc: 'With seasoned master joiners, certified civil masons, and factory-pressed edge-banding machinery, we guarantee flawless hairline joins and longevity.',
    image: '/standards-03-craftsmanship.jpg',
    alt: '03 Expert Craftsmanship - Master woodwork joinery and bespoke fluted paneling',
  },
  {
    number: '04',
    icon: Sliders,
    title: 'Tailored Solutions',
    desc: 'No cookie-cutter templates. We prioritize your family habits, spiritual shrines, and lifestyle routines to build spaces that are undeniably unique to you.',
    image: '/standards-04-tailored.jpg',
    alt: '04 Tailored Solutions - Custom residential interior architecture and bespoke styling',
  },
  {
    number: '05',
    icon: Box,
    title: 'Space Planning & 3D Previews',
    desc: 'Inspect photorealistic 3D renders and detailed technical elevations before single brick moves. Complete material swatches approved before procurement.',
    image: '/standards-05-space-planning.jpg',
    alt: '05 Space Planning & 3D Previews - Scaled architectural layout and spatial visualisations',
  },
  {
    number: '06',
    icon: CheckCircle2,
    title: 'Attention To Detail',
    desc: 'From shadowline architectural reveals to quiet acoustic damper hinges and premium hardware finishes, our millimeter focus ensures zero compromise.',
    image: '/standards-06-detail.jpg',
    alt: '06 Attention To Detail - Shadowline reveals, fine brass hardware, and architectural finishes',
  },
];

export default function WhyUsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Mouse drag-to-scroll state
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);

  // Check scroll position for enabling/disabling arrow buttons
  const checkScrollState = useCallback(() => {
    if (!scrollerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollerRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    checkScrollState();
    scroller.addEventListener('scroll', checkScrollState, { passive: true });
    window.addEventListener('resize', checkScrollState, { passive: true });

    return () => {
      scroller.removeEventListener('scroll', checkScrollState);
      window.removeEventListener('resize', checkScrollState);
    };
  }, [checkScrollState]);

  // Scroll previous card
  const scrollPrev = () => {
    if (!scrollerRef.current) return;
    const card = scrollerRef.current.firstElementChild as HTMLElement;
    const scrollAmount = card ? card.clientWidth + 24 : 480;
    scrollerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  };

  // Scroll next card
  const scrollNext = () => {
    if (!scrollerRef.current) return;
    const card = scrollerRef.current.firstElementChild as HTMLElement;
    const scrollAmount = card ? card.clientWidth + 24 : 480;
    scrollerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  // Mouse drag handlers for desktop smooth dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollerRef.current) return;
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.pageX - scrollerRef.current.offsetLeft;
    scrollLeftRef.current = scrollerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !scrollerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollerRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    if (Math.abs(walk) > 5) {
      hasMovedRef.current = true;
    }
    scrollerRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="why-studio24"
      className="w-full bg-black py-16 sm:py-24 md:py-28 lg:py-32 relative border-t border-white/10 select-none overflow-hidden"
    >
      {/* ========================================================
          SECTION HEADER: Eyebrow, Main Heading, Subtitle
          ======================================================== */}
      <div className="w-full px-6 md:px-8 mx-auto mb-10 sm:mb-14">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-label-eyebrow text-label-eyebrow text-[#A6A182] uppercase tracking-[0.25em] font-semibold text-xs sm:text-sm">
              UNCOMPROMISING STANDARDS
            </span>
            <span className="h-px w-8 bg-[#A6A182]/50" />
          </div>

          <h2 className="font-sans text-2xl sm:text-4xl lg:text-[42px] xl:text-[46px] leading-[1.22] sm:leading-[1.24] text-white tracking-tight font-semibold mb-3 sm:mb-4">
            Why We Are the Best Interior Designers in Lucknow and Across Uttar Pradesh
          </h2>

          <p className="text-[15px] sm:text-[17px] text-[#c5c5cb] font-light leading-relaxed">
            Rooted in craft discipline, transparent costs, and uncompromising site supervision.
          </p>
        </div>
      </div>

      {/* ========================================================
          APPLE HORIZONTAL SCROLLING CARDS CAROUSEL
          - Aspect-square / squircle cards with rounded-[32px]
          - Clean, pristine visual imagery without badges
          - Apple typography: Bold title + muted description
          - Balanced, comfortable gap for laptops and big screens
          ======================================================== */}
      <div
        ref={scrollerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className="w-full flex gap-5 sm:gap-6 lg:gap-7 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none no-scrollbar [&::-webkit-scrollbar]:hidden px-6 md:px-8 scroll-pl-6 md:scroll-pl-8 cursor-grab active:cursor-grabbing pb-2"
        style={{
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {pillars.map((item, idx) => (
          <div
            key={idx}
            className="w-[310px] xs:w-[350px] sm:w-[410px] md:w-[450px] lg:w-[480px] xl:w-[500px] shrink-0 snap-start flex flex-col group select-none"
          >
            {/* Visual Box Container: Exact Apple Rounded Squircle (Aspect Square) */}
            <div className="relative w-full aspect-square rounded-[30px] sm:rounded-[36px] overflow-hidden bg-[#161617] border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 350px, (max-width: 1024px) 450px, 500px"
                priority={idx < 2}
                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out pointer-events-none"
              />

              {/* Ultra-subtle grounding gradient at very bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            </div>

            {/* Apple Typography Below Card: Bold Title + Clean Muted Description */}
            <div className="mt-4 sm:mt-5 pr-2">
              <p className="text-[13px] sm:text-[14px] md:text-[14.5px] leading-[1.55] text-[#86868b] font-normal">
                <strong className="text-[#f5f5f7] font-semibold mr-1.5">
                  {item.title}.
                </strong>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ========================================================
          BOTTOM RIGHT CONTROLS: Apple Circular Chevron Buttons
          ======================================================== */}
      <div className="w-full px-6 md:px-8 mx-auto mt-8 sm:mt-12 flex items-center justify-end">
        <div className="flex items-center gap-2.5">
          <button
            onClick={scrollPrev}
            disabled={!canScrollLeft}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md ${
              !canScrollLeft
                ? 'bg-[#1c1c1e]/40 text-zinc-600 border border-white/5 opacity-30 cursor-not-allowed'
                : 'bg-[#242426] text-zinc-200 border border-white/15 hover:bg-[#323236] hover:text-white active:scale-95'
            }`}
            aria-label="Previous standard"
          >
            <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>

          <button
            onClick={scrollNext}
            disabled={!canScrollRight}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md ${
              !canScrollRight
                ? 'bg-[#1c1c1e]/40 text-zinc-600 border border-white/5 opacity-30 cursor-not-allowed'
                : 'bg-[#242426] text-zinc-200 border border-white/15 hover:bg-[#323236] hover:text-white active:scale-95'
            }`}
            aria-label="Next standard"
          >
            <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
