import Image from 'next/image';
import { groups, reflection } from '../../../content/articles/hanuman-chalisa-meaning-in-hinglish.json';
import './chalisa.css';

const chapters = groups.map(({ title, verses }, index) => {
  const opening = index === 0;
  const closing = index === groups.length - 1;
  return {
    title,
    verses: verses.map((lines, position) => {
      const number = (index - 1) * 4 + position + 1;
      const id = opening ? 'doha-' + (position + 1) : closing ? 'antim-doha' : 'chaupai-' + number;
      const label = opening ? 'Doha ' + (position + 1) : closing ? 'Antim doha' : 'Chaupai ' + number;
      return { lines, label, id, number };
    }),
  };
});
const chaupais = chapters.slice(1, -1).flatMap(chapter => chapter.verses);

function VerseIndex() {
  return <nav className="chalisa-index" aria-label="Jump to a verse">
    <p className="mono">JUMP TO A VERSE</p>
    <div><a href="#doha-1">Doha 1</a><a href="#doha-2">Doha 2</a><a href="#antim-doha">Antim doha</a></div>
    <p className="mono">CHAUPAIS</p>
    <ol>{chaupais.map(({ id, number, label, lines }) =>
      <li key={id}><a href={'#' + id} aria-label={label + ' — ' + lines[0].roman} title={lines[0].roman}>{number}</a></li>
    )}</ol>
  </nav>;
}

export default function Chalisa({ post, date }) {
  return <article className="chalisa">
    <header className="chalisa-intro">
      <div>
        <p className="mono" lang="hi-Latn">MOOL PAATH · GOSWAMI TULSIDAS</p>
        <h1>Hanuman Chalisa <em>Line by line meaning in Hinglish</em></h1>
        <p lang="hi-Latn"><a href="#chaupai-17">“Tumharo mantra Bibheeshan maana”</a> mein <i>mantra</i> ka kya matlab hai? Yahaan iska arth hai <i>salaah</i>. Vibhishan ne Hanuman ji ki salaah maani aur Shri Ram ki sharan li.</p>
        <p lang="hi-Latn">Yahaan dono shuruaati dohe, saari 40 chaupaiyan aur antim doha padhiye. Har line ke neeche Roman Hindi mein paath aur simple Hinglish mein uska arth diya hai.</p>
        <div className="chalisa-actions">
          <a href={post.pdf} className="button" download>Download PDF <span aria-hidden="true">↓</span></a>
          <span><a href="/about">Sayan Paul</a> · <time dateTime={post.date}>{date}</time></span>
        </div>
      </div>
      <Image src="/guides/chalisa-lotus.svg" width={320} height={286} alt="" loading="eager" unoptimized />
    </header>
    <div className="chalisa-layout" id="verse-index">
      <VerseIndex />
      <div lang="hi-Latn">
        {chapters.map(({ title, verses }) => <section key={title}>
          {verses.length > 1 && <h2>{title}</h2>}
          {verses.map(({ id, label, lines }) => <div className="chalisa-verse" key={id} id={id}>
            {id === 'antim-doha' ? <h2><a href="#antim-doha">{title}</a></h2> : <h3 className="mono"><a href={'#' + id}>{label}<span aria-hidden="true"> #</span></a></h3>}
            {lines.map(line => <div className="chalisa-line" key={line.text}>
              <p lang="hi">{line.text}</p>
              <p>{line.roman}</p>
              <p>{line.meaning}</p>
            </div>)}
          </div>)}
          <a className="chalisa-back" lang="en" href="#verse-index">Verse index ↑</a>
        </section>)}
        <section className="chalisa-reflection">
          <h2>Mann ke aaine se dil tak</h2>
          <p>{reflection}</p>
          <h3>Arth ko aur samjhein</h3>
          <ul>
            <li><a href="https://nkbashram.org/hanuman-chalisa">Neem Karoli Baba Ashram</a></li>
            <li><a href="https://www.artofliving.org/in-en/culture/reads/hanuman-chalisa-lyrics-meaning">The Art of Living</a></li>
            <li><a href="https://nandgramdham.org/content/uploads/attachment/1775202430_hanuman-chalisa-hindi-lyrics.pdf#page=11">Nandgram Dham (PDF)</a></li>
          </ul>
        </section>
        <div className="chalisa-actions" lang="en">
          <a href={post.pdf} className="button" download>Download PDF <span aria-hidden="true">↓</span></a>
          <a href="/blog">Back to the blog ↗</a>
        </div>
      </div>
    </div>
  </article>;
}
