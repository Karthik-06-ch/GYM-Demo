import { useState } from 'react';
import { SITE_CONFIG, type ResultStory } from '../site.config';
import { SafeImage } from './UiElements';

export function ResultCard({ story }: { story: ResultStory }) {
  const [revealed, setRevealed] = useState(false);

  if (story.isTextOnly) {
    return (
      <article className="group flex flex-col justify-between rounded-[16px] bg-[#151A21] text-white border border-white/10 p-6 min-h-[380px] transition-colors duration-300 hover:border-[#FF4D1F]/50">
        <div>
          <div className="flex items-center justify-between gap-2 mb-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FF4D1F] text-white font-mono-label text-[10px] font-bold">
              {story.weeks}
            </span>
            <span className="font-mono-label text-[10px] text-[#8A94A6] border border-white/15 px-2.5 py-1 rounded-full">
              {SITE_CONFIG.sampleStoryLabel}
            </span>
          </div>
          <p className="font-mono-label text-[11px] text-[#FF4D1F] mb-2">
            {story.program}
          </p>
          <h3 className="font-heading font-extrabold text-xl uppercase tracking-tight text-white mb-4">
            {story.name}
          </h3>
          <blockquote className="text-sm sm:text-[15px] leading-relaxed text-white/85 border-l-2 border-[#FF4D1F] pl-4">
            “{story.quote}”
          </blockquote>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
          {story.stats.map((stat) => (
            <span
              key={stat}
              className="font-mono-label text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-[#0D1014] text-white border border-white/10"
            >
              {stat}
            </span>
          ))}
        </div>
      </article>
    );
  }

  return (
    <article
      className="group flex flex-col rounded-[16px] bg-white border border-black/10 overflow-hidden shadow-sm transition-shadow duration-300 hover:shadow-lg"
      onClick={() => setRevealed((prev) => !prev)}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D1014] cursor-pointer">
        <SafeImage
          src={story.image || '/images/result-1.jpg'}
          alt={story.alt || story.name}
          className="w-full h-full transition-transform duration-500 group-hover:scale-105"
          style={{ objectPosition: story.cropPosition ?? 'center top' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1014]/85 via-[#0D1014]/20 to-transparent"
        />

        {/* Top badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FF4D1F] text-white font-mono-label text-[10px] font-bold">
            {story.weeks}
          </span>
          <span className="font-mono-label text-[10px] text-white bg-[#0D1014]/75 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded-full">
            {SITE_CONFIG.sampleStoryLabel}
          </span>
        </div>

        {/* Name plate at bottom when quote is hidden */}
        <div
          className={`absolute bottom-4 left-4 right-4 transition-opacity duration-300 ${
            revealed ? 'opacity-0' : 'opacity-100 group-hover:opacity-0'
          }`}
        >
          <p className="font-mono-label text-[10px] text-[#FF4D1F] font-semibold">
            {story.program}
          </p>
          <h3 className="font-heading font-extrabold text-lg uppercase text-white tracking-tight mt-0.5">
            {story.name}
          </h3>
          <p className="font-mono-label text-[10px] text-white/70 mt-1">
            Tap or hover for story
          </p>
        </div>

        {/* Glass quote box slides up on hover or tap */}
        <div
          className={`absolute inset-x-3 bottom-3 rounded-[14px] bg-[#0D1014]/75 backdrop-blur-md border border-white/20 p-4 text-white transition-all duration-300 ease-out ${
            revealed
              ? 'translate-y-0 opacity-100'
              : 'translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
          }`}
        >
          <p className="font-mono-label text-[10px] text-[#FF4D1F] mb-1">
            {story.name} · {story.program}
          </p>
          <p className="text-xs sm:text-[13px] leading-relaxed text-white/95">
            “{story.quote}”
          </p>
        </div>
      </div>

      {/* Two stat chips under card */}
      <div className="p-4 bg-white flex flex-wrap gap-2">
        {story.stats.map((stat) => (
          <span
            key={stat}
            className="font-mono-label text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-[#F2F4F8] text-[#0D1014] border border-black/10"
          >
            {stat}
          </span>
        ))}
      </div>
    </article>
  );
}
