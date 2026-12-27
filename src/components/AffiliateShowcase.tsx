import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { ACTIVE_PARTNERS, PENDING_PARTNERS, type AffiliatePartner } from '@/lib/affiliates';

function PartnerCard({ partner, index }: { partner: AffiliatePartner; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <article className="card-lift flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-card p-5 text-center shadow-soft">
        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
          {partner.badge}
        </span>
        <h3 className="text-sm font-bold text-ink">{partner.name}</h3>
        <p className="text-xs font-semibold text-ink">{partner.headline}</p>
        <p className="flex-1 text-xs leading-relaxed text-muted">{partner.description}</p>
        <a
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-auto inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:brightness-110"
          aria-label={`${partner.cta} — ${partner.name} affiliate offer`}
        >
          {partner.cta}
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </article>
    </motion.li>
  );
}

function PendingPartnerCard({ partner, index }: { partner: AffiliatePartner; index: number }) {
  return (
    <motion.li
      key={partner.id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <article className="card-lift flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-card p-5 text-center shadow-soft">
        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
          {partner.badge}
        </span>
        <h3 className="text-sm font-bold text-ink">{partner.name}</h3>
        <p className="text-xs font-semibold text-ink">{partner.headline}</p>
        <p className="flex-1 text-xs leading-relaxed text-muted">{partner.description}</p>
        <span
          className="mt-auto inline-flex w-full cursor-default items-center justify-center rounded-lg border border-line bg-app px-3 py-2.5 text-xs font-bold text-muted"
          aria-label={`${partner.name} — partner link coming soon`}
        >
          Link Coming Soon
        </span>
      </article>
    </motion.li>
  );
}

/** Cards shown under the calculator tabs — only active partners for the current tab. */
export function AffiliateShowcase({ slot }: { slot?: 'profit' | 'breakeven' | 'invoice' }) {
  const partners = slot ? ACTIVE_PARTNERS.filter((p) => p.slots.includes(slot)) : ACTIVE_PARTNERS;
  if (partners.length === 0) return null;

  return (
    <section aria-labelledby="affiliates-heading" className="mt-14">
      <h2 id="affiliates-heading" className="text-center text-2xl font-bold text-ink sm:text-3xl">
        Recommended Business Stack — Exclusive Partner Offers
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted">
        Hand-picked tools that pair perfectly with iLoveMyProfit. We may earn a commission when you sign up through these links — at no extra cost to you.
      </p>

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((p, i) => (
          <PartnerCard key={p.id} partner={p} index={i} />
        ))}
      </ul>
    </section>
  );
}

/** Full 5-partner directory shown on /guides — includes pending slots with no links. */
export function AffiliateDirectory() {
  return (
    <section aria-labelledby="affiliates-directory-heading" className="mt-14">
      <h2 id="affiliates-directory-heading" className="text-center text-2xl font-bold text-ink sm:text-3xl">
        Recommended Business Software
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted">
        Tools we recommend for sellers, freelancers and small businesses. Active partner offers are labelled; remaining slots are listed for reference while we finalise partner links.
      </p>

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {ACTIVE_PARTNERS.map((p, i) => (
          <PartnerCard key={p.id} partner={p} index={i} />
        ))}
        {PENDING_PARTNERS.map((p, i) => (
          <PendingPartnerCard key={p.id} partner={p} index={i + ACTIVE_PARTNERS.length} />
        ))}
      </ul>
    </section>
  );
}
