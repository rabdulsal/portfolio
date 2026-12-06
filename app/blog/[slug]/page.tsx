import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Playfair_Display } from 'next/font/google';
import BlogShell from '@/components/custom/BlogShell';
import BlogConceptCarousel from '@/components/custom/BlogConceptCarousel';
import { Markdown } from '@/lib/markdown';
import {
  SITE_URL, absoluteImage, formatDate, getAllPosts, getPost, postUrl,
} from '@/lib/blog';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

// Slugs render on demand in every environment and the result is cached for
// 5 minutes (ISR), so a sheet-driven post goes live shortly after its sheet
// status flips to published, with no deploy. Drafts still 404 in production —
// getPost() only sees published posts there.
export const dynamicParams = true;
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  const image = absoluteImage(post.socialImage) || absoluteImage(post.featuredImage);
  return {
    title: `${post.title} | Rashad Salaam`,
    description: post.excerpt,
    keywords: post.seoKeywords,
    authors: [{ name: post.author }],
    alternates: { canonical: postUrl(post.slug) },
    robots: post.status === 'draft' ? { index: false, follow: false } : undefined,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url: postUrl(post.slug),
      publishedTime: post.publishedAt || undefined,
      authors: [post.author],
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: post.title,
      description: post.excerpt,
      images: image ? [image] : undefined,
    },
  };
}

// Global closing footer for published posts. Blurbs rotate across posts:
// the pick is a stable hash of the slug, so a given post always shows the
// same blurb while the set as a whole rotates. Add a blurb here to extend
// the rotation; there is one place to change the wording later.
const FOOTER_CTAS = [
  {
    label: 'Free guide',
    title: 'When customers ask AI who to hire',
    body: 'AI search answers the question before your website gets a click. This short guide covers what changed, the four-step loop, and a weekly checklist to get picked.',
    href: '/aeo',
    linkText: 'Get the free guide →',
  },
  {
    label: 'Free discovery call',
    title: 'Start with a free 30-minute call',
    body: 'Web design, AI consulting, and search optimization for small practices. Tell me what takes up too much of your day. Before we talk, I run a free Web Presence Assessment, so we start from how you actually show up on Google and in AI answers. You leave with a plan, and one clear first step for your back office.',
    href: '/book',
    linkText: 'Book a free call →',
  },
];

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const cta =
    FOOTER_CTAS[
      post.slug.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % FOOTER_CTAS.length
    ];

  const image = absoluteImage(post.featuredImage);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt || undefined,
    author: { '@type': 'Person', name: post.author, url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Salaam Solutions LLC', url: SITE_URL },
    mainEntityOfPage: postUrl(post.slug),
    image: image ? [image] : undefined,
    keywords: post.seoKeywords || undefined,
  };

  return (
    <BlogShell>
      <article className="max-w-6xl mx-auto px-6 pt-12">
        <Link
          href="/blog/"
          className="font-mono text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground"
        >
          ← All posts
        </Link>

        <p className="mt-10 font-mono text-[11px] tracking-widest uppercase text-orange">
          {post.series ? `${post.series}${post.seriesNumber ? ` · No. ${post.seriesNumber}` : ''}` : 'Blog'}
          {post.status === 'draft' && ' · DRAFT (dev only)'}
        </p>
        <h1 style={serif} className="mt-3 text-3xl md:text-5xl font-semibold leading-tight">
          {post.title}
        </h1>
        <p className="mt-5 font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
          {post.author} · {formatDate(post.publishedAt)} · {post.readMinutes} min read
        </p>

        {post.slug === 'why-i-rebuilt-my-website' ? (
          <BlogConceptCarousel />
        ) : image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.featuredImage}
            alt=""
            className="mt-10 w-full rounded-none border border-foreground/10"
          />
        ) : null}

        <div className="mt-10 max-w-3xl">
          <Markdown source={post.body} />
        </div>

        {post.status === 'published' && (
          <aside className="mt-14 mb-4 border-t border-foreground/10 pt-8">
            <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
              {cta.label}
            </p>
            <h2 style={serif} className="mt-3 text-2xl font-semibold">
              {cta.title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{cta.body}</p>
            {cta.href.startsWith('http') ? (
              <a
                href={cta.href}
                className="mt-5 inline-block font-mono text-xs tracking-widest uppercase text-orange hover:text-foreground"
              >
                {cta.linkText}
              </a>
            ) : (
              <Link
                href={cta.href}
                className="mt-5 inline-block font-mono text-xs tracking-widest uppercase text-orange hover:text-foreground"
              >
                {cta.linkText}
              </Link>
            )}
          </aside>
        )}
      </article>

      {/* "<" escaped so post text can never close the script tag */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </BlogShell>
  );
}
