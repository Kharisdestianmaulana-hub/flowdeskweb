'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import Reveal from './animations/Reveal';

export interface ChangelogItem {
  id: string;
  version: string;
  title: string;
  content: string;
  published_at: string;
}

interface LatestChangelogsProps {
  releases: ChangelogItem[];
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

export default function LatestChangelogs({ releases, dict, currentLang }: LatestChangelogsProps) {
  if (!releases || releases.length === 0) return null;

  const formatDate = (dateStr: string) => {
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
    <section id="devlog" className="py-20 sm:py-28 bg-[var(--color-surface)] border-y border-[var(--color-border-subtle)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary-glow)] border border-[var(--color-primary)]/30 text-[var(--color-text-accent)] text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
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
              href={`/${currentLang}/changelog`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-text-accent)] hover:text-white transition-colors group shrink-0"
            >
              {dict.viewAll}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {releases.map((item, idx) => {
            const excerpt = stripMarkdown(item.content);
            return (
              <Reveal key={item.id || item.version} delay={idx * 0.08}>
                <Link
                  href={`/${currentLang}/changelog/${encodeURIComponent(item.version)}`}
                  className="group flex flex-col justify-between h-full p-6 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--color-primary-glow)] text-[var(--color-text-accent)] border border-[var(--color-primary)]/30">
                        {item.version}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(item.published_at)}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-text-accent)] transition-colors mb-2.5 line-clamp-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed line-clamp-3 mb-6">
                      {excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-border-subtle)] flex items-center text-xs font-semibold text-[var(--color-text-accent)] group-hover:text-white transition-colors">
                    {dict.readMore}
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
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
