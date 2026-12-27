import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { AFFILIATE_PARTNERS, type AffiliatePartner } from '@/lib/affiliates';

const FAVICON_DOMAINS: Record<string, string> = {
  systemeio: 'systeme.io',
  hostinger: 'hostinger.com',
  brevo: 'brevo.com',
  getresponse: 'getresponse.com',
  'zoho-books': 'zoho.com',
};

function PartnerFavicon({ id, name }: { id: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const domain = FAVICON_DOMAINS[id];

  return (
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-app text-xs font-bold text-muted"
      aria-hidden="true"
    >
      {failed || !domain ? (
        name.slice(0, 2).toUpperCase()
      ) : (
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

function PartnerCard({ partner, index }: { partner: AffiliatePartner; index: number }) {
  const isActive = partner.url !== '';

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="items-stretch"
    >
      <article className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-line bg-card p-5 shadow-soft">
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <PartnerFavicon id={partner.id} name={partner.name} />
            <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent">
              {partner.badge}
            </span>
          </div>
          <h3 className="text-sm font-bold text-ink">{partner.name}</h3>
          <p className="text-xs font-semibold leading-snug text-ink">{partner.headline}</p>
          <p className="text-xs leading-relaxed text-muted">{partner.description}</p>
        </div>

        {isActive ? (
          <a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:bg-emerald-600"
            aria-label={`${partner.cta} — ${partner.name} affiliate offer`}
          >
            {partner.cta}
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        ) : (
          <span
            className="mt-3 inline-flex w-full cursor-not-allowed items-center justify-center rounded-lg border border-line bg-app px-3 py-2.5 text-xs font-bold text-muted"
            aria-label={`${partner.name} — partner link coming soon`}
          >
            Coming Soon
          </span>
        )}
      </article>
    </motion.li>
  );
}

/** Full 5-partner SaaS comparison grid — shown on the Home page and /guides. */
export function AffiliateDirectory() {
  return (
    <section aria-labelledby="affiliates-directory-heading" className="mt-14">
      <h2 id="affiliates-directory-heading" className="text-center text-2xl font-bold text-ink sm:text-3xl">
        Recommended Business Software
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted">
        Tools we recommend for sellers, freelancers and small businesses. We may earn a commission when you sign up through these links — at no extra cost to you.
      </p>

      <ul className="mt-8 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {AFFILIATE_PARTNERS.map((p, i) => (
          <PartnerCard key={p.id} partner={p} index={i} />
        ))}
      </ul>
    </section>
  );
}
