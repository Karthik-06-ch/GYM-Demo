import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../site.config';
import { PageMeta } from '../components/PageMeta';
import { SafeImage, SectionTag, TwoToneHeading } from '../components/UiElements';
import { BlurHeading } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';

export function JournalPage() {
  const { journal, brand } = SITE_CONFIG;
  const featured = journal.posts.find((p) => p.featured) ?? journal.posts[0];
  const gridPosts = journal.posts;

  return (
    <>
      <PageMeta
        title="Journal"
        description={`Training notes, Indian protein guides, and recovery strategies from the coaching team at ${brand.name}.`}
        path="/journal"
      />

      {/* HEADER WITH GHOST WORD (Dark) */}
      <section className="relative bg-[#0D1014] text-white pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-20 flex justify-center overflow-hidden"
        >
          <span className="font-heading font-black uppercase text-[20vw] xl:text-[260px] leading-none tracking-[-0.04em] text-white/[0.04]">
            {journal.ghostWord}
          </span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionTag label={journal.tag} dark />
          <BlurHeading immediate className="mt-4">
            <TwoToneHeading
              as="h1"
              lead={journal.headingLead}
              muted={journal.headingMuted}
              dark
              className="text-4xl sm:text-6xl lg:text-[74px]"
            />
          </BlurHeading>
          <p className="mt-4 text-base sm:text-lg text-[#8A94A6] max-w-2xl">
            Practical guides written by our Madhapur coaching floor on strength progression, home-cooked nutrition, and recovery.
          </p>
        </div>
      </section>

      {/* FEATURED POST + 3-CARD GRID (Light) */}
      <section className="bg-[#F2F4F8] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto space-y-14">
          {/* Featured Post (Large image left, text right) */}
          <Link
            to={`/journal/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 rounded-[18px] bg-white border border-black/10 overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
          >
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] bg-[#0D1014] overflow-hidden">
              <SafeImage
                src={featured.image}
                alt={featured.alt}
                eager
                className="w-full h-full lg:absolute lg:inset-0 transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FF4D1F] text-white font-mono-label text-[10px] font-bold">
                FEATURED · {featured.category}
              </span>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 font-mono-label text-[11px] text-[#5E6778]">
                  <span>{featured.readTime}</span>
                  <span>·</span>
                  <span>{featured.date}</span>
                </div>
                <h2 className="mt-4 font-heading font-black uppercase text-2xl sm:text-3xl tracking-tight text-[#0D1014] leading-tight">
                  <span className="link-underline inline">{featured.title}</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#5E6778] leading-relaxed">
                  {featured.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-black/10 flex items-center justify-between">
                <span className="font-mono-label text-[11px] font-semibold text-[#0D1014]">
                  {featured.author}
                </span>
                <span className="font-mono-label text-[11px] font-bold text-[#FF4D1F]">
                  READ ARTICLE →
                </span>
              </div>
            </div>
          </Link>

          {/* Grid of 3 Posts */}
          <div>
            <SectionTag label="ALL ARTICLES" />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {gridPosts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/journal/${post.slug}`}
                  className="group rounded-[16px] bg-white border border-black/10 overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#0D1014] overflow-hidden">
                    <SafeImage
                      src={post.image}
                      alt={post.alt}
                      className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0D1014]/85 text-white border border-white/15 font-mono-label text-[10px] font-semibold">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-mono-label text-[10px] text-[#5E6778]">
                        {post.readTime} · {post.date}
                      </p>
                      <h3 className="mt-2 font-heading font-extrabold uppercase text-lg text-[#0D1014] leading-snug">
                        <span className="link-underline inline">{post.title}</span>
                      </h3>
                      <p className="mt-3 text-sm text-[#5E6778] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between font-mono-label text-[10px]">
                      <span className="text-[#0D1014] font-semibold">{post.author}</span>
                      <span className="text-[#FF4D1F] font-bold">READ →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
