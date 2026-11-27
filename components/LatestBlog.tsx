'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Newspaper } from 'lucide-react';
import Reveal from './animations/Reveal';

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  content: string;
  cover_image?: string | null;
  category?: string | null;
  author?: string | null;
  meta_description?: string | null;
  published_at?: string | null;
  created_at?: string | null;
}

interface LatestBlogProps {
  posts: BlogPostItem[];
  dict: {
    badge: string;
    title: string;
    subtitle: string;
    viewAll: string;
    readMore: string;
  };
  currentLang: string;
}

function stripMarkdown(md: string): string {
  if (!md) return '';
  return md
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
    .replace(/[#>*_`~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function LatestBlog({ posts, dict, currentLang }: LatestBlogProps) {
  if (!posts || posts.length === 0) return null;

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString(currentLang === 'id' ? 'id-ID' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <section id="blog" className="py-20 sm:py-28 bg-[var(--color-bg)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface-raised)] border border-[var(--color-border)] text-[var(--color-text-secondary)] text-xs font-semibold uppercase tracking-wider mb-4">
                <Newspaper className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                {dict.badge}
              </div>
              <h2 className="text-3xl sm:text-4xl font-[700] tracking-[-0.01em] text-[var(--color-text-primary)] mb-3">
                {dict.title}
              </h2>
              <p className="text-[17px] leading-[1.6] text-[var(--color-text-secondary)]">
                {dict.subtitle}
              </p>
            </div>

            <Link
              href={`/${currentLang}/blog`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-text-accent)] hover:text-white transition-colors group shrink-0"
            >
              {dict.viewAll}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, idx) => {
            const categories = post.category
              ? post.category.split(',').map((c) => c.trim()).filter(Boolean).slice(0, 2)
              : ['Blog'];
            const excerpt = post.meta_description?.trim() || stripMarkdown(post.content);
            const dateDisplay = formatDate(post.published_at || post.created_at);

            return (
              <Reveal key={post.id || post.slug} delay={idx * 0.08}>
                <Link
                  href={`/${currentLang}/blog/${post.slug}`}
                  className="group flex flex-col h-full rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
                >
                  <div className="relative w-full aspect-[16/9] bg-[var(--color-surface-raised)] border-b border-[var(--color-border-subtle)] overflow-hidden">
                    {post.cover_image ? (
                      <Image
                        src={post.cover_image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1A1A24] via-[#111118] to-[#7C3AED]/20">
                        <Newspaper className="w-10 h-10 text-[var(--color-text-muted)]/60" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col flex-1 justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {categories.map((cat) => (
                          <span
                            key={cat}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--color-primary-glow)] text-[var(--color-text-accent)] border border-[var(--color-primary)]/25"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-text-accent)] transition-colors mb-2.5 line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed line-clamp-3 mb-6">
                        {excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--color-border-subtle)] flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {dateDisplay}
                      </span>
                      <span className="inline-flex items-center font-semibold text-[var(--color-text-accent)] group-hover:text-white transition-colors">
                        {dict.readMore}
                        <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
