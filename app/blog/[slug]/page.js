import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import SiteHeader from '../../site-header';
import articles from '../../../content/articles/index.json';
import GuideMarkdown, { headingId } from '../_components/guide-markdown';
import '../guide.css';

const posts = articles.filter(post => post.published && post.path?.startsWith('/blog/'));
const siteUrl = process.env.SITE_URL || 'https://www.sayanpaul.in';
export const dynamicParams = false;
export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }
const findPost = slug => posts.find(post => post.slug === slug);

export async function generateMetadata({ params }) {
  const post = findPost((await params).slug);
  if (!post) return {};
  const { title, description, keywords } = post;
  const image = { url: post.image, width: 1200, height: 630, alt: 'Get Found. Get Called. Get Hired. For 2027 batch freshers, by Sayan Paul.' };
  return {
    title, description, keywords, authors: [{ name: 'Sayan Paul', url: 'https://sayanpaul.in' }],
    alternates: { canonical: post.path },
    openGraph: { title, description, url: post.path, type: 'article', locale: 'en_IN', publishedTime: post.date + 'T00:00:00+05:30', modifiedTime: post.updated + 'T00:00:00+05:30', authors: ['https://sayanpaul.in'], images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image], creator: '@imsayanpaul' },
  };
}

export default async function BlogPost({ params }) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const body = fs.readFileSync(path.join(process.cwd(), 'content/articles', post.slug + '.md'), 'utf8');
  const toc = [...body.matchAll(/^## (.+)$/gm)].map(([, title]) => ({ title, id: headingId(title) }));
  const minutes = Math.ceil(body.split(/\s+/).length / 220);
  const url = siteUrl + post.path;
  const dateLabel = value => new Date(value + 'T00:00:00+05:30').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const schema = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': url + '#article', headline: post.title, description: post.description, author: { '@type': 'Person', name: 'Sayan Paul', url: 'https://sayanpaul.in' }, datePublished: post.date + 'T00:00:00+05:30', dateModified: post.updated + 'T00:00:00+05:30', image: [siteUrl + post.image], mainEntityOfPage: { '@type': 'WebPage', '@id': url }, url, inLanguage: 'en-IN', keywords: post.keywords },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl }, { '@type': 'ListItem', position: 2, name: 'Blog', item: siteUrl + '/blog' }, { '@type': 'ListItem', position: 3, name: post.title, item: url }] },
  ];
  return <><a className="skip" href="#guide-main">Skip to guide</a><div className="topline"><span>NOTES FROM THE WORKBENCH</span><span>BY SAYAN PAUL</span></div><SiteHeader activePage="writing" prefetch={false} />
    <main id="guide-main" className="wrap guide-page" lang="en-IN">
      <nav className="guide-breadcrumb mono" aria-label="Breadcrumb"><Link prefetch={false} href="/">Home</Link><span aria-hidden="true">/</span><Link prefetch={false} href="/blog">Blog</Link><span aria-hidden="true">/</span><span aria-current="page">2027 fresher guide</span></nav>
      <article>
        <header className="guide-header">
          <p className="mono guide-kicker">2027 FRESHERS JOB SEARCH GUIDE</p>
          <h1>{post.title}</h1>
          <p className="guide-deck">How recruiters actually search for candidates, how to rank higher on Naukri and LinkedIn, and how to prepare for the interview that follows.</p>
          <div className="guide-byline"><Link prefetch={false} href="/about">Sayan Paul</Link><span>Published <time dateTime={post.date}>{dateLabel(post.date)}</time></span><span>Last updated <time dateTime={post.updated}>{dateLabel(post.updated)}</time></span><span>{minutes} min read</span></div>
          <a className="button dark guide-download" href={post.pdf} download>Download the PDF <span aria-hidden="true">↓</span></a>
          <Image className="guide-cover" src="/guides/get-found-get-hired-2027-cover.webp" loading="eager" fetchPriority="high" alt="Get Found. Get Called. Get Hired. A practical guide for 2027 batch freshers by Sayan Paul, on a dark navy cover." width={1200} height={630} sizes="(max-width: 800px) 100vw, 900px" />
          <p className="guide-cover-note">Full stack developer, Kolkata · <Link prefetch={false} href="/">sayanpaul.in</Link><br />Written from my own job hunt, November 2026</p>
        </header>
        <div className="guide-layout">
          <nav className="guide-toc" aria-label="Table of contents"><p className="mono">IN THIS GUIDE</p><ol>{toc.map(item => <li key={item.id}><a href={'#' + item.id}>{item.title}</a></li>)}</ol></nav>
          <div className="guide-content"><GuideMarkdown>{body}</GuideMarkdown><div className="guide-end"><p>Get Found. Get Called. Get Hired.</p><a className="button dark guide-download" href={post.pdf} download>Download the PDF <span aria-hidden="true">↓</span></a><Link prefetch={false} href="/blog">Back to the blog ↗</Link></div></div>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </main><footer className="wrap mono"><span>© 2026 Sayan Paul</span><Link prefetch={false} href="/#work">Explore my projects ↗</Link><Link prefetch={false} href="/blog">More writing ↗</Link></footer></>;
}
