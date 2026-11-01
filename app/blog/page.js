import SiteHeader from '../site-header';
import WritingCollection from '../writing/_components/collection';
import { subjects } from '../writing/_components/data';
import articles from '../../content/articles/index.json';
import '../writing/_components/study.css';

const title = 'Blog | Sayan Paul';
const description = 'Practical guides, personal reflections, and lessons from building software. Read Sayan Paul’s guide to the job search for 2027 batch freshers.';
export const metadata = { title, description, alternates: { canonical: '/blog' }, openGraph: { title, description, url: '/blog', type: 'website' }, twitter: { card: 'summary_large_image', title, description } };
export default function BlogIndex() {
  return <><a className="skip" href="#writing-main">Skip to blog</a><div className="topline"><span>NOTES FROM THE WORKBENCH</span><span>BY SAYAN PAUL</span></div><SiteHeader activePage="writing" /><main className="wrap writing-page" id="writing-main"><WritingCollection subjects={subjects} articles={articles.filter(post => post.published)} activeTab="articles" /></main></>;
}
