export default function WritingCollection({ articles }) {
  return <>
    <div className="writing-intro"><div className="writing-hero"><span className="mono study-eyebrow">BUILDING / LEARNING / THINKING OUT LOUD</span><h1>Things worth<br /><em>writing down.</em></h1><p>Notes from what I’m learning, and stories from what I’m building. A little corner of my mind, open to everyone.</p></div><span className="writing-mark" aria-hidden="true">✳</span></div>
    <section aria-label="Blog posts" className="writing-articles">
      <p className="writing-label">Blog <span>{String(articles.length).padStart(2, '0')}</span></p>
      {articles.length ? <div className="article-list">
        {articles.map(article => <a key={article.slug} href={article.path || '/writing/' + article.slug}>
          <span className="mono">{article.date}</span>
          <h2>{article.title} ↗</h2>
          <p>{article.description}</p>
        </a>)}
      </div> : <div className="writing-empty"><div><span className="mono">A BLANK PAGE, FOR NOW</span><h2>Still gathering my thoughts.</h2><p>Stories from building software and figuring things out.<br />I’ll share the first one here when it’s ready.</p></div></div>}
    </section>
  </>;
}
