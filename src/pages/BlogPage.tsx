import React, { useMemo, useState } from 'react';
import { Calendar, ChevronRight, ArrowLeft } from 'lucide-react';
import { BLOG_DATA } from '../data/blogData';
import { Link } from '../lib/router';
import { formatDateId } from '../lib/format';
import { VexaImage } from '../components/VexaImage';
import { RibbonTitle } from '../components/RibbonTitle';

export function BlogPage({ articleSlug }: { articleSlug?: string }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const activeArticle = useMemo(() => {
    if (!articleSlug) return null;
    return BLOG_DATA.find((b) => b.slug === articleSlug) || null;
  }, [articleSlug]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(BLOG_DATA.map((b) => b.category)));
    return ['Semua', ...cats];
  }, []);

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === 'Semua') return BLOG_DATA;
    return BLOG_DATA.filter((b) => b.category === selectedCategory);
  }, [selectedCategory]);

  if (articleSlug && activeArticle) {
    return (
      <div className="container relative z-10 mx-auto w-full max-w-screen-lg px-4 md:px-8 pt-6 pb-16">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="flex items-center text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
            <li className="flex items-center">
              <Link href="/" className="text-[#FF0047] font-semibold hover:underline">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 mx-1.5 text-white/60 shrink-0" />
            </li>
            <li className="flex items-center">
              <Link href="/blog" className="text-white/80 hover:text-white">
                Artikel
              </Link>
              <ChevronRight className="w-4 h-4 mx-1.5 text-white/60 shrink-0" />
            </li>
            <li className="text-white font-semibold truncate">{activeArticle.title}</li>
          </ol>
        </nav>

        <article className="rounded-2xl border-2 border-[#EC1F3E] vexa-panel p-5 sm:p-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F75A0E] hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Semua Artikel</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-white/70 mb-2">
            <span>{activeArticle.category}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDateId(activeArticle.post_date)}
            </span>
          </div>

          <h1 className="text-xl sm:text-3xl font-extrabold text-white leading-snug mb-5">
            {activeArticle.title}
          </h1>

          <div className="rounded-xl overflow-hidden mb-6 border border-white/15">
            <VexaImage
              src={activeArticle.cover_url}
              alt={activeArticle.title}
              className="w-full max-h-[420px] object-cover"
            />
          </div>

          <div
            className="text-sm sm:text-base text-white/85 vexa-rich-text"
            dangerouslySetInnerHTML={{
              __html:
                activeArticle.content ||
                '<p>Baca tips & berita game terkini bersama VexaGame.</p>',
            }}
          />
        </article>
      </div>
    );
  }

  return (
    <div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 pt-6 pb-16">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="flex items-center text-xs sm:text-sm">
          <li className="flex items-center">
            <Link href="/" className="text-[#FF0047] font-semibold hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-white/60" />
          </li>
          <li className="text-white font-semibold">Artikel</li>
        </ol>
      </nav>

      <RibbonTitle
        title="Artikel, Berita & Tips Gaming"
        variant="slim"
        iconSrc="https://vexagame.com/icon/newspaper.svg"
      />

      <div className="flex flex-wrap gap-2 mt-4 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 border-[#EC1F3E] cursor-pointer ${
              selectedCategory === cat
                ? 'vexa-btn-gradient text-white'
                : 'bg-glassy text-white/85 hover:brightness-110'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredBlogs.map((blog) => (
          <Link
            key={blog.id}
            href={`/blog/${blog.slug}`}
            className="rounded-xl bg-glassy hover-glassy border-2 border-[#EC1F3E] overflow-hidden flex flex-col group"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-black/40">
              <VexaImage
                src={blog.cover_url}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 text-[11px] text-white/60 mb-1.5">
                  <span>{blog.category}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDateId(blog.post_date)}
                  </span>
                </div>
                <h2 className="text-sm font-bold text-white line-clamp-2 leading-snug">
                  {blog.title}
                </h2>
              </div>
              <span className="text-xs font-semibold text-[#F75A0E] inline-flex items-center gap-1 mt-1">
                Baca selengkapnya
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
