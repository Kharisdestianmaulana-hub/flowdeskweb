import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SocialProof from '@/components/SocialProof';
import Features from '@/components/Features';
import WhyFlowDesk from '@/components/WhyFlowDesk';
import PlatformDownload from '@/components/PlatformDownload';
import LatestChangelogs from '@/components/LatestChangelogs';
import LatestBlog from '@/components/LatestBlog';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import UseCases from '@/components/UseCases';
import FAQ from '@/components/FAQ';
import Contributors from '@/components/Contributors';

import { getRepoInfo, getLatestRelease, getContributors, getTotalDownloads } from '@/lib/github';
import { getDictionary } from '@/lib/dictionary';
import { queryD1 } from '@/lib/db';

export const revalidate = 0;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as 'en' | 'id';
  const dict = await getDictionary(lang);
  const [repoInfo, latestRelease, contributors, totalDownloads, rawFaq, latestChangelogs, latestPosts] = await Promise.all([
    getRepoInfo(),
    getLatestRelease(),
    getContributors(),
    getTotalDownloads(),
    queryD1('SELECT * FROM faq ORDER BY order_num ASC').catch(() => []),
    queryD1("SELECT id, version, title, content, published_at FROM changelogs WHERE status = 'published' ORDER BY published_at DESC LIMIT 3").catch(() => []),
    queryD1("SELECT id, slug, title, content, cover_image, category, author, meta_description, published_at, created_at FROM posts WHERE status = 'published' AND datetime(published_at) <= datetime('now') ORDER BY COALESCE(published_at, created_at) DESC LIMIT 3").catch(() => []),
  ]);

  // Format FAQ based on language
  const faqQuestions = (rawFaq || []).map((f: any) => ({
    q: lang === 'id' ? f.question_id : f.question_en,
    a: lang === 'id' ? f.answer_id : f.answer_en,
  }));

  return (
    <main className="min-h-screen flex flex-col bg-[var(--color-bg)] relative">
      {/* Banner moved to layout.tsx */}

      <Navbar stars={repoInfo.stargazers_count} repoUrl={repoInfo.html_url} dict={dict.navbar} currentLang={lang} />
      
      <Hero 
        stars={repoInfo.stargazers_count} 
        version={latestRelease.tag_name} 
        releaseName={latestRelease.name}
        repoUrl={repoInfo.html_url} 
        assets={latestRelease.assets} 
        dict={dict.hero}
        totalDownloads={totalDownloads}
        currentLang={lang}
      />
      
      <SocialProof dict={dict.socialProof} />
      
      <Features dict={dict.features} />

      <UseCases dict={dict.useCases} />
      
      <WhyFlowDesk dict={dict.whyFlowDesk} />
      
      <PlatformDownload 
        assets={latestRelease.assets} 
        version={latestRelease.tag_name} 
        dict={dict.download}
        totalDownloads={totalDownloads}
      />
      
      <LatestChangelogs releases={latestChangelogs || []} dict={dict.latestChangelogs} currentLang={lang} />

      <LatestBlog posts={latestPosts || []} dict={dict.latestBlog} currentLang={lang} />
      
      <FAQ dict={dict.faq} questions={faqQuestions} />

      <Contributors contributors={contributors} lang={lang} />

      <CTASection assets={latestRelease.assets} dict={dict.cta} />

      <Footer repoUrl={repoInfo.html_url} dict={dict.footer} currentLang={lang} />
    </main>
  );
}
