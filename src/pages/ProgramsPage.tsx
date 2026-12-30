import { useEffect, useRef, useState } from 'react';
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
import { BlurHeading } from '../components/MotionPrimitives';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ProgramsPage() {
  const { programsPage, programs, brand } = SITE_CONFIG;
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [activeHowStep, setActiveHowStep] = useState(0);
  const howWrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const wrap = howWrapRef.current;
    if (!wrap) return;

    if (reducedMotion) {
      setActiveHowStep(programsPage.howItWorks.steps.length - 1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrap,
        start: 'top 72%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            programsPage.howItWorks.steps.length - 1,
            Math.floor(self.progress * programsPage.howItWorks.steps.length)
          );
          setActiveHowStep(idx);
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, [reducedMotion, programsPage.howItWorks.steps.length]);

  const currentDay = programsPage.timetable.days[selectedDayIdx];

  return (
    <>
      <PageMeta
        title="Programs"
        description={`Strength floor, 1-on-1 personal training, and small-group classes at ${brand.name} in Madhapur, Hyderabad.`}
        path="/programs"
      />

      {/* HERO (Dark) */}
      <section className="bg-[#0D1014] text-white pt-36 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <SectionTag label={programsPage.hero.tag} dark />
          <BlurHeading immediate className="mt-4">
            <TwoToneHeading
              as="h1"
              lead={programsPage.hero.headingLead}
              muted={programsPage.hero.headingMuted}
              dark
              className="text-4xl sm:text-6xl lg:text-[74px]"
            />
          </BlurHeading>
          <p className="mt-5 text-base sm:text-xl text-[#8A94A6] max-w-2xl leading-relaxed">
            {programsPage.hero.subline}
          </p>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <article
                key={program.id}
                className="rounded-[16px] bg-[#151A21] border border-white/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#0D1014] overflow-hidden">
                    <SafeImage
                      src={program.image}
                      alt={program.alt}
                      className="w-full h-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#151A21] via-transparent to-transparent"
                    />
                    <span className="absolute top-4 left-4 font-heading font-black text-2xl text-[#FF4D1F] bg-[#0D1014]/85 px-3 py-1 rounded-lg border border-white/10">
                      {program.number}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="font-mono-label text-[10px] text-[#8A94A6]">
                      {program.meta}
                    </p>
                    <h2 className="mt-2 font-heading font-black uppercase text-2xl text-white">
                      {program.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#8A94A6] leading-relaxed">
                      {program.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                      {program.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2 text-xs sm:text-sm text-white/90"
                        >
                          <Check
                            className="w-4 h-4 text-[#FF4D1F] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <SkewButton
                    variant="primary"
                    size="sm"
                    href={buildWhatsAppUrl(
                      `Hi Apex Pulse Fitness! I'd like to book a trial for ${program.title}.`
                    )}
                    target="_blank"
                  >
                    BOOK A TRIAL
                  </SkewButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED / EVERYTHING YOU NEED (Light) */}
      <section className="bg-[#F2F4F8] py-20 sm:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <SectionTag label={programsPage.included.tag} />
            <BlurHeading className="mt-4">
              <TwoToneHeading
                lead={programsPage.included.headingLead}
                muted={programsPage.included.headingMuted}
                className="text-3xl sm:text-5xl lg:text-[56px]"
              />
            </BlurHeading>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {programsPage.included.highlights.map((item, idx) => (
              <div
                key={item}
                className="rounded-[16px] bg-white border border-black/10 p-5 flex flex-col justify-between gap-4 shadow-sm"
              >
                <span className="font-mono-label text-[11px] font-bold text-[#FF4D1F]">
                  0{idx + 1}
                </span>
                <p className="text-sm sm:text-[15px] font-medium text-[#0D1014] leading-snug">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DARK HOW IT WORKS SECTION */}
      <section ref={howWrapRef} className="bg-[#0D1014] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionTag label={programsPage.howItWorks.tag} dark />
            <BlurHeading className="mt-4">
              <TwoToneHeading
                lead={programsPage.howItWorks.headingLead}
                muted={programsPage.howItWorks.headingAccent}
                dark
                accentMuted
                className="text-3xl sm:text-5xl"
              />
            </BlurHeading>
            <div className="mt-8">
              <MonoTextLink to="/pricing" dark>
                COMPARE MEMBERSHIPS
              </MonoTextLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            {programsPage.howItWorks.steps.map((step, idx) => {
              const lit = idx <= activeHowStep;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveHowStep(idx)}
                  className="py-6 first:pt-0 cursor-pointer group"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-start sm:items-center">
                    <div className="sm:col-span-2">
                      <span
                        className={`inline-flex items-center justify-center w-12 h-9 -skew-x-12 font-mono-label text-xs font-bold transition-colors duration-300 ${
                          lit
                            ? 'bg-[#FF4D1F] text-white'
                            : 'bg-[#151A21] text-[#FF4D1F] border border-[#FF4D1F]/40'
                        }`}
                      >
                        <span className="skew-x-12">{step.num}</span>
                      </span>
                    </div>
                    <h3
                      className={`sm:col-span-4 font-heading font-black uppercase text-xl sm:text-2xl transition-colors duration-300 ${
                        lit ? 'text-white' : 'text-[#8A94A6]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="sm:col-span-6 text-sm text-[#8A94A6] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  {/* Thin divider that lights up in order */}
                  <div className="mt-6 h-[1.5px] w-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full bg-[#FF4D1F] transition-all duration-500 ${
                        lit ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WEEKLY CLASS TIMETABLE (Light) */}
      <section className="bg-[#F2F4F8] py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <SectionTag label={programsPage.timetable.tag} />
              <BlurHeading className="mt-4">
                <TwoToneHeading
                  lead={programsPage.timetable.headingLead}
                  muted={programsPage.timetable.headingMuted}
                  className="text-3xl sm:text-5xl"
                />
              </BlurHeading>
            </div>
            <p className="font-mono-label text-[11px] text-[#5E6778]">
              MONDAY – SATURDAY · MADHAPUR STUDIO
            </p>
          </div>

          {/* Mobile day-by-day tabs (< md) */}
          <div className="md:hidden">
            <div
              role="tablist"
              aria-label="Class schedule days"
              className="grid grid-cols-6 gap-1.5 pb-2"
            >
              {programsPage.timetable.days.map((d, idx) => {
                const active = idx === selectedDayIdx;
                return (
                  <button
                    key={d.shortDay}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedDayIdx(idx)}
                    className={`py-2 px-1 rounded-full font-mono-label text-[10px] font-semibold text-center cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#FF4D1F] text-white'
                        : 'bg-white text-[#0D1014] border border-black/10'
                    }`}
                  >
                    {d.shortDay}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-3" role="tabpanel">
              {currentDay.slots.map((slot) => (
                <div
                  key={`${currentDay.shortDay}-${slot.time}-${slot.name}`}
                  className="rounded-[14px] bg-white border border-black/10 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-mono-label text-[11px] text-[#FF4D1F] font-semibold">
                      {slot.time}
                    </p>
                    <p className="font-heading font-extrabold uppercase text-base text-[#0D1014] mt-0.5">
                      {slot.name}
                    </p>
                    <p className="text-xs text-[#5E6778] mt-0.5">Coach {slot.coach}</p>
                  </div>
                  <span className="font-mono-label text-[10px] px-2.5 py-1 rounded-full bg-[#F2F4F8] text-[#0D1014] border border-black/10">
                    {slot.intensity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop & Tablet responsive 6-day grid (md+) */}
          <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {programsPage.timetable.days.map((d) => (
              <div
                key={d.day}
                className="rounded-[16px] bg-white border border-black/10 p-4 flex flex-col gap-3 shadow-sm"
              >
                <div className="pb-2.5 border-b border-black/10 flex items-center justify-between">
                  <h3 className="font-heading font-black uppercase text-sm text-[#0D1014]">
                    {d.day}
                  </h3>
                  <span className="font-mono-label text-[10px] text-[#FF4D1F]">
                    {d.shortDay}
                  </span>
                </div>
                <div className="space-y-3">
                  {d.slots.map((slot) => (
                    <div
                      key={`${d.shortDay}-${slot.time}-${slot.name}`}
                      className="rounded-xl bg-[#F2F4F8] p-3 border border-black/5"
                    >
                      <p className="font-mono-label text-[10px] font-semibold text-[#FF4D1F]">
                        {slot.time}
                      </p>
                      <p className="font-heading font-bold uppercase text-xs text-[#0D1014] mt-1">
                        {slot.name}
                      </p>
                      <p className="text-[11px] text-[#5E6778] mt-0.5">
                        Coach {slot.coach}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION (White) */}
      <section className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-black/5">
        <div className="max-w-4xl mx-auto">
          <SectionTag label="QUESTIONS" />
          <BlurHeading className="mt-4 mb-10">
            <TwoToneHeading
              lead="FREQUENTLY "
              muted="ASKED."
              className="text-3xl sm:text-5xl"
            />
          </BlurHeading>
          <FaqAccordion items={programsPage.faqs} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
