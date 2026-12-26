import { motion } from 'framer-motion';

function ShopifyLogo() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" role="img" aria-label="Shopify logo">
      <title>Shopify</title>
      <path d="M28.5 9.5c-.3-.2-2.4-.2-2.4-.2s-1.9-1.9-2.4-2.3c-.5-.4-1.3-.3-1.6-.2l-.9.3C20.7 5.6 19.6 4.6 18 4.6c-3.2 0-4.8 4-5.4 6l-3.2 1c-.9.3-1 .3-1.1 1.2L5.5 35.5l21.4 4 8.5-2.1S28.8 9.7 28.5 9.5z" fill="#95BF47"/>
      <path d="M28.5 9.5c-.3-.2-2.4-.2-2.4-.2s-1.9-1.9-2.4-2.3c-.3-.2-.6-.3-.9-.2l-1.3 33.6 8.5-2.1s-2.1-28.6-2.5-28.8z" fill="#5E8E3E"/>
      <path d="M20.6 14.3l-1.1 3.4s-1-.5-2.2-.5c-1.8 0-1.9 1.1-1.9 1.4 0 1.5 4 2.1 4 5.7 0 2.8-1.8 4.7-4.2 4.7-2.9 0-4.4-1.8-4.4-1.8l.8-2.6s1.5 1.3 2.8 1.3c.8 0 1.2-.7 1.2-1.2 0-2-3.3-2.1-3.3-5.3 0-2.8 2-5.5 6-5.5 1.7.1 2.3.4 2.3.4z" fill="#fff"/>
    </svg>
  );
}

function PayoneerLogo() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" role="img" aria-label="Payoneer logo">
      <title>Payoneer</title>
      <circle cx="22" cy="22" r="20" fill="#FF4800"/>
      <path d="M27.5 13c-3.3 0-5.9 2.3-7 5.6l-1.9 6c-.4-1.5-1.6-2.4-3.4-2.4-2.9 0-5.2 2.3-5.2 5.2 0 2.5 1.8 4.1 4.2 4.1 2 0 3.5-1 4.4-2.6l.9-1.6c.6 1.2 2 2.1 3.9 2.1 4.3 0 7.2-3.7 7.2-8.1 0-3.6-2.4-6.1-5.7-6.1l3.4 3.4c.5.5.8 1.2.8 2 0 2.9-1.8 5.4-4.6 5.4-1.6 0-2.5-1-2.2-2.4l1.1-3.9c.5-1.9 2-3.4 3.9-3.4 1.3 0 2.3.7 2.8 1.7l1.6-1.6c-.8-1.5-2.4-2.4-4.2-2.4z" fill="#fff"/>
    </svg>
  );
}

function WiseLogo() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" role="img" aria-label="Wise logo">
      <title>Wise</title>
      <rect width="44" height="44" rx="10" fill="#9FE870"/>
      <path d="M13 13h17l-4 7h6L18 32l4-9h-6l3-7h-6v-3z" fill="#163300" transform="translate(-2,1)"/>
    </svg>
  );
}

function FreshBooksLogo() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" role="img" aria-label="FreshBooks logo">
      <title>FreshBooks</title>
      <circle cx="22" cy="22" r="20" fill="#007C3F"/>
      <path d="M18 13h10v3.5h-6v3h5.5v3.5H22v3.5h6V30H18V13z" fill="#fff"/>
    </svg>
  );
}

function HostingerLogo() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" role="img" aria-label="Hostinger logo">
      <title>Hostinger</title>
      <rect width="44" height="44" rx="10" fill="#673DE6"/>
      <path d="M15 13h4.5v6.5H29V13h4.5v18H29v-7.5h-9.5V31H15V13z" fill="#fff" transform="translate(-2,0)"/>
    </svg>
  );
}

const PARTNERS = [
  {
    name: 'Shopify',
    Logo: ShopifyLogo,
    headline: 'Tired of heavy marketplace commissions? Launch your own store with a 3-day free trial + 3 months for just $1/mo.',
    cta: 'Start $1/mo Trial',
  },
  {
    name: 'Payoneer',
    Logo: PayoneerLogo,
    headline: 'Receiving international client or marketplace payouts? Open a global account and earn a $25+ welcome bonus.',
    cta: 'Claim $25+ Bonus',
  },
  {
    name: 'Wise',
    Logo: WiseLogo,
    headline: 'Stop losing money on hidden bank exchange rates. Send your first international transfer 100% fee-free.',
    cta: 'Get Fee-Free Transfer',
  },
  {
    name: 'FreshBooks',
    Logo: FreshBooksLogo,
    headline: 'Outgrowing manual payment reminders? Automate invoices and track expenses with a full 30-day free trial.',
    cta: 'Try 30 Days Free',
  },
  {
    name: 'Hostinger',
    Logo: HostingerLogo,
    headline: 'Ready to take your business online? Launch a fast website with an extra 20% referral discount + 1-year free domain.',
    cta: 'Claim 20% Off + Free Domain',
  },
];

export function AffiliateShowcase() {
  return (
    <section aria-labelledby="affiliates-heading" className="mt-14">
      <h2 id="affiliates-heading" className="text-center text-2xl font-bold text-ink sm:text-3xl">
        Recommended Business Stack — Exclusive Partner Offers
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted">
        Hand-picked tools that pair perfectly with iLoveMyProfit. We may earn a commission when you sign up through these links — at no extra cost to you.
      </p>

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {PARTNERS.map((p, i) => (
          <motion.li
            key={p.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <article className="card-lift flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-card p-5 text-center shadow-soft">
              <p.Logo />
              <h3 className="text-sm font-bold text-ink">{p.name}</h3>
              <p className="flex-1 text-xs leading-relaxed text-muted">{p.headline}</p>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="mt-auto w-full rounded-lg bg-accent px-3 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:brightness-110"
                aria-label={`${p.cta} — ${p.name} affiliate offer`}
              >
                {p.cta} →
              </a>
            </article>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
