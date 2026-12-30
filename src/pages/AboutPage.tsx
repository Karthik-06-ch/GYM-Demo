import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  Car,
  Compass,
  Droplets,
  Dumbbell,
  Lock,
  RefreshCw,
  Repeat,
  ShowerHead,
  TrendingUp,
  Users,
  Wind,
} from 'lucide-react';
import { SITE_CONFIG } from '../site.config';
import { PageMeta } from '../components/PageMeta';
import { SafeImage, SectionTag, TwoToneHeading } from '../components/UiElements';
import { BlurHeading, ParallaxImage } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLE_ICONS = {
  intention: Compass,
  progression: TrendingUp,
  consistency: Repeat,
  adaptation: RefreshCw,
} as const;

const AMENITY_ICONS = {
  ac: Wind,
  lockers: Lock,
  showers: ShowerHead,
  parking: Car,
  water: Droplets,
  changing: Users,
  coaches: Dumbbell,
} as const;

export function AboutPage() {
  const { about, brand } = SITE_CONFIG;
  const [activePillar, setActivePillar] = useState(0);
  const philosophyRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const wrap = philosophyRef.current;
    const line = progressLineRef.current;
    if (!wrap || !line) return;

    if (reducedMotion) {
      line.style.width = '100%';
      setActivePillar(about.philosophy.steps.length - 1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrap,
        start: 'top 75%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => {
          const pct = Math.round(self.progress * 100);
          line.style.width = `${pct}%`;
          const stepIndex = Math.min(
            about.philosophy.steps.length - 1,
            Math.floor(self.progress * about.philosophy.steps.length)
          );
          setActivePillar(stepIndex);
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, [reducedMotion, about.philosophy.steps.length]);

  return (
    <>
      <PageMeta
        title="About"
        description={`Learn about ${brand.name} in Madhapur, Hyderabad — our coaching philosophy, trainers, and training facilities.`}
        path="/about"
      />

      {/* 1. DARK TEAL FULL-BLEED HERO */}
      <section className="relative min-h-[70vh] sm:min-h-[78vh] flex items-end bg-[#0A1E24] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ParallaxImage
            src={about.hero.image}
            alt={about.hero.alt}
            eager
            className="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D1014] via-[#0A1E24]/75 to-[#0A1E24]/65"
          />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-16 sm:pb-24">
          <SectionTag label={about.hero.tag} dark />
          <BlurHeading immediate className="mt-4">
            <h1 className="font-heading font-black uppercase tracking-[-0.035em] leading-[0.92] text-4xl sm:text-6xl lg:text-[78px] text-white max-w-4xl">
              {about.hero.heading}
            </h1>
          </BlurHeading>
          <p className="mt-6 text-base sm:text-xl text-white/85 max-w-2xl leading-relaxed animate-fade-in">
            {about.hero.subline}
          </p>
        </div>
      </section>

      {/* 2. SPLIT SECTION (Light) */}
      <section className="bg-[#F2F4F8] py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionTag label={about.split.tag} />
            <BlurHeading>
              <TwoToneHeading
                lead={about.split.headingLead}
                muted={about.split.headingMuted}
                className="text-3xl sm:text-5xl"
              />
            </BlurHeading>

            <div className="space-y-4 text-sm sm:text-base text-[#5E6778] leading-relaxed">
              {about.split.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-white border border-black/10 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D1F]" aria-hidden="true" />
              <span className="font-mono-label text-[11px] font-semibold text-[#0D1014]">
                {about.split.headTrainerChip}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[18px] overflow-hidden aspect-[4/5] shadow-xl bg-[#0D1014]">
              <ParallaxImage
                src={about.split.image}
                alt={about.split.alt}
                className="w-full h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1014]/65 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5">
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#FF4D1F] text-white font-mono-label text-[11px] font-bold shadow-lg">
                  {about.split.badge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HEAD TRAINER FEATURE (White / Light) */}
      <section className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-y border-black/5">
        <div className="max-w-7xl mx-auto">
          <SectionTag label={about.headTrainer.tag} />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 relative rounded-[18px] overflow-hidden min-h-[380px] bg-[#0D1014]">
              <SafeImage
                src={about.headTrainer.image}
                alt={about.headTrainer.alt}
                className="w-full h-full object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1014]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-[14px] bg-[#0D1014]/85 backdrop-blur-md border border-white/15 p-4 text-white">
                <p className="font-heading font-black uppercase text-xl tracking-tight">
                  {about.headTrainer.name}
                </p>
                <p className="font-mono-label text-[11px] text-[#FF4D1F] mt-1">
                  {about.headTrainer.role}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2 rounded-[16px] bg-[#F2F4F8] border border-black/10 p-7 flex flex-col justify-center">
                <SectionTag label="COACH CREDENTIALS" />
                <TwoToneHeading
                  lead="QUALIFIED TO COACH. "
                  muted="PROVEN ON THE FLOOR."
                  className="mt-3 text-2xl sm:text-4xl"
                />
              </div>
              {about.headTrainer.tiles.map((tile, idx) => (
                <div
                  key={tile.title}
                  className={`rounded-[16px] p-7 flex flex-col justify-between border ${
                    idx === 0 ? 'sm:col-span-2' : ''
                  } ${
                    tile.dark
                      ? 'bg-[#0D1014] text-white border-white/10'
                      : 'bg-[#F2F4F8] text-[#0D1014] border-black/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[11px] text-[#FF4D1F] font-semibold">
                      0{idx + 1}
                    </span>
                    <Award
                      className={`w-5 h-5 ${tile.dark ? 'text-[#FF4D1F]' : 'text-[#0D1014]'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-heading font-black uppercase text-2xl sm:text-3xl tracking-tight">
                      {tile.title}
                    </h3>
                    <p
                      className={`mt-2 font-mono-label text-[11px] ${
                        tile.dark ? 'text-[#8A94A6]' : 'text-[#5E6778]'
                      }`}
                    >
                      {tile.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRAINERS ROW (Light) */}
      <section className="bg-[#F2F4F8] py-20 sm:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <SectionTag label={about.trainers.tag} />
          <BlurHeading className="mt-4 mb-12">
            <TwoToneHeading
              lead={about.trainers.headingLead}
              muted={about.trainers.headingMuted}
              className="text-3xl sm:text-5xl"
            />
          </BlurHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.trainers.list.map((trainer) => (
              <article
                key={trainer.id}
                className="rounded-[16px] bg-white border border-black/10 overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-[#0D1014] overflow-hidden">
                  <SafeImage
                    src={trainer.image}
                    alt={trainer.alt}
                    className="w-full h-full object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D1014]/70 via-transparent to-transparent"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FF4D1F] text-white font-mono-label text-[10px] font-bold">
                    {trainer.specialty}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono-label text-[10px] text-[#5E6778]">
                      {trainer.experience}
                    </p>
                    <h3 className="mt-1 font-heading font-extrabold text-xl uppercase tracking-tight text-[#0D1014]">
                      {trainer.name}
                    </h3>
                    <p className="text-xs font-medium text-[#FF4D1F] mt-0.5">
                      {trainer.role}
                    </p>
                    <p className="mt-3 text-sm text-[#5E6778] leading-relaxed">
                      {trainer.bio}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PHILOSOPHY — 5 NUMBERED CARDS + PROGRESS LINE (Dark) */}
      <section ref={philosophyRef} className="bg-[#0D1014] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <SectionTag label={about.philosophy.tag} dark />
          <BlurHeading className="mt-4 mb-12">
            <TwoToneHeading
              lead={about.philosophy.headingLead}
              muted={about.philosophy.headingMuted}
              dark
              className="text-3xl sm:text-5xl"
            />
          </BlurHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {about.philosophy.steps.map((step, idx) => {
              const isActive = idx <= activePillar;
              const isCurrent = idx === activePillar;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  className={`text-left rounded-[16px] p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[210px] ${
                    isCurrent
                      ? 'bg-[#151A21] border-[#FF4D1F] shadow-lg'
                      : isActive
                        ? 'bg-[#151A21] border-white/20'
                        : 'bg-[#151A21]/60 border-white/10'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-10 h-8 -skew-x-12 font-mono-label text-xs font-bold transition-colors ${
                      isCurrent
                        ? 'bg-[#FF4D1F] text-white'
                        : isActive
                          ? 'bg-white/15 text-white'
                          : 'bg-white/5 text-[#8A94A6]'
                    }`}
                  >
                    <span className="skew-x-12">{step.num}</span>
                  </span>

                  <div className="mt-6">
                    <h3 className="font-heading font-black uppercase text-xl tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#8A94A6] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Orange progress line that fills on scroll */}
          <div className="mt-8 h-1.5 w-full rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
            <div
              ref={progressLineRef}
              className="h-full bg-[#FF4D1F] rounded-full transition-[width] duration-150"
              style={{ width: reducedMotion ? '100%' : '20%' }}
            />
          </div>
        </div>
      </section>

      {/* 6. FOUR PRINCIPLES IN DARK BENTO CONTAINER (Light header + unified dark 4-column card) */}
      <section className="bg-[#F2F4F8] text-[#0D1014] py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <SectionTag label={about.principles.tag} />
              <BlurHeading className="mt-4">
                <TwoToneHeading
                  lead={about.principles.headingLead}
                  muted={about.principles.headingMuted}
                  className="text-3xl sm:text-5xl"
                />
              </BlurHeading>
            </div>
            <p className="text-sm sm:text-base text-[#5E6778] max-w-md leading-relaxed">
              Every training cycle at our Madhapur floor is anchored around four repeatable coaching standards.
            </p>
          </div>

          <div className="rounded-[18px] bg-[#0D1014] text-white border border-white/10 overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 shadow-xl">
            {about.principles.items.map((item, idx) => {
              const Icon =
                PRINCIPLE_ICONS[item.id as keyof typeof PRINCIPLE_ICONS] ?? Compass;
              return (
                <div
                  key={item.id}
                  className="p-6 sm:p-7 flex flex-col justify-between min-h-[210px] hover:bg-[#151A21] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-xs font-bold text-[#FF4D1F]">
                      0{idx + 1} /
                    </span>
                    <div className="w-10 h-9 -skew-x-12 bg-[#151A21] border border-white/15 flex items-center justify-center text-white">
                      <Icon className="w-4 h-4 skew-x-12 text-[#FF4D1F]" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-heading font-black uppercase text-lg text-white tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#8A94A6] leading-relaxed">
                      {item.line}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FACILITIES + AMENITIES ICON LIST (Light) */}
      <section className="bg-[#F2F4F8] py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <SectionTag label={about.facilities.tag} />
          <BlurHeading className="mt-4 mb-12">
            <TwoToneHeading
              lead={about.facilities.headingLead}
              muted={about.facilities.headingMuted}
              className="text-3xl sm:text-5xl"
            />
          </BlurHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.facilities.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-[16px] bg-white border border-black/10 overflow-hidden shadow-sm"
              >
                <div className="relative aspect-[16/11] bg-[#0D1014] overflow-hidden">
                  <SafeImage src={card.image} alt={card.alt} className="w-full h-full" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D1014]/50 via-transparent to-transparent"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-extrabold uppercase text-lg text-[#0D1014]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5E6778]">{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Amenities icon list */}
          <div className="mt-10 rounded-[16px] bg-white border border-black/10 p-6 sm:p-8">
            <p className="font-mono-label text-[11px] font-semibold text-[#5E6778] mb-5">
              FLOOR AMENITIES INCLUDED WITH EVERY MEMBERSHIP
            </p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {about.facilities.amenities.map((amenity) => {
                const Icon =
                  AMENITY_ICONS[amenity.id as keyof typeof AMENITY_ICONS] ?? Dumbbell;
                return (
                  <li
                    key={amenity.id}
                    className="flex items-center gap-3 text-sm font-medium text-[#0D1014]"
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#F2F4F8] border border-black/10 flex items-center justify-center text-[#FF4D1F] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>{amenity.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
