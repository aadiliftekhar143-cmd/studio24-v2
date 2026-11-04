'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Landmark,
  Building,
  Home,
  Bed,
  Briefcase,
  ShoppingBag,
  Utensils,
  Hotel,
  Flower2,
  Stethoscope,
  PartyPopper,
  LayoutGrid,
  ArrowUpRight,
} from 'lucide-react';

const spaces = [
  {
    icon: Landmark,
    title: 'Luxury Homes',
    desc: 'Bespoke residential',
  },
  {
    icon: Building,
    title: '3 & 4 BHK Apartments',
    desc: 'Modern family living',
  },
  {
    icon: Home,
    title: 'Villas & Bungalows',
    desc: 'Premium standalones',
  },
  {
    icon: Bed,
    title: 'Studio Apartments',
    desc: 'Compact luxury',
  },
  {
    icon: Briefcase,
    title: 'Corporate Offices',
    desc: 'Professional workspaces',
  },
  {
    icon: ShoppingBag,
    title: 'Retail Showrooms',
    desc: 'Branded retail spaces',
  },
  {
    icon: Utensils,
    title: 'Restaurants & Cafés',
    desc: 'Hospitality interiors',
  },
  {
    icon: Hotel,
    title: 'Boutique Hotels',
    desc: 'Premium guest experience',
  },
  {
    icon: Flower2,
    title: 'Salons & Spas',
    desc: 'Wellness interiors',
  },
  {
    icon: Stethoscope,
    title: 'Clinics',
    desc: 'Medical interiors',
  },
  {
    icon: PartyPopper,
    title: 'Banquets',
    desc: 'Event spaces',
  },
  {
    icon: LayoutGrid,
    title: 'Mixed-Use Spaces',
    desc: 'Custom solutions',
  },
];

export default function WhatWeDesignSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="what-we-design"
      className="w-full bg-transparent py-14 sm:py-20 lg:py-24 relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-64 rounded-full bg-white/[0.02] blur-[140px] pointer-events-none" />

      {/* Decreased Max Width Container for a balanced, modern layout */}
      <div className="w-full max-w-5xl lg:max-w-6xl xl:max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 relative z-10 text-center flex flex-col items-center">

        {/* Eyebrow with Masked Scroll Reveal */}
        <div className="overflow-hidden mb-2.5 sm:mb-3">
          <span
            className={`inline-block font-label-eyebrow text-label-eyebrow text-[#A6A182] uppercase tracking-[0.25em] font-semibold text-xs sm:text-sm transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            style={{ transitionDelay: '100ms' }}
          >
            WHAT WE DESIGN
          </span>
        </div>

        {/* Main Heading with Masked Slide-Up & Skew Reveal (same as About Section) */}
        <div className="overflow-hidden mb-4 sm:mb-5">
          <h2
            className={`font-sans text-2xl sm:text-3xl md:text-4xl lg:text-[42px] leading-tight text-white tracking-tight font-semibold max-w-3xl mx-auto transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible
                ? 'opacity-100 translate-y-0 [clip-path:inset(0_0_0_0)]'
                : 'opacity-0 translate-y-full [clip-path:inset(0_0_0_100%)]'
              }`}
            style={{ transitionDelay: '200ms' }}
          >
            Twelve types of spaces, one delivery standard
          </h2>
        </div>

        {/* Description with Scroll Slide-Up Reveal */}
        <div className="overflow-hidden mb-10 sm:mb-12">
          <p
            className={`text-[14px] sm:text-[15.5px] md:text-[16px] text-zinc-300 leading-relaxed font-light max-w-2xl mx-auto transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            style={{ transitionDelay: '300ms' }}
          >
            Residential, commercial, hospitality. Studio24 delivers turnkey interiors across twelve project categories, each handled with the same attention to brief, timeline, and material discipline.
          </p>
        </div>

        {/* 12 Modern Categories Grid with Staggered Cascading Scroll Animation */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3.5 lg:gap-4 w-full text-left">
          {spaces.map((space, idx) => {
            const Icon = space.icon;
            return (
              <div
                key={idx}
                style={{
                  transitionDelay: isVisible ? `${320 + idx * 30}ms` : '0ms',
                }}
                className={`group relative overflow-hidden rounded-[20px] sm:rounded-[22px] bg-gradient-to-br from-[#161619] via-[#121214] to-[#0e0e11] border border-white/[0.08] hover:border-white/25 p-3.5 sm:p-4.5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5 lg:gap-4 cursor-default transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.6)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
              >
                {/* Subtle Radial & Highlight Overlays */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#A6A182]/[0.05] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute top-0 left-3 right-3 sm:left-4 sm:right-4 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent group-hover:via-[#A6A182]/40 transition-colors duration-500 pointer-events-none" />

                {/* Modern Icon Container */}
                <div className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-[14px] bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-[#A6A182]/40 group-hover:bg-[#A6A182]/10 transition-all duration-300 shadow-inner">
                  <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#A6A182] group-hover:scale-110 group-hover:text-[#c4be9d] transition-all duration-300" />
                </div>

                {/* Text Content */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans font-medium text-[13px] sm:text-[15px] lg:text-[15.5px] text-zinc-100 tracking-tight leading-snug group-hover:text-white transition-colors">
                    {space.title}
                  </h3>
                  <p className="font-sans font-normal text-[11px] sm:text-[12px] lg:text-[12.5px] text-zinc-400 mt-0.5 leading-snug group-hover:text-zinc-300 transition-colors">
                    {space.desc}
                  </p>
                </div>

                {/* Subtle Modern Arrow Indicator on Hover */}
                <div className="shrink-0 text-zinc-600 group-hover:text-[#A6A182] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300 hidden sm:block">
                  {/* <ArrowUpRight className="w-4 h-4" /> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
