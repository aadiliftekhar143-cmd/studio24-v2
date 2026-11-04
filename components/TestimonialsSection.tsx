'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star, CheckCircle2 } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  initials: string;
  project: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      'Studio24 brought our vision to life with elegant designs and meticulous attention to detail. Shreya Gupta and her team turned our house into a dream home!',
    author: 'Ajit Sharma',
    initials: 'AS',
    project: 'Bespoke 4BHK Turnkey Residence',
    location: 'Gomti Nagar, Lucknow',
  },
  {
    quote:
      'Shreya’s expertise at Studio24 transformed our office into a stunning yet functional space. Highly professional and creative! Our clients are mesmerized every time they visit.',
    author: 'Ragini Yadav',
    initials: 'RY',
    project: 'Corporate Headquarters & Atelier',
    location: 'Gorakhpur / Lucknow Corporate',
  },
  {
    quote:
      "Studio24's innovative ideas and seamless execution made renovating our space completely stress-free and enjoyable. Thank you, Shreya - bahut achha kaam kiya hai aapne!",
    author: 'Sujal Agarwal',
    initials: 'SA',
    project: 'Turnkey Architectural Villa Renovation',
    location: 'Delhi & Gomti Nagar Resident',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  // Sync scroll position with active index
  const checkScrollState = useCallback(() => {
    if (!scrollerRef.current) return;
    const { scrollLeft, clientWidth } = scrollerRef.current;
    if (clientWidth === 0) return;

    const index = Math.min(
      testimonials.length - 1,
      Math.max(0, Math.round(scrollLeft / clientWidth))
    );
    setActiveIndex(index);
  }, []);

  // Only auto-scroll when the section is actually visible in the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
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

  // Navigate to specific slide (pure horizontal container scrolling, NEVER touches window scroll)
  const goToSlide = (index: number) => {
    if (!scrollerRef.current) return;
    const targetIndex = (index + testimonials.length) % testimonials.length;
    const slide = scrollerRef.current.children[targetIndex] as HTMLElement;
    if (slide) {
      scrollerRef.current.scrollTo({
        left: slide.offsetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(targetIndex);
    }
  };

  const handlePrev = () => {
    goToSlide(activeIndex - 1);
  };

  const handleNext = () => {
    goToSlide(activeIndex + 1);
  };

  // Continuous auto-scroll: cycles every 5.5s ONLY when visible, pauses on hover/touch
  // Scrolls strictly the horizontal container via scrollerRef.scrollTo (zero window jumping)
  useEffect(() => {
    if (isPaused || !isInView) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % testimonials.length;
        if (scrollerRef.current) {
          const slide = scrollerRef.current.children[next] as HTMLElement;
          if (slide) {
            scrollerRef.current.scrollTo({
              left: slide.offsetLeft,
              behavior: 'smooth',
            });
          }
        }
        return next;
      });
    }, 5500);

    return () => clearInterval(interval);
  }, [isPaused, isInView]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      className="w-full bg-transparent py-16 sm:py-22 md:py-28 relative border-t border-white/10 select-none overflow-hidden"
    >
      {/* Ambient Atmospheric Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[340px] rounded-full bg-[#A6A182]/[0.025] blur-[140px] pointer-events-none" />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">

        {/* Centered Luxury Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-6 sm:w-8 bg-[#A6A182]/50" />
            <span className="font-label-eyebrow text-label-eyebrow text-[#A6A182] uppercase tracking-[0.25em] font-semibold text-xs sm:text-sm">
              CLIENT TESTIMONIALS
            </span>
            <span className="h-px w-6 sm:w-8 bg-[#A6A182]/50" />
          </div>

          <h2 className="font-sans text-2xl sm:text-4xl lg:text-[42px] text-white font-semibold tracking-tight">
            What Our Patrons Say
          </h2>
        </div>

        {/* ========================================================
            SINGLE CENTERED SLIDE CAROUSEL WITH AUTO-SCROLL
            - Exactly 1 card visible at a time (Mobile & Desktop)
            - Borderless & background-free editorial aesthetics
            - 5 gold stars & verified patron credential
            ======================================================== */}
        <div
          ref={scrollerRef}
          className="w-full flex overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none no-scrollbar [&::-webkit-scrollbar]:hidden"
          style={{
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="w-full min-w-full shrink-0 snap-center flex flex-col items-center justify-center text-center px-4 sm:px-8 md:px-12 border-none bg-transparent p-0"
            >
              <div className="max-w-3xl lg:max-w-4xl mx-auto flex flex-col items-center">

                {/* 5 Champagne Gold Stars + Verified Badge */}
                {/* <div className="flex flex-col items-center gap-2.5 mb-6">
                  <div className="flex items-center gap-1.5 text-[#A6A182]">
                    {[...Array(5)].map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-[#A6A182] text-[#A6A182]"
                      />
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10.5px] sm:text-[11px] font-mono tracking-wider text-[#A6A182] uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A6A182]" />
                    <span>Verified Commission</span>
                  </div>
                </div> */}

                {/* Quotation Icon Watermark */}
                <Quote className="w-9 h-9 sm:w-11 sm:h-11 text-[#A6A182] mb-4 sm:mb-6 stroke-[1.25] opacity-80" />

                {/* Testimonial Quote */}
                <blockquote className="font-sans text-[17px] sm:text-[22px] md:text-[25px] lg:text-[28px] text-zinc-100 font-light leading-[1.62] tracking-tight">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                {/* Author Monogram Crest & Details */}
                <div className="mt-8 sm:mt-10 flex flex-col items-center">
                  {/* Patron Initials Avatar */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/[0.03] border border-[#A6A182]/50 text-[#A6A182] font-semibold text-sm sm:text-base flex items-center justify-center shadow-lg mb-3 tracking-wider font-mono">
                    {item.initials}
                  </div>

                  <h4 className="font-sans text-base sm:text-lg font-semibold text-white tracking-tight">
                    {item.author}
                  </h4>
                  <p className="font-sans text-xs sm:text-[13px] text-zinc-400 font-light mt-0.5">
                    {item.project}
                  </p>
                  <p className="font-mono text-[11px] sm:text-xs text-[#A6A182] uppercase tracking-wider mt-1 font-medium">
                    {item.location}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* ========================================================
            CENTERED CONTROLS: Stepper Arrows, Dots & Autoplay Pause
            ======================================================== */}
        <div className="flex items-center justify-center gap-4 sm:gap-5 mt-10 sm:mt-12">
          <button
            onClick={handlePrev}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md bg-[#242426]/90 text-zinc-200 border border-white/15 hover:bg-[#323236] hover:text-white active:scale-95"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Interactive Pagination Milestone Dots */}
          <div className="flex items-center gap-2 px-1">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === idx
                    ? 'w-7 sm:w-8 bg-[#A6A182]'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md bg-[#242426]/90 text-zinc-200 border border-white/15 hover:bg-[#323236] hover:text-white active:scale-95"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
