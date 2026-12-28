import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { CookieBanner } from '@/components/CookieBanner';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateDirectory } from '@/components/AffiliateShowcase';
import { ProfitCalculator } from '@/components/tools/ProfitCalculator';
import { BreakEvenCalculator } from '@/components/tools/BreakEvenCalculator';
import { InvoiceReminder } from '@/components/tools/InvoiceReminder';
import type { FaqItem } from '@/components/Faq';

export interface SemanticPageRoute {
  path: string;
  kind: 'profit' | 'breakeven' | 'invoice';
  title: string;
  description: string;
  h1: string;
  /** Preset for Profit Check: platform name + fee % */
  presetPlatform?: string;
  presetFee?: number;
  /** Presets for Break-Even Goal */
  presetFixed?: string;
  presetPrice?: string;
  presetCost?: string;
  /** Presets for Payment Reminder */
  presetLateFee?: string;
  presetSample?: boolean;
  intro: string;
  sections: Array<{ h2: string; paragraphs: string[] }>;
  tableCaption: string;
  tableHead: string[];
  tableRows: string[][];
  faqs: FaqItem[];
}

function faqJsonLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

function appJsonLd(route: SemanticPageRoute) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: route.h1,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    url: `https://ilovemyprofit.com${route.path}`,
    description: route.description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}

export default function SemanticCalculatorPage({ route }: { route: SemanticPageRoute }) {
  useEffect(() => {
    document.title = route.title;

    const setMeta = (key: string, content: string) => {
      let el = document.head.querySelector('meta[name="description"]');
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', 'description');
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };
    setMeta('description', route.description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://ilovemyprofit.com${route.path}`;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'ilmp-jsonld';
    script.text = JSON.stringify([appJsonLd(route), faqJsonLd(route.faqs)]);
    document.head.appendChild(script);

    return () => {
      document.getElementById('ilmp-jsonld')?.remove();
    };
  }, [route]);

  const calculator =
    route.kind === 'profit' ? (
      <ProfitCalculator presetPlatform={route.presetPlatform} presetFee={route.presetFee} />
    ) : route.kind === 'breakeven' ? (
      <BreakEvenCalculator presetFixed={route.presetFixed} presetPrice={route.presetPrice} presetCost={route.presetCost} />
    ) : (
      <InvoiceReminder presetLateFee={route.presetLateFee} presetSample={route.presetSample} />
    );

  return (
    <>
      <NavBar />
      <main id="main-content">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-6">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-muted">
            <li>
              <Link to="/" className="transition-colors hover:text-accent">Home</Link>
            </li>
            <li aria-hidden="true"><ChevronRight size={12} /></li>
            <li>
              <Link to="/guides" className="transition-colors hover:text-accent">Calculators</Link>
            </li>
            <li aria-hidden="true"><ChevronRight size={12} /></li>
            <li aria-current="page" className="font-semibold text-ink">{route.h1}</li>
          </ol>
        </nav>

        <section aria-label="Calculator" className="mx-auto max-w-7xl px-4 pt-6 sm:pt-8">
          <header className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{route.h1}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{route.description}</p>
          </header>

          <div className="mt-8">{calculator}</div>
        </section>

        <div className="mx-auto mt-8 max-w-7xl px-4">
          <AdSlot id="ad-slot-1" label="Advertisement" />
        </div>

        <article className="mx-auto max-w-3xl px-4 py-12">
          <p className="text-sm leading-relaxed text-muted sm:text-base">{route.intro}</p>

          {route.sections.map((s) => (
            <section key={s.h2} className="mt-8">
              <h2 className="text-xl font-bold text-ink sm:text-2xl">{s.h2}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{p}</p>
              ))}
            </section>
          ))}

          <section className="mt-8">
            <h2 className="text-xl font-bold text-ink sm:text-2xl">2027 Fee Breakdown</h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full border-collapse text-sm">
                <caption className="sr-only">{route.tableCaption}</caption>
                <thead>
                  <tr className="bg-app">
                    {route.tableHead.map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-ink">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {route.tableRows.map((row, i) => (
                    <tr key={i} className="border-t border-line bg-card">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-4 py-3 ${j === 0 ? 'font-semibold text-ink' : 'text-muted'}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold text-ink sm:text-2xl">Frequently Asked Questions</h2>
            <div className="mt-4 flex flex-col gap-4">
              {route.faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-line bg-card p-5 shadow-soft">
                  <h3 className="text-sm font-bold text-ink">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </article>

        <div className="mx-auto max-w-7xl px-4 pb-4">
          <AffiliateDirectory />
        </div>
      </main>

      <div className="mx-auto max-w-7xl px-4 pb-8">
        <AdSlot id="ad-slot-2" label="Advertisement" />
      </div>

      <Footer />
      <CookieBanner />
    </>
  );
}

export type { SemanticPageRoute };
