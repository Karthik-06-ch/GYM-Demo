import React, { useState } from 'react';
import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../site.config';
import { PageMeta } from '../components/PageMeta';
import { SectionTag, SkewButton, TwoToneHeading } from '../components/UiElements';
import { BlurHeading } from '../components/MotionPrimitives';
import { useGymOpenStatus } from '../utils/hours';

export function ContactPage() {
  const { contactPage, contact, brand } = SITE_CONFIG;
  const openStatus = useGymOpenStatus();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState<string>(contactPage.goals[0]);
  const [preferredTime, setPreferredTime] = useState<string>(contactPage.preferredTimes[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hi ${brand.name}!`,
      `Name: ${name.trim() || 'Prospective Member'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Primary Goal: ${goal}`,
      `Preferred Time: ${preferredTime}`,
      'I would like to schedule a visit / trial session.',
    ].join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageMeta
        title="Contact"
        description={`Visit ${brand.name} at Madhapur, Hyderabad or message us on WhatsApp to book a free trial session.`}
        path="/contact"
      />

      {/* DARK HEADER */}
      <section className="bg-[#0D1014] text-white pt-36 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <SectionTag label={contactPage.tag} dark />
          <BlurHeading immediate className="mt-4">
            <TwoToneHeading
              as="h1"
              lead={contactPage.headingLead}
              muted={contactPage.headingMuted}
              dark
              className="text-4xl sm:text-6xl lg:text-[74px]"
            />
          </BlurHeading>
          <p className="mt-4 text-base sm:text-lg text-[#8A94A6] max-w-2xl">
            {contactPage.subline}
          </p>
        </div>
      </section>

      {/* TWO COLUMNS: WHATSAPP FORM + INFO CARD (Light) */}
      <section className="bg-[#F2F4F8] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* WhatsApp Form */}
          <div className="lg:col-span-7 rounded-[18px] bg-white border border-black/10 p-6 sm:p-10 shadow-sm">
            <SectionTag label="BOOK VIA WHATSAPP" />
            <h2 className="mt-3 font-heading font-black uppercase text-2xl sm:text-3xl text-[#0D1014]">
              SEND YOUR TRAINING INQUIRY
            </h2>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-label text-[11px] font-semibold text-[#0D1014] mb-2"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik Sharma"
                    className="w-full rounded-xl bg-[#F2F4F8] border border-black/15 px-4 py-3 text-sm text-[#0D1014] placeholder:text-[#5E6778] focus:border-[#FF4D1F] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono-label text-[11px] font-semibold text-[#0D1014] mb-2"
                  >
                    PHONE NUMBER
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl bg-[#F2F4F8] border border-black/15 px-4 py-3 text-sm text-[#0D1014] placeholder:text-[#5E6778] focus:border-[#FF4D1F] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-goal"
                    className="block font-mono-label text-[11px] font-semibold text-[#0D1014] mb-2"
                  >
                    PRIMARY GOAL
                  </label>
                  <select
                    id="contact-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full rounded-xl bg-[#F2F4F8] border border-black/15 px-4 py-3 text-sm text-[#0D1014] focus:border-[#FF4D1F] focus:bg-white transition-colors"
                  >
                    {contactPage.goals.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-time"
                    className="block font-mono-label text-[11px] font-semibold text-[#0D1014] mb-2"
                  >
                    PREFERRED TRAINING TIME
                  </label>
                  <select
                    id="contact-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full rounded-xl bg-[#F2F4F8] border border-black/15 px-4 py-3 text-sm text-[#0D1014] focus:border-[#FF4D1F] focus:bg-white transition-colors"
                  >
                    {contactPage.preferredTimes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <SkewButton type="submit" variant="primary" size="lg">
                  OPEN IN WHATSAPP
                </SkewButton>
              </div>
            </form>
          </div>

          {/* Info Card (Dark) */}
          <div className="lg:col-span-5 rounded-[18px] bg-[#0D1014] text-white border border-white/10 p-6 sm:p-9 space-y-7 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <SectionTag label="MADHAPUR STUDIO" dark />
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-label text-[10px] font-semibold border ${
                  openStatus.isOpen
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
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

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#FF4D1F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-mono-label text-[10px] text-[#8A94A6] mb-1">ADDRESS</p>
                  <p className="text-white/90 leading-relaxed">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#FF4D1F] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="w-full">
                  <p className="font-mono-label text-[10px] text-[#8A94A6] mb-1.5">HOURS</p>
                  <div className="space-y-1.5">
                    {contact.hoursLines.map((h) => (
                      <div key={h.label} className="flex justify-between gap-3">
                        <span className="text-[#8A94A6]">{h.label}</span>
                        <span className="font-medium text-white">{h.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#FF4D1F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-mono-label text-[10px] text-[#8A94A6] mb-1">
                    PHONE / WHATSAPP
                  </p>
                  <a
                    href={buildWhatsAppUrl(contact.defaultWhatsAppGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#FF4D1F] transition-colors font-mono"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#FF4D1F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-mono-label text-[10px] text-[#8A94A6] mb-1">EMAIL</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-white hover:text-[#FF4D1F] transition-colors font-mono"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Map + Get directions */}
        <div className="max-w-7xl mx-auto mt-10 rounded-[18px] bg-white border border-black/10 overflow-hidden shadow-sm">
          <div className="p-5 sm:p-6 border-b border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono-label text-[10px] text-[#5E6778]">LOCATION MAP</p>
              <p className="font-heading font-bold uppercase text-lg text-[#0D1014] mt-0.5">
                IMAGE GARDENS ROAD · MADHAPUR
              </p>
            </div>
            <SkewButton
              variant="dark"
              size="sm"
              href={contact.directionsUrl}
              target="_blank"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GET DIRECTIONS</span>
            </SkewButton>
          </div>
          <div className="w-full h-[340px] sm:h-[420px] bg-[#151A21]">
            <iframe
              title={`${brand.name} Location Map`}
              src={contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
