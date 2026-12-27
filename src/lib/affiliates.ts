export interface AffiliatePartner {
  id: string;
  name: string;
  badge: string;
  headline: string;
  description: string;
  cta: string;
  /** Live affiliate URL, or empty string while a link is pending. */
  url: string;
  /** Pages where the card is shown on calculator tabs. */
  slots: Array<'profit' | 'breakeven' | 'invoice'>;
}

export const AFFILIATE_PARTNERS: AffiliatePartner[] = [
  {
    id: 'systemeio',
    name: 'Systeme.io',
    badge: 'Free Forever Plan',
    headline: 'Launch Your Online Store & Sales Funnel Free',
    description:
      'Start with 2,000 contacts, unlimited emails, and 0% transaction fees — no credit card required.',
    cta: 'Start Free on Systeme.io',
    url: 'https://systeme.io/?sa=sa0289694113b8c463f5e9cdae73e13dcb3dd2b054',
    slots: ['profit', 'invoice'],
  },
  {
    id: 'hostinger',
    name: 'Hostinger',
    badge: 'Extra 20% Off',
    headline: 'Launch Your E-Commerce Website Fast',
    description:
      'High-speed web hosting with a free domain, business email, and AI store builder.',
    cta: 'Claim 20% Off Hostinger',
    url: 'https://www.hostinger.com/pk?REFERRALCODE=MNZMOHAMM5SR',
    slots: ['breakeven'],
  },
  {
    id: 'brevo',
    name: 'Brevo',
    badge: 'Free Plan',
    headline: 'Automated Email & Invoice Follow-Ups',
    description:
      'Email marketing, CRM and automated invoice reminders in one free plan — keep clients paying on time.',
    cta: 'Learn More',
    url: '',
    slots: [],
  },
  {
    id: 'getresponse',
    name: 'GetResponse',
    badge: 'Free Trial',
    headline: 'E-Commerce Email & Funnel Automation',
    description:
      'Automated email sequences, sales funnels and abandoned-cart recovery built for online stores.',
    cta: 'Learn More',
    url: '',
    slots: [],
  },
  {
    id: 'zoho-books',
    name: 'Zoho Books',
    badge: 'Free Plan',
    headline: 'Free Cloud Accounting & Invoicing',
    description:
      'Professional invoices, expense tracking and payment reminders with free cloud accounting software.',
    cta: 'Learn More',
    url: '',
    slots: [],
  },
];

export const ACTIVE_PARTNERS = AFFILIATE_PARTNERS.filter((p) => p.url !== '');
export const PENDING_PARTNERS = AFFILIATE_PARTNERS.filter((p) => p.url === '');
