import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../site.config';
import { LogoMark, SkewButton } from './UiElements';

export function Navbar({
  menuOpen,
  setMenuOpen,
}: {
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 z-50 transition-all duration-300 px-3 sm:px-6 ${
          scrolled ? 'top-2.5' : 'top-4 sm:top-5'
        }`}
      >
        <div
          className={`mx-auto rounded-full border transition-all duration-300 flex items-center justify-between gap-3 ${
            scrolled
              ? 'max-w-[1220px] bg-[#0D1014]/90 backdrop-blur-xl border-white/15 py-2 px-4 sm:px-5 shadow-2xl'
              : 'max-w-7xl bg-[#0D1014]/75 backdrop-blur-md border-white/10 py-2.5 px-4 sm:px-6 shadow-lg'
          }`}
        >
          {/* Left: Logo mark + wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 shrink-0 group focus-visible:outline-offset-4 rounded-full"
          >
            <LogoMark className="w-6 h-5 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-heading font-black text-white text-sm sm:text-base tracking-[-0.02em] uppercase">
              {SITE_CONFIG.brand.shortWordmark}
            </span>
          </Link>

          {/* Center nav (desktop lg+) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {SITE_CONFIG.nav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-2.5 xl:px-3 py-1.5 rounded-full font-mono-label text-[11px] font-semibold tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'text-[#FF4D1F]'
                      : 'text-white/85 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Status pill + Join Now + Mobile Menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D1F] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4D1F]" />
              </span>
              <span className="font-mono-label text-[10px] font-semibold text-white/85">
                {SITE_CONFIG.header.statusTag}
              </span>
            </div>

            <div className="hidden sm:block">
              <SkewButton
                variant="primary"
                size="sm"
                href={buildWhatsAppUrl(SITE_CONFIG.contact.defaultWhatsAppGreeting)}
                target="_blank"
              >
                {SITE_CONFIG.header.ctaLabel}
              </SkewButton>
            </div>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 font-mono-label text-[11px] font-semibold cursor-pointer transition-colors"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>{SITE_CONFIG.header.mobileMenuLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen dark mobile overlay */}
      {menuOpen && (
        <div
          id="mobile-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#0D1014] text-white flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2.5"
            >
              <LogoMark className="w-6 h-5" />
              <span className="font-heading font-black text-base uppercase tracking-tight">
                {SITE_CONFIG.brand.shortWordmark}
              </span>
            </Link>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 font-mono-label text-[11px] font-semibold cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{SITE_CONFIG.header.mobileCloseLabel}</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="my-10 flex flex-col gap-3">
            {SITE_CONFIG.nav.map((item, idx) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `group flex items-baseline gap-4 py-1.5 font-heading font-black uppercase text-3xl sm:text-5xl tracking-[-0.03em] transition-colors ${
                    isActive ? 'text-[#FF4D1F]' : 'text-white hover:text-[#FF4D1F]'
                  }`
                }
              >
                <span className="font-mono-label text-xs text-[#8A94A6] font-semibold">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FF4D1F]" aria-hidden="true" />
              <span className="font-mono-label text-[11px] text-[#8A94A6]">
                {SITE_CONFIG.header.statusTag}
              </span>
            </div>

            <SkewButton
              variant="primary"
              size="md"
              href={buildWhatsAppUrl(SITE_CONFIG.contact.defaultWhatsAppGreeting)}
              target="_blank"
            >
              {SITE_CONFIG.header.ctaLabel} ON WHATSAPP
            </SkewButton>
          </div>
        </div>
      )}
    </>
  );
}
