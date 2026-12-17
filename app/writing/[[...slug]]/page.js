import fs from 'node:fs';
import path from 'node:path';
import { notFound } from 'next/navigation';
import SiteHeader from '../../site-header';
import Markdown from '../_components/markdown';
import WritingCollection from '../_components/collection';
import articles from '../../../content/articles/index.json';
import '../_components/study.css';
import 'katex/dist/katex.min.css';

const published = articles.filter(article => article.published === true);
const writingPosts = published.filter(article => !article.path);
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, { slug: ['articles'] }, ...writingPosts.map(article => ({ slug: [article.slug] }))];
}

function resolveArticle(slug) {
  if (!slug.length || (slug.length === 1 && slug[0] === 'articles')) return null;
  const article = slug.length === 1 && writingPosts.find(item => item.slug === slug[0]);
  if (!article || !/^[a-z0-9-]+$/.test(article.slug)) notFound();
  return article;
}

export async function generateMetadata({ params }) {
  const { slug = [] } = await params;
  const article = resolveArticle(slug);
  const title = article ? article.title + ' — Sayan Paul' : 'Blog — Sayan Paul';
  const description = article?.description || 'Personal reflections and stories about building software, learning, and everyday life. By Sayan Paul.';
  const url = article ? '/writing/' + article.slug : '/blog';
  return { title, description, alternates: { canonical: url }, twitter: { card: 'summary_large_image', title, description }, openGraph: { title, description, url, type: article ? 'article' : 'website', images: ['/opengraph-image.png'] } };
}

export default async function WritingPage({ params }) {
  const { slug = [] } = await params;
  const article = resolveArticle(slug);
  const body = article && fs.readFileSync(path.join(process.cwd(), 'content/articles', article.slug + '.md'), 'utf8');
  return <><a className="skip" href="#writing-main">Skip to writing</a><div className="topline"><span>NOTES FROM THE WORKBENCH</span><span>BY SAYAN PAUL</span></div><SiteHeader activePage="writing" />
    <main className="wrap writing-page" id="writing-main">
      {article ? <article className="article-body">
        <a className="mono" href="/blog">← BACK TO BLOG</a>
        <header className="article-header"><span className="mono">{article.date} · BY SAYAN PAUL</span><h1>{article.title}</h1><p>{article.description}</p></header>
        <Markdown>{body}</Markdown>
      </article> : <WritingCollection articles={published} />}
    </main>
    <footer className="wrap study-footer"><span>© 2026 Sayan Paul</span><div><a href="/writing">All writing ↗</a><a href="/">Portfolio ↗</a></div></footer></>;
}
