import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../site.config';
import { PageMeta } from '../components/PageMeta';
import { SafeImage, SectionTag } from '../components/UiElements';
import { CtaBanner } from '../components/CtaBanner';

export function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { journal, brand } = SITE_CONFIG;
  const post = journal.posts.find((p) => p.slug === slug) ?? journal.posts[0];
  const otherPosts = journal.posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <PageMeta
        title={post.title}
        description={post.excerpt}
        path={`/journal/${post.slug}`}
      />

      <article>
        {/* Dark Article Header */}
        <section className="bg-[#0D1014] text-white pt-36 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-10">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 font-mono-label text-[11px] text-[#8A94A6] hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#FF4D1F]" aria-hidden="true" />
              <span>BACK TO JOURNAL</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <SectionTag label={post.category} dark />
              <span className="font-mono-label text-[11px] text-[#8A94A6]">
                · {post.readTime} · {post.date}
              </span>
            </div>

            <h1 className="mt-4 font-heading font-black uppercase tracking-[-0.03em] leading-[0.98] text-3xl sm:text-5xl text-white">
              {post.title}
            </h1>

            <p className="mt-4 font-mono-label text-xs text-[#FF4D1F]">
              BY {post.author.toUpperCase()} · {brand.name.toUpperCase()}
            </p>
          </div>
        </section>

        {/* Article Body (Light) */}
        <section className="bg-[#F2F4F8] py-14 sm:py-20 px-4 sm:px-6 lg:px-10">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-[18px] overflow-hidden aspect-[16/9] bg-[#0D1014] shadow-lg mb-10">
              <SafeImage src={post.image} alt={post.alt} eager className="w-full h-full" />
            </div>

            <div className="rounded-[18px] bg-white border border-black/10 p-7 sm:p-12 space-y-6">
              <p className="text-lg sm:text-xl font-medium text-[#0D1014] leading-relaxed border-l-4 border-[#FF4D1F] pl-5">
                {post.excerpt}
              </p>

              <div className="space-y-5 text-base text-[#363E4A] leading-relaxed">
                {post.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* More Articles */}
            <div className="mt-14">
              <SectionTag label="MORE FROM THE JOURNAL" />
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/journal/${other.slug}`}
                    className="group rounded-[16px] bg-white border border-black/10 p-6 hover:border-[#FF4D1F]/50 transition-colors"
                  >
                    <p className="font-mono-label text-[10px] text-[#FF4D1F]">
                      {other.category} · {other.readTime}
                    </p>
                    <h2 className="mt-2 font-heading font-extrabold uppercase text-lg text-[#0D1014]">
                      <span className="link-underline inline">{other.title}</span>
                    </h2>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>

      <CtaBanner />
    </>
  );
}
