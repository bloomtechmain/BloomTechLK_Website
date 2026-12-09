import { Fragment, ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LegalDoc, LegalInline } from '../data/legalTypes';

/*
 * Renders a full legal document (Privacy Policy, Terms and Conditions) from its
 * data file, which is converted verbatim from the Word document.
 */

// Our own legal pages stay inside the app. The documents cite bloomtech.lk/terms,
// which is served by /terms-and-conditions.
const internalRoute = (url: string): string | null => {
  const m = url.match(/^(?:https?:\/\/)?(?:www\.)?bloomtech\.lk\/(terms|terms-and-conditions|privacy-policy|refund-policy)\/?$/i);
  if (!m) return null;
  const slug = m[1].toLowerCase();
  return slug === 'terms' ? '/terms-and-conditions' : `/${slug}`;
};

const linkCls = 'font-semibold text-navy underline decoration-brand-orange/50 underline-offset-[3px] hover:decoration-brand-orange break-words';

const LinkTo = ({ href, children }: { href: string; children: ReactNode }) => {
  const route = internalRoute(href);
  if (route) return <Link to={route} className={linkCls}>{children}</Link>;
  if (href.startsWith('mailto:')) return <a href={href} className={linkCls}>{children}</a>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>{children}</a>;
};

// Bare emails, https URLs, our own legal-page addresses and our product sites in plain text become links
const AUTO = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(https?:\/\/[^\s,;)]*[^\s,;).])|((?:www\.)?bloomtech\.lk\/(?:terms|privacy-policy)\b)|(\b(?:bloomswiftpos\.com|suwela\.com)\b)/gi;

const autoLink = (text: string, key: string): ReactNode[] => {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(AUTO)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const [whole, email, , , product] = m;
    const href = email ? `mailto:${email}` : product ? `https://${product.toLowerCase()}` : whole;
    out.push(<LinkTo key={`${key}-${i}`} href={href}>{whole}</LinkTo>);
    last = i + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

export const LegalText = ({ c }: { c: LegalInline[] }) => (
  <>
    {c.map((s, i) => {
      if (typeof s === 'string') return <Fragment key={i}>{autoLink(s, String(i))}</Fragment>;
      const body = s.b ? <strong className="font-semibold text-navy">{s.t}</strong> : autoLink(s.t, String(i));
      return s.href ? <LinkTo key={i} href={s.href}>{s.b ? body : s.t}</LinkTo> : <Fragment key={i}>{body}</Fragment>;
    })}
  </>
);

const Cell = ({ text }: { text: string }) => (
  <>{text.split('\n').map((line, i) => <p key={i} className={i ? 'mt-2' : ''}>{autoLink(line, String(i))}</p>)}</>
);

/* ---------- contents list, highlighting the section being read ---------- */

export const LegalContents = ({ doc }: { doc: LegalDoc }) => {
  const sections = doc.blocks.flatMap(b => (b.k === 'h2' ? [{ id: b.id, text: b.text }] : []));
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map(s => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(entries => {
      const top = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (top) setActive(top.target.id);
    }, { rootMargin: '-96px 0px -70% 0px' });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [doc]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ol className="space-y-0.5 text-[14px]">
      {sections.map(s => (
        <li key={s.id}>
          <a href={`#${s.id}`}
            className={`block rounded-lg px-3 py-1.5 leading-snug transition-colors ${active === s.id ? 'bg-white text-navy font-semibold shadow-sm' : 'text-gray-500 hover:text-navy'}`}>
            {s.text}
          </a>
        </li>
      ))}
    </ol>
  );
};

/* ---------- document body ---------- */

export const LegalBody = ({ doc }: { doc: LegalDoc }) => (
  <>
    {doc.blocks.map((b, i) => {
      switch (b.k) {
        case 'h2':
          return (
            <h2 key={i} id={b.id} className={`scroll-mt-28 text-2xl md:text-3xl font-extrabold text-navy tracking-tight leading-tight mb-5 ${i ? 'mt-14 pt-10 border-t border-border-grey' : ''}`}>
              {b.text}
            </h2>
          );
        case 'h3':
          return <h3 key={i} className="mt-10 mb-4 text-lg md:text-xl font-bold text-navy">{b.text}</h3>;
        case 'p':
          return <p key={i} className="mb-4"><LegalText c={b.c} /></p>;
        case 'ul':
          return (
            <ul key={i} className="mb-5 space-y-2.5">
              {b.items.map((it, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-[0.7em] w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span><LegalText c={it} /></span>
                </li>
              ))}
            </ul>
          );
        case 'ol':
          return (
            <ol key={i} start={b.start} className="mb-5 space-y-2.5 pl-6 list-decimal marker:font-semibold marker:text-navy">
              {b.items.map((it, j) => <li key={j} className="pl-2"><LegalText c={it} /></li>)}
            </ol>
          );
        case 'table':
          return (
            <div key={i} className="my-6 overflow-x-auto rounded-2xl border border-border-grey">
              <table className="w-full min-w-[560px] border-collapse text-left text-[14px] leading-relaxed">
                <thead className="bg-navy text-white">
                  <tr>{b.head.map((h, j) => <th key={j} scope="col" className="px-4 py-3 font-semibold align-bottom">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {b.rows.map((r, j) => (
                    <tr key={j} className="border-t border-border-grey even:bg-grey-light">
                      {r.map((c, k) => (
                        <td key={k} className={`px-4 py-3 align-top ${k === 0 ? 'font-semibold text-navy' : ''}`}><Cell text={c} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
      }
    })}
  </>
);
