import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { TOOL_ROUTES, PLATFORM_ROUTES, SEMANTIC_ROUTES } from '@/lib/seoRoutes';

const ROUTE_META: Record<string, { title: string; description: string }> = Object.fromEntries(
  [...TOOL_ROUTES, ...PLATFORM_ROUTES, ...SEMANTIC_ROUTES].map((r) => [r.path, { title: r.title, description: r.description }])
);

const META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'iLoveMyProfit — Free Profit Calculator, Break-Even & Payment Recovery Toolkit',
    description:
      'Free 3-in-1 business toolkit: calculate true profit after platform fees, find your break-even point & daily sales goals, and generate overdue invoice payment reminders. No signup.',
  },
  '/guides': {
    title: 'Business Profit Guides — Margins, Fees & Getting Paid | iLoveMyProfit',
    description:
      'Practical guides on e-commerce profit margins, hidden marketplace and COD fees, break-even planning, and recovering overdue invoices from late-paying clients.',
  },
  '/about': {
    title: 'About Us — Why We Built iLoveMyProfit',
    description:
      'Learn why iLoveMyProfit was created: a free, no-signup toolkit that helps sellers, freelancers and small businesses see their true profit and get paid faster.',
  },
  '/contact': {
    title: 'Contact Us — Get in Touch | iLoveMyProfit',
    description:
      'Questions, feedback or partnership inquiries? Contact the iLoveMyProfit team at ilovemyprofit.official@gmail.com or use our quick contact form.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — Data, Cookies & Local Storage | iLoveMyProfit',
    description:
      'How iLoveMyProfit handles your data: browser local storage, cookies, analytics and third-party ad networks. Your calculations never leave your device.',
  },
  '/terms': {
    title: 'Terms of Service — Financial Estimation Disclaimers | iLoveMyProfit',
    description:
      'Terms of service for iLoveMyProfit, including important financial estimation disclaimers for profit, break-even and payment reminder calculations.',
  },
  '/disclosure': {
    title: 'Affiliate Disclosure — FTC Transparency | iLoveMyProfit',
    description:
      'iLoveMyProfit affiliate and sponsorship disclosure: how we earn commissions from partner offers and how that keeps our tools free for everyone.',
  },
};

export function SeoMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = META[pathname] ?? ROUTE_META[pathname] ?? META['/'];
    document.title = meta.title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', `https://ilovemyprofit.com${pathname}`);
    setMeta('property', 'og:type', 'website');
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://ilovemyprofit.com${pathname}`;
  }, [pathname]);

  return null;
}
