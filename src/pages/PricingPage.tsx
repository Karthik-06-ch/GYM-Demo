import { useState } from 'react';
import { Check } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../site.config';
import { PageMeta } from '../components/PageMeta';
import { SectionTag, SkewButton, TwoToneHeading } from '../components/UiElements';
import { BlurHeading, ParallaxImage } from '../components/MotionPrimitives';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function PricingPage() {
  const { pricing, brand, demoFootNote } = SITE_CONFIG;
  const [billing, setBilling] = useState<'monthly' | 'quarterly'>('monthly');

  return (
    <>
      <PageMeta
        title="Pricing"
        description={`Transparent monthly and quarterly gym memberships at ${brand.name}, Madhapur, Hyderabad.`}
        path="/pricing"
      />

      {/* DARK HERO WITH GHOST PRICING */}
      <section className="relative bg-[#0D1014] text-white pt-36 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0">
          <ParallaxImage
            src={pricing.heroImage}
            alt={pricing.heroAlt}
            eager
            className="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0D1014]/85 via-[#0D1014]/80 to-[#0D1014]"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-24 flex justify-center overflow-hidden"
        >
          <span className="font-heading font-black uppercase text-[20vw] xl:text-[260px] leading-none tracking-[-0.04em] text-white/[0.05]">
            {pricing.ghostWord}
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionTag label={pricing.tag} dark />
          <BlurHeading immediate className="mt-4">
            <TwoToneHeading
              as="h1"
              lead={pricing.headingLead}
              muted={pricing.headingMuted}
              dark
              className="text-4xl sm:text-6xl lg:text-[74px]"
            />
          </BlurHeading>

          <div className="mt-8 flex flex-wrap gap-3">
            {pricing.assurances.map((item) => (
              <span
                key={item}
                className="px-3.5 py-1.5 rounded-full bg-[#151A21]/90 border border-white/15 font-mono-label text-[11px] font-semibold text-white/90"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* BILLING TOGGLE + 3 PLAN CARDS (Light) */}
      <section className="bg-[#F2F4F8] py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Monthly / Quarterly toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex items-center p-1.5 rounded-full bg-white border border-black/10 shadow-sm self-start"
            >
              <button
                type="button"
                aria-pressed={billing === 'monthly'}
                onClick={() => setBilling('monthly')}
                className={`px-4 sm:px-5 py-2 rounded-full font-mono-label text-[11px] sm:text-xs font-semibold cursor-pointer transition-colors ${
                  billing === 'monthly'
                    ? 'bg-[#0D1014] text-white'
                    : 'text-[#5E6778] hover:text-[#0D1014]'
                }`}
              >
                MONTHLY
              </button>
              <button
                type="button"
                aria-pressed={billing === 'quarterly'}
                onClick={() => setBilling('quarterly')}
                className={`px-4 sm:px-5 py-2 rounded-full font-mono-label text-[11px] sm:text-xs font-semibold cursor-pointer transition-colors inline-flex items-center gap-2 ${
                  billing === 'quarterly'
                    ? 'bg-[#0D1014] text-white'
                    : 'text-[#5E6778] hover:text-[#0D1014]'
                }`}
              >
                <span>QUARTERLY</span>
                <span className="px-2 py-0.5 rounded-full bg-[#FF4D1F] text-white text-[10px]">
                  -{pricing.quarterlyDiscountPercent}%
                </span>
              </button>
            </div>

            <p className="font-mono-label text-[11px] text-[#5E6778]">
              {billing === 'quarterly'
                ? '10% OFF MONTHLY RATE · BILLED QUARTERLY'
                : 'FLEXIBLE MONTH-TO-MONTH'}
            </p>
          </div>

          {/* Three pricing cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {pricing.tiers.map((tier) => {
              const effectiveMonthly =
                billing === 'quarterly'
                  ? Math.round(
                      tier.monthlyPriceInr * (1 - pricing.quarterlyDiscountPercent / 100)
                    )
                  : tier.monthlyPriceInr;
              const quarterlyTotal = effectiveMonthly * 3;
              const isDark = Boolean(tier.popular);

              const waMessage = `Hi Apex Pulse Fitness! I'd like to sign up for the ${tier.name} plan (${
                billing === 'quarterly'
                  ? `Quarterly at ${formatInr(effectiveMonthly)}/month (${formatInr(quarterlyTotal)} for 3 months)`
                  : `Monthly at ${formatInr(effectiveMonthly)}/month`
              }).`;

              return (
                <article
                  key={tier.id}
                  className={`rounded-[18px] p-7 sm:p-9 flex flex-col justify-between border transition-shadow ${
                    isDark
                      ? 'bg-[#0D1014] text-white border-[#FF4D1F]/50 shadow-2xl'
                      : 'bg-white text-[#0D1014] border-black/10 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <h2 className="font-heading font-black uppercase text-xl sm:text-2xl tracking-tight">
                        {tier.name}
                      </h2>
                      {tier.popular && (
                        <span className="px-3 py-1 rounded-full bg-[#FF4D1F] text-white font-mono-label text-[10px] font-bold whitespace-nowrap shrink-0">
                          MOST POPULAR
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2 text-sm ${
                        isDark ? 'text-[#8A94A6]' : 'text-[#5E6778]'
                      }`}
                    >
                      {tier.subtitle}
                    </p>

                    <div className="mt-7 pb-7 border-b border-current/10">
                      <div className="flex items-baseline gap-2">
                        <span className="font-heading font-black text-4xl sm:text-5xl tracking-[-0.03em]">
                          {formatInr(effectiveMonthly)}
                        </span>
                        <span
                          className={`font-mono-label text-xs ${
                            isDark ? 'text-[#8A94A6]' : 'text-[#5E6778]'
                          }`}
                        >
                          / MONTH
                        </span>
                      </div>
                      {billing === 'quarterly' && (
                        <p className="mt-2 font-mono-label text-[11px] text-[#FF4D1F]">
                          {formatInr(quarterlyTotal)} BILLED QUARTERLY · SAVE{' '}
                          {formatInr((tier.monthlyPriceInr - effectiveMonthly) * 3)}
                        </p>
                      )}
                    </div>

                    <ul className="mt-7 space-y-3.5">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm">
                          <Check
                            className="w-4 h-4 text-[#FF4D1F] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className={isDark ? 'text-white/90' : 'text-[#0D1014]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9">
                    <SkewButton
                      variant={isDark ? 'primary' : 'dark'}
                      size="lg"
                      fullWidth
                      href={buildWhatsAppUrl(waMessage)}
                      target="_blank"
                    >
                      {tier.ctaText}
                    </SkewButton>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-6 font-mono-label text-[11px] text-[#5E6778]">
            {demoFootNote}
          </p>
        </div>
      </section>

      {/* FAQ BEFORE YOU JOIN (White, 2-column split) */}
      <section className="bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-black/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionTag label="MEMBERSHIP FAQ" />
            <BlurHeading className="mt-4">
              <TwoToneHeading
                lead="BEFORE "
                muted="YOU JOIN."
                className="text-3xl sm:text-5xl"
              />
            </BlurHeading>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={pricing.faqs} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
