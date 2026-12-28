export interface Platform {
  name: string;
  fee: number;
  group: string;
}

export const PLATFORM_GROUPS: { label: string; platforms: Platform[] }[] = [
  {
    label: 'Global E-Commerce',
    platforms: [
      { name: 'Shopify', fee: 2.9, group: 'Global E-Commerce' },
      { name: 'Amazon FBA', fee: 15, group: 'Global E-Commerce' },
      { name: 'Etsy Offsite Ads', fee: 21.5, group: 'Global E-Commerce' },
      { name: 'Amazon FBA All-In', fee: 30, group: 'Global E-Commerce' },
      { name: 'Etsy', fee: 9.5, group: 'Global E-Commerce' },
      { name: 'eBay', fee: 13, group: 'Global E-Commerce' },
      { name: 'TikTok Shop', fee: 8, group: 'Global E-Commerce' },
      { name: 'Walmart Marketplace', fee: 15, group: 'Global E-Commerce' },
      { name: 'WooCommerce / Stripe', fee: 2.9, group: 'Global E-Commerce' },
    ],
  },
  {
    label: 'Regional & Local COD',
    platforms: [
      { name: 'Noon UAE', fee: 15, group: 'Regional & Local COD' },
      { name: 'Amazon UAE / KSA', fee: 12, group: 'Regional & Local COD' },
      { name: 'Daraz', fee: 12, group: 'Regional & Local COD' },
      { name: 'Local COD (PostEx / Leopards / Trax)', fee: 4, group: 'Regional & Local COD' },
      { name: 'Flipkart / Meesho', fee: 10, group: 'Regional & Local COD' },
    ],
  },
  {
    label: 'Freelance & Digital',
    platforms: [
      { name: 'Upwork', fee: 10, group: 'Freelance & Digital' },
      { name: 'Fiverr', fee: 20, group: 'Freelance & Digital' },
      { name: 'Freelancer.com', fee: 10, group: 'Freelance & Digital' },
      { name: 'Payoneer / Wise Direct', fee: 2, group: 'Freelance & Digital' },
    ],
  },
  {
    label: 'Food & Local Retail',
    platforms: [
      { name: 'UberEats / DoorDash', fee: 30, group: 'Food & Local Retail' },
      { name: 'Talabat / Deliveroo', fee: 28, group: 'Food & Local Retail' },
      { name: 'Foodpanda', fee: 30, group: 'Food & Local Retail' },
      { name: 'Walk-in Retail / Custom', fee: 0, group: 'Food & Local Retail' },
    ],
  },
];

export const ALL_PLATFORMS: Platform[] = PLATFORM_GROUPS.flatMap((g) => g.platforms);

export const DEFAULT_PLATFORM: Platform = ALL_PLATFORMS[0];
