import React, { useState } from 'react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';

export function Layout({ children }: { children: React.ReactNode }) {
  useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F4F8] text-[#0D1014]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#FF4D1F] focus:text-white focus:rounded-md font-mono-label text-xs"
      >
        Skip to main content
      </a>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp hidden={menuOpen} />
    </div>
  );
}
