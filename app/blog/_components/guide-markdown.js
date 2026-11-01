import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export const headingId = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// This text-only guide needs no client-side code, math engine, or diagram runtime.
export default function GuideMarkdown({ children }) {
  return <div className="guide-prose"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{
    h2({ children }) { return <h2 id={headingId(String(children))}>{children}</h2>; },
    table({ children }) { return <div className="guide-table" tabIndex={0} role="region" aria-label="Scrollable table"><table>{children}</table></div>; },
    th({ children }) { return <th scope="col">{children}</th>; },
    li({ children, className }) { return <li className={className}>{children}</li>; },
    input() { return <span className="guide-checkbox" aria-hidden="true">□</span>; },
    a({ href, children }) { return <a href={href} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{children}</a>; },
  }}>{children}</ReactMarkdown></div>;
}
