import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SafeImage } from './UiElements';

gsap.registerPlugin(ScrollTrigger);

/**
 * Giant wordmark with letter-by-letter rise-in on load (used on Home Hero).
 */
export function HeroWordmark({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const letters = el.querySelectorAll<HTMLElement>('.hero-letter');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        letters,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.035,
          ease: 'power3.out',
          delay: 0.12,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-label={text}
      className={`w-full overflow-hidden select-none ${className}`}
    >
      <div className="flex justify-center sm:justify-between items-baseline w-full font-heading font-black uppercase tracking-[-0.045em] leading-[0.86]">
        {text.split('').map((char, idx) => (
          <span
            key={idx}
            className="hero-letter inline-block will-change-transform"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Word-by-word grey-to-black scroll scrub paragraph.
 */
export function ScrubText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const reducedMotion = useReducedMotion();
  const words = text.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const wordEls = el.querySelectorAll<HTMLElement>('.scrub-word');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { color: '#8A94A6' },
        {
          color: '#0D1014',
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span
          key={idx}
          className={`scrub-word inline-block mr-[0.28em] ${
            reducedMotion ? 'text-[#0D1014]' : 'text-[#8A94A6]'
          }`}
        >
          {word}
        </span>
      ))}
    </p>
  );
}

/**
 * Blur-to-sharp heading reveal on scroll or mount.
 */
export function BlurHeading({
  children,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const alreadyInView = el.getBoundingClientRect().top < window.innerHeight * 0.96;

    const ctx = gsap.context(() => {
      const animVars: gsap.TweenVars = {
        filter: 'blur(0px)',
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
      };

      if (!immediate && !alreadyInView) {
        animVars.scrollTrigger = {
          trigger: el,
          start: 'top 96%',
          once: true,
        };
      }

      gsap.fromTo(
        el,
        { filter: 'blur(6px)', opacity: 0.45, y: 14 },
        animVars
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion, immediate]);

  return (
    <div ref={ref} className={`will-change-[filter,transform,opacity] ${className}`}>
      {children}
    </div>
  );
}

/**
 * Count-up numeric stat triggered when scrolled into view.
 */
export function CountUpStat({
  value,
  prefix = '',
  suffix = '',
  label,
  decimals = 0,
  dark = false,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
  dark?: boolean;
}) {
  const numRef = useRef<HTMLSpanElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const formattedInitial = decimals > 0 ? value.toFixed(decimals) : String(value);

  useEffect(() => {
    const wrap = wrapRef.current;
    const numEl = numRef.current;
    if (!wrap || !numEl) return;

    if (reducedMotion) {
      numEl.textContent = `${prefix}${formattedInitial}${suffix}`;
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 86%',
          once: true,
        },
        onUpdate: () => {
          const current =
            decimals > 0 ? obj.val.toFixed(decimals) : String(Math.round(obj.val));
          numEl.textContent = `${prefix}${current}${suffix}`;
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, [value, prefix, suffix, decimals, reducedMotion, formattedInitial]);

  return (
    <div ref={wrapRef} className="flex flex-col items-start">
      <span
        ref={numRef}
        className={`font-heading font-black text-4xl sm:text-5xl lg:text-[56px] tracking-[-0.04em] leading-none ${
          dark ? 'text-white' : 'text-[#0D1014]'
        }`}
      >
        {prefix}
        {formattedInitial}
        {suffix}
      </span>
      <span
        className={`mt-2.5 font-mono-label text-[11px] font-semibold ${
          dark ? 'text-[#8A94A6]' : 'text-[#5E6778]'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Subtle parallax wrapper for large images.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imgWrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = imgWrapRef.current;
    if (!wrap || !inner || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} className={`overflow-hidden relative ${className}`}>
      <div ref={imgWrapRef} className="w-full h-full will-change-transform">
        <SafeImage src={src} alt={alt} eager={eager} className={`w-full h-full ${imgClassName}`} />
      </div>
    </div>
  );
}

/**
 * Counter-scrolling diagonal marquee tapes crossing each other.
 */
export function DiagonalMarquee({ phrases }: { phrases: readonly string[] }) {
  const rowContent = phrases.map((p, idx) => (
    <span key={idx} className="inline-flex items-center shrink-0">
      <span className="font-heading font-black text-sm sm:text-base tracking-[0.06em] uppercase px-4">
        {p}
      </span>
      <span className="text-xs font-mono opacity-80" aria-hidden="true">
        /
      </span>
    </span>
  ));

  return (
    <section
      aria-label="Training ethos"
      className="relative py-16 sm:py-24 overflow-hidden bg-[#F2F4F8] select-none"
    >
      {/* Black tape */}
      <div className="relative z-10 -mx-8 rotate-[3deg] bg-[#0D1014] text-white py-3.5 border-y border-white/10 shadow-lg">
        <div className="animate-marquee-right">
          <div className="flex items-center shrink-0">{rowContent}</div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {rowContent}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {rowContent}
          </div>
        </div>
      </div>

      {/* Orange tape */}
      <div className="relative z-20 -mx-8 -mt-5 -rotate-[3deg] bg-[#FF4D1F] text-white py-3.5 shadow-xl">
        <div className="animate-marquee-left">
          <div className="flex items-center shrink-0">{rowContent}</div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {rowContent}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {rowContent}
          </div>
        </div>
      </div>
    </section>
  );
}
