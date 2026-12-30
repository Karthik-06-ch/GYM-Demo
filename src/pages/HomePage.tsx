import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../site.config';
import { PageMeta } from '../components/PageMeta';
import {
  MonoTextLink,
  SafeImage,
  SectionTag,
  SkewButton,
  TwoToneHeading,
} from '../components/UiElements';
import {
  BlurHeading,
  CountUpStat,
  DiagonalMarquee,
  HeroWordmark,
  ParallaxImage,
  ScrubText,
} from '../components/MotionPrimitives';
import { ResultCard } from '../components/ResultCard';
import { CtaBanner } from '../components/CtaBanner';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const { home, programs, results, stats, marqueePhrases, brand, contact } = SITE_CONFIG;
  const previewResults = results.slice(0, 3);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const wrap = stackRef.current;
    if (!wrap || reducedMotion) return;

    const cards = Array.from(wrap.querySelectorAll<HTMLElement>('.sticky-program-card'));
    const ctx = gsap.context(() => {
      cards.forEach((card, idx) => {
        if (idx === cards.length - 1) return;
        const nextCard = cards[idx + 1];
        gsap.to(card, {
          scale: 0.96,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 75%',
            end: 'top 25%',
            scrub: true,
          },
        });
      });
    }, wrap);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      <PageMeta
        title="Home"
        description={`${brand.name} in Madhapur, Hyderabad. ${brand.tagline} Strength floor, personal coaching, and group training.`}
        path="/"
      />

      {/* 1. HERO (Dark) */}
      <section className="relative bg-[#0D1014] text-white">
        <div className="relative min-h-[78vh] sm:min-h-[84vh] flex flex-col justify-end overflow-hidden">
          <div className="absolute inset-0">
            <ParallaxImage
              src={home.hero.image}
              alt={home.hero.alt}
              eager
              className="w-full h-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0D1014] via-[#0D1014]/55 to-[#0D1014]/50"
            />
          </div>

          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-32 pb-16 sm:pb-24">
            <div className="max-w-xl">
              <SectionTag label={`${brand.neighborhood.toUpperCase()} · EST. ${brand.estYear}`} dark />
              <h1 className="sr-only">
                {brand.name} — {brand.tagline}
              </h1>
              <p className="mt-4 text-base sm:text-xl text-white/90 font-medium leading-relaxed">
                {home.hero.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <SkewButton
                  variant="primary"
                  size="lg"
                  href={buildWhatsAppUrl(contact.defaultWhatsAppGreeting)}
                  target="_blank"
                >
                  {home.hero.primaryCta}
                </SkewButton>
                <SkewButton variant="light" size="lg" to="/programs">
                  {home.hero.secondaryCta}
                </SkewButton>
              </div>
            </div>

            {/* Bottom mono labels + scroll cue */}
            <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {home.hero.labels.map((label) => (
                  <span
                    key={label}
                    className="font-mono-label text-[11px] font-semibold text-white/85"
                  >
                    {label}
                  </span>
                ))}
              </div>
              <a
                href="#intro-statement"
                className="inline-flex items-center gap-2 font-mono-label text-[11px] text-[#8A94A6] hover:text-white transition-colors"
              >
                <span>{home.hero.scrollCue}</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF4D1F]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Giant white wordmark spanning full width, overlapping photo lower edge */}
        <div className="relative z-20 -mt-5 sm:-mt-10 lg:-mt-12 pb-5 sm:pb-8 px-3 sm:px-6 max-w-[1440px] mx-auto">
          <HeroWordmark
            text={brand.shortWordmark}
            className="text-white text-[10.6vw] xl:text-[146px]"
          />
        </div>
      </section>

      {/* 2. INTRO STATEMENT + COUNT-UP STATS (Light) */}
      <section
        id="intro-statement"
        className="bg-[#F2F4F8] text-[#0D1014] py-20 sm:py-28 px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <ScrubText
            text={home.introStatement}
            className="font-heading font-bold text-2xl sm:text-4xl lg:text-[44px] leading-[1.15] tracking-[-0.025em] max-w-5xl"
          />

          <div className="mt-14 sm:mt-20 pt-10 border-t border-black/10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-black/10">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'}
              >
                <CountUpStat
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  decimals={stat.decimals}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIAGONAL COUNTER-SCROLLING MARQUEE TAPES */}
      <DiagonalMarquee phrases={marqueePhrases} />

      {/* 4. WHO WE TRAIN (Light) */}
      <section className="bg-[#F2F4F8] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <SectionTag label={home.whoWeTrain.tag} />
            <BlurHeading className="mt-4">
              <TwoToneHeading
                lead={home.whoWeTrain.headingLead}
                muted={home.whoWeTrain.headingMuted}
                className="text-3xl sm:text-5xl lg:text-[56px]"
              />
            </BlurHeading>
          </div>
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm sm:text-base text-[#5E6778] leading-relaxed">
              {home.whoWeTrain.description}
            </p>
            <div>
              <MonoTextLink to="/programs">{home.whoWeTrain.linkText}</MonoTextLink>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THREE WAYS TO TRAIN — STICKY STACKING CARDS (Dark) */}
      <section className="bg-[#0D1014] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <SectionTag label={home.programsSection.tag} dark />
              <BlurHeading className="mt-4">
                <TwoToneHeading
                  lead={home.programsSection.headingLead}
                  muted={home.programsSection.headingMuted}
                  dark
                  className="text-3xl sm:text-5xl lg:text-[56px]"
                />
              </BlurHeading>
            </div>
            <MonoTextLink to="/pricing" dark>
              {home.programsSection.linkText}
            </MonoTextLink>
          </div>

          <div ref={stackRef} className="space-y-8 lg:space-y-12 relative">
            {programs.map((program, idx) => (
              <div
                key={program.id}
                className="sticky-program-card origin-top will-change-transform lg:sticky rounded-[18px] bg-[#151A21] border border-white/10 overflow-hidden shadow-2xl"
                style={{
                  top: `${88 + idx * 24}px`,
                  zIndex: idx + 1,
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-4 mb-5">
                        <span className="font-heading font-black text-4xl sm:text-5xl text-[#FF4D1F] leading-none">
                          {program.number}
                        </span>
                        <span className="font-mono-label text-[11px] text-[#8A94A6]">
                          {program.meta}
                        </span>
                      </div>

                      <h3 className="font-heading font-black uppercase tracking-[-0.025em] text-2xl sm:text-4xl text-white">
                        {program.title}
                      </h3>
                      <p className="mt-4 text-sm sm:text-base text-[#8A94A6] leading-relaxed max-w-xl">
                        {program.description}
                      </p>

                      <div className="mt-7">
                        <p className="font-mono-label text-[10px] font-semibold text-white/70 mb-3">
                          INCLUDES
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                          {program.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90"
                            >
                              <Check
                                className="w-4 h-4 text-[#FF4D1F] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                      <SkewButton
                        variant="primary"
                        size="sm"
                        href={buildWhatsAppUrl(
                          `Hi Apex Pulse Fitness! I'm interested in the ${program.title} program.`
                        )}
                        target="_blank"
                      >
                        ENQUIRE NOW
                      </SkewButton>
                      <MonoTextLink to="/programs" dark>
                        PROGRAM DETAILS
                      </MonoTextLink>
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[440px] bg-[#0D1014]">
                    <SafeImage
                      src={program.image}
                      alt={program.alt}
                      className="w-full h-full lg:absolute lg:inset-0"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0D1014]/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#151A21]/40 lg:to-transparent"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESULTS PREVIEW (Light) */}
      <section className="bg-[#F2F4F8] py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <SectionTag label={home.resultsSection.tag} />
              <BlurHeading className="mt-4">
                <TwoToneHeading
                  lead={home.resultsSection.headingLead}
                  muted={home.resultsSection.headingMuted}
                  className="text-3xl sm:text-5xl lg:text-[54px]"
                />
              </BlurHeading>
            </div>
            <MonoTextLink to="/results">{home.resultsSection.linkText}</MonoTextLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewResults.map((story) => (
              <ResultCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. ORANGE CTA CARD */}
      <CtaBanner />
    </>
  );
}
