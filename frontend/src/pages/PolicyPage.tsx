import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronDown, CalendarDays, ShieldCheck, FileText, ReceiptText } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { seoConfigs, socialMedia } from '../utils/seoConfig';
import { Breadcrumb, ContactRows, GUTTER, PageHero, TextLink, type Photo } from '../components/kit';
import { photos } from '../components/photos';
import { policies, Policy, POLICY_LAST_UPDATED } from '../data/policiesData';
import { LegalBody, LegalContents, LegalText } from '../components/LegalDoc';

const others = (current: Policy) => Object.values(policies).filter(p => p.slug !== current.slug);

const heroPhotos: Record<string, Photo> = {
  'privacy-policy': photos.securityPay,
  'terms-and-conditions': photos.accountingDesk,
  'refund-policy': photos.posCounter,
};

const heroIcons: Record<string, typeof FileText> = {
  'privacy-policy': ShieldCheck,
  'terms-and-conditions': FileText,
  'refund-policy': ReceiptText,
};

// "Effective date: … · Last updated: …" from the document, or the short-form policy date
const dates = (policy: Policy) => {
  if (!policy.doc) return [{ label: 'Last updated', value: POLICY_LAST_UPDATED }];
  const out: { label: string; value: string }[] = [];
  policy.doc.meta.forEach(seg => {
    if (typeof seg !== 'string' && seg.b) out.push({ label: seg.t.replace(/:$/, ''), value: '' });
    else if (out.length) out[out.length - 1].value += typeof seg === 'string' ? seg : seg.t;
  });
  return out.map(d => ({ ...d, value: d.value.replace(/[·\s]+$/, '').trim() }));
};

const PolicyPage = ({ policy }: { policy: Policy }) => {
  const Icon = heroIcons[policy.slug] ?? FileText;
  return (
  <div className="min-h-screen bg-white">
    <SEO config={seoConfigs[policy.seoKey]} />

    <PageHero
      photo={heroPhotos[policy.slug] ?? photos.office}
      breadcrumb={<Breadcrumb items={[{ label: 'Home', to: '/' }, { label: policy.title }]} />}
      eyebrow={<span className="inline-flex items-center gap-2"><Icon className="w-4 h-4" /> Legal</span>}
      title={policy.title}
      text={policy.doc?.intro.map((p, i) => (
        <p key={i} className={`${i ? 'mt-4' : ''} [&_strong]:text-white [&_a]:text-white`}><LegalText c={p} /></p>
      ))}
      minH="lg:min-h-[600px]"
    >
      <div className="mt-8 flex flex-wrap gap-3">
        {dates(policy).map(d => (
          <span key={d.label} className="inline-flex items-center gap-2.5 rounded-xl bg-white/[0.07] ring-1 ring-white/10 px-4 py-2.5 text-sm">
            <CalendarDays size={15} className="text-brand-orange shrink-0" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-white/50">{d.label}</span>
            <span className="font-semibold text-white">{d.value}</span>
          </span>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        {others(policy).map(p => (
          <TextLink key={p.slug} to={`/${p.slug}`}>{p.title}</TextLink>
        ))}
      </div>
    </PageHero>

    <section className="py-16 lg:py-20">
      <div className={`${GUTTER} grid lg:grid-cols-[minmax(0,1fr)_320px] gap-12 ${policy.doc ? 'lg:gap-16' : 'lg:gap-20'}`}>
        <article className={`min-w-0 leading-relaxed text-gray-600 ${policy.doc ? 'max-w-[80rem] text-[16px] lg:text-[17px]' : 'max-w-3xl text-[16px]'}`}>
          {policy.doc && (
            <details className="lg:hidden group mb-10 rounded-2xl bg-grey-light p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-[11px] font-bold uppercase tracking-widest text-gray-500">
                Contents <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-3"><LegalContents doc={policy.doc} /></div>
            </details>
          )}
          {policy.doc && <LegalBody doc={policy.doc} />}
          {policy.intro && <p className="text-lg text-navy/80 mb-10">{policy.intro}</p>}
          {policy.sections?.map(section => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl font-extrabold text-navy tracking-tight mb-4">{section.heading}</h2>
              {section.paragraphs?.map((p, i) => <p key={i} className="mb-4">{p}</p>)}
              {section.list && (
                <ul className="space-y-2.5 mb-4">
                  {section.list.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        <aside className={`space-y-8 ${policy.doc ? '' : 'lg:sticky lg:top-28 self-start'}`}>
          <div className="rounded-2xl bg-navy p-6">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-white/45 mb-5">Contact Us</h2>
            <ContactRows rows={[
              { icon: Phone, label: 'Phone', value: socialMedia.phone, href: `tel:${socialMedia.phone.replace(/\s/g, '')}` },
              { icon: Mail, label: 'Email', value: socialMedia.email, href: `mailto:${socialMedia.email}` },
              { icon: MapPin, label: 'Address', value: 'Makola - Udupila Rd, Mawaramandiya, Western Province, Sri Lanka' },
            ]} />
          </div>
          <div className="rounded-2xl border border-border-grey p-6">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-4">Other Policies</h2>
            <ul className="space-y-3">
              {others(policy).map(p => (
                <li key={p.slug}>
                  <Link to={`/${p.slug}`} className="font-semibold text-navy hover:text-brand-orange-dark transition-colors">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          {policy.doc && (
            <nav aria-label="Contents" className="hidden lg:block sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl bg-grey-light p-4">
              <p className="px-3 pb-3 font-mono text-[11px] font-bold uppercase tracking-widest text-gray-500">Contents</p>
              <LegalContents doc={policy.doc} />
            </nav>
          )}
        </aside>
      </div>
    </section>

    <Footer />
  </div>
);
};

export default PolicyPage;
