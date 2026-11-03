'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { ChevronUp, ChevronDown, Plus } from 'lucide-react';

interface ProcessStep {
  number: string;
  pillLabel: string;
  boldTitle: string;
  desc: string;
  image: string;
  alt: string;
  phase: string;
}

const steps: ProcessStep[] = [
  {
    number: '01',
    pillLabel: '01 Consultation',
    boldTitle: '01 — Consultation.',
    desc: 'We explore your functional spatial requirements, family lifestyle aspirations, and boundary conditions during an in-depth Gomti Nagar atelier or on-site walkthrough.',
    image: '/process-01-consultation.jpg',
    alt: '01 Consultation - In-depth spatial and lifestyle walkthrough atelier',
    phase: 'Discovery & Spatial Brief',
  },
  {
    number: '02',
    pillLabel: '02 Space Planning',
    boldTitle: '02 — Space Planning.',
    desc: 'Translating ideas into scaled 2D spatial layouts and immersive 3D photorealistic visualisations. Moodboards, veneer selections, and lighting schematics finalize.',
    image: '/process-02-space-planning.jpg',
    alt: '02 Space Planning - 2D spatial layouts and 3D photorealistic visualizations',
    phase: 'Architectural Schematics',
  },
  {
    number: '03',
    pillLabel: '03 Execution',
    boldTitle: '03 — Execution.',
    desc: 'Managing civil alterations, electrical rewiring, false ceilings, and factory modular fabrication under stringent weekly quality audit checklists by Shreya Gupta.',
    image: '/process-03-execution.jpg',
    alt: '03 Execution - Architectural alterations, modular fabrication, and false ceiling joinery',
    phase: 'Craftsmanship & Civil Engineering',
  },
  {
    number: '04',
    pillLabel: '04 Handover',
    boldTitle: '04 — Handover.',
    desc: 'Pristine deep cleaning, staging of bespoke soft furnishings, lighting calibration, and presenting the turnkey sanctuary keys ready for immediate luxury living.',
    image: '/process-04-handover.jpg',
    alt: '04 Handover - Turnkey luxury interior sanctuary ready for living',
    phase: 'Turnkey Delivery',
  },
];

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const activeStepRef = useRef(0);
  const isNavigatingRef = useRef(false);
  const navLockTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Keep activeStepRef in sync for hysteresis calculations
  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

  // Robust, jitter-free scroll handler with hysteresis deadband
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      ticking = false;
      if (isNavigatingRef.current) return;
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollableDistance = rect.height - window.innerHeight;
      if (totalScrollableDistance <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.min(1, Math.max(0, currentScroll / totalScrollableDistance));

      const current = activeStepRef.current;
      let nextStep = current;

      // Hysteresis thresholds to prevent any fluttering/glitching at step boundaries
      // Step 0: [0, 0.28]
      // Step 1: [0.22, 0.53]
      // Step 2: [0.47, 0.78]
      // Step 3: [0.72, 1.00]
      if (current === 0) {
        if (progress > 0.28) nextStep = 1;
      } else if (current === 1) {
        if (progress < 0.22) nextStep = 0;
        else if (progress > 0.53) nextStep = 2;
      } else if (current === 2) {
        if (progress < 0.47) nextStep = 1;
        else if (progress > 0.78) nextStep = 3;
      } else if (current === 3) {
        if (progress < 0.72) nextStep = 2;
      }

      if (nextStep !== current) {
        setActiveStep(nextStep);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (navLockTimerRef.current) clearTimeout(navLockTimerRef.current);
    };
  }, []);

  // Jump to specific step with smooth scrolling & navigation lock to prevent any glitch
  const goToStep = useCallback((index: number) => {
    const targetIndex = Math.max(0, Math.min(steps.length - 1, index));
    setActiveStep(targetIndex);

    // Lock scroll-driven state updates while animating to target
    isNavigatingRef.current = true;
    if (navLockTimerRef.current) clearTimeout(navLockTimerRef.current);

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const containerTop = rect.top + scrollTop;
      const totalScrollableDistance = rect.height - window.innerHeight;

      // Position the scroll target neatly in the center of the step's range
      const stepCenters = [0.12, 0.38, 0.63, 0.88];
      const targetProgress = stepCenters[targetIndex];
      const targetScrollY = containerTop + targetProgress * totalScrollableDistance;

      window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth',
      });
    }

    navLockTimerRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 850);
  }, []);

  const handlePrev = useCallback(() => {
    if (activeStep > 0) goToStep(activeStep - 1);
  }, [activeStep, goToStep]);

  const handleNext = useCallback(() => {
    if (activeStep < steps.length - 1) goToStep(activeStep + 1);
  }, [activeStep, goToStep]);

  return (
    <section
      id="our-process-section"
      ref={containerRef}
      className="relative w-full bg-black text-white border-t border-white/10 select-none overflow-visible"
      style={{ height: '360vh' }}
    >
      {/* ========================================================
          STICKY APPLE PRO DISPLAY XDR VIEWPORT
          The image covers the ENTIRE section background edge-to-edge!
          ======================================================== */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-6 sm:py-8 lg:py-10 px-4 sm:px-6 md:px-8 lg:px-10 z-20">

        {/* FULL-SECTION BACKGROUND IMAGERY (Edge-to-Edge Architectural Showcase) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          {steps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={idx}
                className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover object-center scale-[1.01] transition-transform duration-1000 ease-out"
                />

                {/* Apple-style gradient vignette: dark on left for text legibility, clear & vivid on right */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/70 pointer-events-none" />
              </div>
            );
          })}
        </div>

        {/* ========================================================
            TOP BAR: Protocol Eyebrow, Main Heading & Description
            ======================================================== */}
        <div className="w-full max-w-7xl flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 shrink-0 relative z-20">
          <div className="max-w-2xl flex flex-col gap-1.5 sm:gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-label-eyebrow text-label-eyebrow text-[#A6A182] uppercase tracking-[0.25em] font-semibold text-[11px] sm:text-xs">
                PROTOCOL
              </span>
              <span className="h-px w-6 sm:w-8 bg-[#A6A182]/50" />
            </div>

            <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-[42px] leading-tight text-white tracking-tight font-semibold">
              Our Turnkey Process
            </h2>

            <p className="text-[13px] sm:text-[14.5px] md:text-[15.5px] text-[#c5c5cb] font-light leading-relaxed max-w-2xl line-clamp-2 md:line-clamp-none">
              Meticulous planning blended with high-precision engineering ensures high-end architectural outcomes without friction.
            </p>
          </div>
        </div>

        {/* ========================================================
            MIDDLE CONTENT: Floating Apple Controls & Expanding Cards
            - Shifted left to anchor cleanly on the left side
            - Generous X-padding on inactive pills
            ======================================================== */}
        <div className="w-full flex-1 flex items-center my-auto min-h-0 relative z-20 py-4 sm:py-6">
          <div className="flex items-center gap-3 sm:gap-4.5">

            {/* Circular Stepper Buttons (Up / Down) vertically centered */}
            <div className="flex flex-col gap-2.5 shrink-0">
              <button
                onClick={handlePrev}
                disabled={activeStep === 0}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg ${
                  activeStep === 0
                    ? 'bg-[#1c1c1e]/50 text-zinc-600 border border-white/5 cursor-not-allowed opacity-40'
                    : 'bg-[#242426]/90 text-zinc-200 border border-white/15 hover:bg-[#323236] hover:text-white active:scale-95'
                }`}
                aria-label="Previous process stage"
              >
                <ChevronUp className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>

              <button
                onClick={handleNext}
                disabled={activeStep === steps.length - 1}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg ${
                  activeStep === steps.length - 1
                    ? 'bg-[#1c1c1e]/50 text-zinc-600 border border-white/5 cursor-not-allowed opacity-40'
                    : 'bg-[#242426]/90 text-zinc-200 border border-white/15 hover:bg-[#323236] hover:text-white active:scale-95'
                }`}
                aria-label="Next process stage"
              >
                <ChevronDown className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
            </div>

            {/* In-Place Expanding Pills Stack (Increased width matching Apple reference) */}
            <div className="w-[340px] xs:w-[390px] sm:w-[480px] md:w-[520px] lg:w-[560px] max-w-[calc(100vw-5.5rem)] flex flex-col gap-3">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;

                if (isActive) {
                  // Active Expanded Bubble Card (Matching Apple Reference Screenshot)
                  return (
                    <div
                      key={idx}
                      className="w-full rounded-[20px] sm:rounded-[26px] bg-[#1c1c1e]/95 backdrop-blur-2xl border border-white/[0.16] p-5 sm:p-6 md:p-7 lg:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    >
                      <p className="text-[14.5px] sm:text-[15.5px] md:text-[16px] lg:text-[16.5px] leading-relaxed text-[#d2d2d7] font-normal">
                        <strong className="text-white font-semibold">
                          {step.boldTitle}
                        </strong>{' '}
                        {step.desc}
                      </p>

                      <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-[11px] sm:text-xs text-zinc-400 font-mono">
                        <span className="text-[#A6A182] uppercase tracking-wider font-semibold">
                          Phase 0{idx + 1} • {step.phase}
                        </span>
                        <span className="text-zinc-500 hidden sm:inline">
                          Studio24 Atelier Protocol
                        </span>
                      </div>
                    </div>
                  );
                }

                // Inactive Apple Pill with Circular Plus Icon - Generous X Padding
                return (
                  <button
                    key={idx}
                    onClick={() => goToStep(idx)}
                    className="group w-fit max-w-full rounded-full py-2.5 sm:py-3 px-6 sm:px-8 bg-[#242426]/85 backdrop-blur-xl text-[#f5f5f7] border border-white/[0.10] hover:bg-[#323236] hover:border-white/20 transition-all duration-200 flex items-center gap-3 sm:gap-3.5 text-xs sm:text-[14px] font-medium cursor-pointer shadow-md active:scale-98"
                    aria-label={`Open stage ${step.pillLabel}`}
                  >
                    <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full border border-zinc-500/80 group-hover:border-zinc-300 flex items-center justify-center shrink-0 transition-colors">
                      <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-zinc-400 group-hover:text-white transition-colors" />
                    </span>
                    <span className="truncate tracking-wide">{step.pillLabel}</span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>

        {/* ========================================================
            BOTTOM BAR: Sequence Counter & Protocol Milestone Dots
            ======================================================== */}
        <div className="w-full max-w-7xl pt-3 border-t border-white/[0.08] flex items-center justify-between shrink-0 relative z-20 text-[11px] sm:text-xs text-zinc-400 font-mono">
          <div className="flex items-center gap-2.5">
            <span className="text-[#A6A182] font-semibold text-sm">
              0{activeStep + 1}
            </span>
            <span className="text-zinc-600">/</span>
            <span>04</span>
            <span className="hidden sm:inline text-zinc-400 font-sans font-light pl-2">
              Continuous Precision Engineering
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToStep(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeStep === idx
                    ? 'w-6 sm:w-8 bg-[#A6A182]'
                    : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Jump to stage 0${idx + 1}`}
              />
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2 text-zinc-500 font-mono text-[11px]">
            <span>Gomti Nagar Atelier • Lucknow</span>
          </div>
        </div>

      </div>
    </section>
  );
}
