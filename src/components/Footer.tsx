import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildWhatsAppUrl, SITE_CONFIG } from '../site.config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useGymOpenStatus } from '../utils/hours';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const ecgWrapRef = useRef<HTMLDivElement | null>(null);
  const ecgPathRef = useRef<SVGPathElement | null>(null);
  const ecgPulseRef = useRef<SVGPathElement | null>(null);
  const reducedMotion = useReducedMotion();
  const openStatus = useGymOpenStatus();

  useEffect(() => {
    const wrap = ecgWrapRef.current;
    const path = ecgPathRef.current;
    const pulse = ecgPulseRef.current;
    if (!wrap || !path || !pulse) return;

    const length = path.getTotalLength();
    if (reducedMotion) {
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = '0';
      pulse.style.opacity = '0';
      return;
    }

    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    const pulseLen = 180;
    pulse.style.strokeDasharray = `${pulseLen} ${length}`;
    pulse.style.strokeDashoffset = `${pulseLen}`;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 92%',
          once: true,
        },
      });

      gsap.fromTo(
        pulse,
        { strokeDashoffset: pulseLen },
        {
          strokeDashoffset: -(length + pulseLen),
          duration: 3.2,
          repeat: -1,
          ease: 'none',
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer className="bg-[#0D1014] text-white pt-16 sm:pt-20 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top tag & big two-tone tagline */}
        <div className="mb-12 sm:mb-16">
          <p className="font-mono-label text-[11px] font-semibold text-[#FF4D1F] mb-4">
            {SITE_CONFIG.brand.footerEstTag}
          </p>
          <h2 className="font-heading font-black uppercase tracking-[-0.03em] leading-[0.95] text-3xl sm:text-5xl lg:text-6xl max-w-4xl">
            <span className="text-white">{SITE_CONFIG.brand.footerTaglineLead}</span>
            <span className="text-[#8A94A6]">{SITE_CONFIG.brand.footerTaglineMuted}</span>
          </h2>
        </div>

        {/* Three columns: EXPLORE, SOCIAL, CONTACT */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          {/* EXPLORE */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-label text-[11px] font-semibold text-[#8A94A6] mb-4">
              EXPLORE
            </h3>
            <ul className="space-y-2.5">
              {SITE_CONFIG.footer.exploreLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm sm:text-[15px] font-medium text-white/85 hover:text-[#FF4D1F] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-label text-[11px] font-semibold text-[#8A94A6] mb-4">
              SOCIAL
            </h3>
            <ul className="space-y-2.5">
              {SITE_CONFIG.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-[15px] font-medium text-white/85 hover:text-[#FF4D1F] transition-colors inline-flex items-center gap-2"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#8A94A6]">
                      {item.handle}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={buildWhatsAppUrl(SITE_CONFIG.contact.defaultWhatsAppGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-[15px] font-medium text-white/85 hover:text-[#FF4D1F] transition-colors"
                >
                  WhatsApp Direct
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT with hours */}
          <div className="sm:col-span-2 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="font-mono-label text-[11px] font-semibold text-[#8A94A6]">
                CONTACT & HOURS
              </h3>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-label text-[10px] font-semibold border ${
                  openStatus.isOpen
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-white/5 text-[#8A94A6] border-white/15'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    openStatus.isOpen ? 'bg-emerald-400' : 'bg-[#8A94A6]'
                  }`}
                  aria-hidden="true"
                />
                {openStatus.label} · {openStatus.istTimeDisplay}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-white/85">
              <div className="space-y-2">
                <p className="leading-relaxed text-white/90">
                  {SITE_CONFIG.contact.address}
                </p>
                <p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF4D1F] transition-colors font-mono text-xs"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="hover:text-[#FF4D1F] transition-colors font-mono text-xs text-[#8A94A6]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
              </div>

              <div className="space-y-2 rounded-[14px] bg-[#151A21] border border-white/10 p-4">
                {SITE_CONFIG.contact.hoursLines.map((h) => (
                  <div key={h.label} className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono-label text-[#8A94A6]">{h.label}</span>
                    <span className="font-medium text-white">{h.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Thin line with orange ECG heartbeat pulse that draws itself on scroll + traveling pulse */}
        <div ref={ecgWrapRef} className="relative py-4" aria-hidden="true">
          <svg
            viewBox="0 0 1200 72"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-12 sm:h-16"
          >
            <path
              d="M0 40 L200 40 L212 28 L222 50 L232 20 L242 56 L252 34 L260 40 L480 40 L495 40 L506 24 L518 54 L530 10 L544 64 L556 30 L566 40 L780 40 L792 26 L804 52 L814 18 L826 58 L836 32 L846 40 L1200 40"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={ecgPathRef}
              d="M0 40 L200 40 L212 28 L222 50 L232 20 L242 56 L252 34 L260 40 L480 40 L495 40 L506 24 L518 54 L530 10 L544 64 L556 30 L566 40 L780 40 L792 26 L804 52 L814 18 L826 58 L836 32 L846 40 L1200 40"
              stroke="rgba(255,77,31,0.45)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={ecgPulseRef}
              d="M0 40 L200 40 L212 28 L222 50 L232 20 L242 56 L252 34 L260 40 L480 40 L495 40 L506 24 L518 54 L530 10 L544 64 L556 30 L566 40 L780 40 L792 26 L804 52 L814 18 L826 58 L836 32 L846 40 L1200 40"
              stroke="#FF4D1F"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Giant cropped wordmark in white-to-slate vertical gradient */}
      <div className="w-full overflow-hidden select-none pt-2" aria-hidden="true">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6">
          <p className="font-heading font-black uppercase text-center tracking-[-0.045em] leading-[0.78] text-[10.6vw] xl:text-[148px] whitespace-nowrap bg-gradient-to-b from-white via-white/75 to-[#151A21]/10 bg-clip-text text-transparent -mb-[0.14em]">
            {SITE_CONFIG.brand.shortWordmark}
          </p>
        </div>
      </div>

      {/* Legal row */}
      <div className="border-t border-white/10 bg-[#0D1014] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-20 sm:py-5 sm:pr-40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8A94A6]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.brand.name}. All rights reserved.
            </span>
            {SITE_CONFIG.demoMode && (
              <span className="font-mono-label text-[10px] text-[#FF4D1F] border border-[#FF4D1F]/30 bg-[#FF4D1F]/10 px-2.5 py-0.5 rounded-full">
                {SITE_CONFIG.demoBannerText}
              </span>
            )}
          </div>
          <div className="flex items-center gap-5 font-mono-label text-[10px]">
            {SITE_CONFIG.footer.legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
