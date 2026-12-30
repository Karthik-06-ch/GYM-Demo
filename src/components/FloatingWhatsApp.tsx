import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../site.config';

export function FloatingWhatsApp({ hidden = false }: { hidden?: boolean }) {
  if (hidden) return null;

  return (
    <a
      href={buildWhatsAppUrl(SITE_CONFIG.contact.defaultWhatsAppGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Apex Pulse Fitness on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#151A21] hover:bg-[#FF4D1F] text-white border border-white/20 hover:border-[#FF4D1F] shadow-2xl px-3.5 py-3 sm:px-4 sm:py-2.5 transition-all duration-300 group"
    >
      <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#FF4D1F] group-hover:bg-[#0D1014] text-white transition-colors">
        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline font-mono-label text-[11px] font-semibold tracking-[0.12em]">
        WHATSAPP
      </span>
    </a>
  );
}
