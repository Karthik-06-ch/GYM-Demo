import { SITE_CONFIG } from '../site.config';
import { PageMeta } from '../components/PageMeta';
import { SectionTag, TwoToneHeading } from '../components/UiElements';
import { BlurHeading, CountUpStat, ParallaxImage } from '../components/MotionPrimitives';
import { ResultCard } from '../components/ResultCard';
import { CtaBanner } from '../components/CtaBanner';

export function ResultsPage() {
  const { resultsPage, results, home, brand } = SITE_CONFIG;

  return (
    <>
      <PageMeta
        title="Results"
        description={`Member transformation stories and training outcomes at ${brand.name} in Madhapur, Hyderabad.`}
        path="/results"
      />

      {/* HERO WITH GHOST WORD + 4 MONO TAGS + 3 STAT BLOCKS (Dark) */}
      <section className="relative bg-[#0D1014] text-white pt-36 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0">
          <ParallaxImage
            src={resultsPage.heroImage}
            alt={resultsPage.heroAlt}
            eager
            className="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0D1014]/85 via-[#0D1014]/80 to-[#0D1014]"
          />
        </div>

        {/* Ghost background word */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-24 flex justify-center overflow-hidden"
        >
          <span className="font-heading font-black uppercase text-[20vw] xl:text-[260px] leading-none tracking-[-0.04em] text-white/[0.05]">
            {resultsPage.ghostWord}
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionTag label="PROVEN OUTCOMES" dark />
          <BlurHeading immediate className="mt-4">
            <TwoToneHeading
              as="h1"
              lead="MEASURABLE "
              muted="PROGRESS."
              dark
              className="text-4xl sm:text-6xl lg:text-[74px]"
            />
          </BlurHeading>

          {/* 4 mono tags */}
          <div className="mt-8 flex flex-wrap gap-3">
            {resultsPage.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-[#151A21]/90 border border-white/15 font-mono-label text-[11px] font-semibold text-white/90"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 3 stat blocks with count-up */}
          <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-white/15">
            {resultsPage.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'}
              >
                <CountUpStat
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  label={stat.label}
                  decimals={stat.decimals}
                  dark
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIX MEMBER CARDS (Light) */}
      <section className="bg-[#F2F4F8] py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <SectionTag label={home.resultsSection.tag} />
              <BlurHeading className="mt-4">
                <TwoToneHeading
                  lead={home.resultsSection.headingLead}
                  muted={home.resultsSection.headingMuted}
                  className="text-3xl sm:text-5xl lg:text-[54px]"
                />
              </BlurHeading>
            </div>
            <span className="font-mono-label text-[11px] text-[#5E6778]">
              DEMO MEMBER OUTCOMES · TAP OR HOVER TO READ
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((story) => (
              <ResultCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
