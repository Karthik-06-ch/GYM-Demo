import { buildWhatsAppUrl, SITE_CONFIG } from '../site.config';
import { SafeImage, SkewButton } from './UiElements';

export function CtaBanner() {
  const { ctaBanner, contact } = SITE_CONFIG;
  const marqueeItems = Array.from({ length: 10 }, (_, i) => (
    <span key={i} className="inline-flex items-center shrink-0">
      <span className="font-mono-label text-[11px] font-semibold tracking-[0.18em] px-5">
        {ctaBanner.marquee}
      </span>
      <span className="text-[#FF4D1F] font-bold" aria-hidden="true">
        ●
      </span>
    </span>
  ));

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#F2F4F8]">
      <div className="max-w-7xl mx-auto rounded-[20px] bg-[#FF4D1F] text-white overflow-hidden shadow-xl relative">
        {/* Top thin black marquee strip */}
        <div className="bg-[#0D1014] text-white py-2.5 overflow-hidden border-b border-white/10">
          <div className="animate-marquee-slow">
            <div className="flex items-center shrink-0">{marqueeItems}</div>
            <div className="flex items-center shrink-0" aria-hidden="true">
              {marqueeItems}
            </div>
          </div>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[400px]">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] font-bold text-[#0D1014] mb-4">
                <span className="inline-block -skew-x-12 font-black" aria-hidden="true">
                  /
                </span>
                <span>{ctaBanner.tag}</span>
              </div>
              <h2 className="font-heading font-black uppercase tracking-[-0.03em] leading-[0.94] text-3xl sm:text-5xl lg:text-[54px]">
                <span className="text-white">{ctaBanner.headingLead}</span>
                <span className="text-[#0D1014]">{ctaBanner.headingDark}</span>
              </h2>
              <p className="mt-5 text-white/95 text-sm sm:text-base max-w-xl leading-relaxed">
                {ctaBanner.body}
              </p>
            </div>

            <div className="mt-8">
              <SkewButton
                variant="dark"
                size="lg"
                href={buildWhatsAppUrl(contact.defaultWhatsAppGreeting)}
                target="_blank"
              >
                {ctaBanner.buttonLabel}
              </SkewButton>
            </div>
          </div>

          {/* Right diagonal-cut black & white boxing photo */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full">
            <div
              className="w-full h-full lg:absolute lg:inset-0 overflow-hidden bg-[#0D1014] lg:[clip-path:polygon(12%_0%,100%_0%,100%_100%,0%_100%)]"
            >
              <SafeImage
                src={ctaBanner.image}
                alt={ctaBanner.alt}
                className="w-full h-full grayscale contrast-125"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0D1014]/50 via-transparent to-[#0D1014]/30"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
