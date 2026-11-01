import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export const headingId = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const imageSizes = {
  "/guides/n8n-job-hunter-workflows.webp": [1344, 596],
  "/guides/n8n-job-hunter-editor.webp": [1919, 908],
  "/guides/n8n-inbox-assistant-editor.webp": [1919, 909],
};

// Articles render on the server, with no client-side image viewer.
export default function GuideMarkdown({ children }) {
  return <div className="guide-prose"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{
    img({ src, alt, title }) {
      const [width, height] = imageSizes[src] || [1200, 630];
      return <span className="guide-image"><a className="guide-image-link" href={src} target="_blank" rel="noopener" aria-label={alt + ' (open full-size image in a new tab)'}><Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 800px) 100vw, 760px" className="guide-diagram" /></a>{title && <span className="guide-image-caption">{title}</span>}</span>;
    },
    h2({ children }) { return <h2 id={headingId(String(children))}>{children}</h2>; },
    table({ children }) { return <div className="guide-table" tabIndex={0} role="region" aria-label="Scrollable table"><table>{children}</table></div>; },
    th({ children }) { return <th scope="col">{children}</th>; },
    li({ children, className }) { return <li className={className}>{children}</li>; },
    input() { return <span className="guide-checkbox" aria-hidden="true">□</span>; },
    a({ href, children }) { return <a href={href} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{children}</a>; },
  }}>{children}</ReactMarkdown></div>;
}
