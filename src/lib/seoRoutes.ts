import type { FaqItem } from '@/components/Faq';

export interface ToolRoute {
  path: string;
  /** Tab key used by the home calculator area. */
  tab: 'profit' | 'breakeven' | 'invoice';
  name: string;
  title: string;
  description: string;
  h1: string;
}

export const TOOL_ROUTES: ToolRoute[] = [
  {
    path: '/profit-calculator',
    tab: 'profit',
    name: 'Profit Calculator',
    title: 'Free Profit Calculator — Check True Profit After Fees | iLoveMyProfit',
    description:
      'Free profit calculator for sellers & freelancers. Enter your selling price, product cost, platform fee % and ad costs to see true net profit and margin instantly.',
    h1: 'Free Profit Calculator',
  },
  {
    path: '/break-even-calculator',
    tab: 'breakeven',
    name: 'Break-Even Calculator',
    title: 'Free Break-Even Calculator — Daily Sales Targets | iLoveMyProfit',
    description:
      'Find your break-even point free. Enter monthly fixed costs, selling price and cost per order to get the exact orders per day you need to become profitable.',
    h1: 'Free Break-Even Calculator',
  },
  {
    path: '/payment-reminder-generator',
    tab: 'invoice',
    name: 'Payment Reminder Generator',
    title: 'Free Payment Reminder Generator — Polite, Firm & Urgent | iLoveMyProfit',
    description:
      'Generate a professional overdue invoice payment reminder free. Choose polite, firm or urgent tone, add late fees automatically, then send on WhatsApp or as a PDF.',
    h1: 'Free Payment Reminder Generator',
  },
];

export const TOOL_ROUTE_BY_TAB: Record<ToolRoute['tab'], ToolRoute> = Object.fromEntries(
  TOOL_ROUTES.map((t) => [t.tab, t])
) as Record<ToolRoute['tab'], ToolRoute>;

export interface PlatformRoute {
  path: string;
  platformName: string;
  fee: number;
  title: string;
  description: string;
  h1: string;
  guide: string;
  faqs: FaqItem[];
}

export const PLATFORM_ROUTES: PlatformRoute[] = [
  {
    path: '/shopify-profit-calculator',
    platformName: 'Shopify',
    fee: 2.9,
    title: 'Shopify Profit Calculator — Fees, Margins & True Profit | iLoveMyProfit',
    description:
      'Free Shopify profit calculator. Shopify charges about 2.9% per online transaction — enter your price, product cost and ad spend to see your true net profit and margin.',
    h1: 'Shopify Profit Calculator (2.9% Fees)',
    guide:
      'Shopify is one of the lightest-fee ways to sell online, but "light" is not "zero". Every sale through Shopify Payments costs about 2.9% plus a small fixed fee, and if a customer pays by a manual method or you use a third-party gateway, Shopify adds up to 2% on top. That is why your Shopify dashboard revenue and your bank balance never quite agree. The platform also tempts you into monthly app subscriptions — shipping upsells, review widgets, email tools — which behave like fixed costs and quietly shrink every order\'s margin. The professional habit is to treat the 2.9% as a floor, then add your real per-order app and gateway load as a single effective percentage. Run your typical selling price, product cost and ad spend through the calculator below and you will see the number that matters: what actually lands in your pocket per order. If your margin is under 20% after everything, a single returns spike or discount campaign can erase the month — so price with the full stack in view, not just the headline fee.',
    faqs: [
      {
        q: 'What percentage does Shopify take per sale?',
        a: 'Roughly 2.9% plus a small fixed fee on online card payments when you use Shopify Payments. If you use a third-party gateway, Shopify adds up to 2% extra, so your effective fee can be closer to 5%.',
      },
      {
        q: 'Does the 2.9% fee include payment processing?',
        a: 'Yes — the 2.9% is the Shopify Payments processing rate. Fixed per-transaction cents, currency conversion and third-party gateway surcharges are separate and should be added to your effective fee.',
      },
      {
        q: 'How do I improve my Shopify profit margin?',
        a: 'Raise your average order value with bundles so fixed fees matter less, audit monthly app subscriptions that act as hidden fixed costs, and re-check your margin here every time a fee or ad budget changes.',
      },
    ],
  },
  {
    path: '/amazon-fba-profit-calculator',
    platformName: 'Amazon FBA',
    fee: 15,
    title: 'Amazon FBA Profit Calculator — Referral Fees & FBA Costs | iLoveMyProfit',
    description:
      'Free Amazon FBA profit calculator. Amazon takes about 15% referral fee per sale — add your product cost, FBA fulfilment and ad spend to see your real per-unit profit.',
    h1: 'Amazon FBA Profit Calculator (15% Referral Fee)',
    guide:
      'Amazon FBA is a fulfilment machine with a heavy fee stack. The headline number is the 15% referral fee Amazon charges on most categories, but it is only the beginning. On top sit FBA fulfilment fees (pick, pack and ship per unit), monthly storage — which climbs sharply in Q4 — long-term storage surcharges for slow stock, return processing fees, and the cost of advertising, since most FBA sellers run Amazon PPC to stay visible. A product that looks profitable at 15% can lose money once fulfilment and ads are counted, which is why experienced sellers compute a per-unit landed cost before they ever set a list price. The right way to use this calculator is to fold fulfilment and advertising into the cost fields and use 15% (or your category\'s actual referral rate) as the fee percentage. If your per-unit profit is thin, price increases flow almost entirely to the bottom line, but so does every point of excess inventory storage — check your numbers after every fee schedule change, because Amazon revises them regularly.',
    faqs: [
      {
        q: 'What is Amazon\'s referral fee on FBA sales?',
        a: 'Most categories carry a 15% referral fee, though some range from 8% to 15%. It applies to the total sales price including shipping, so it is larger than many sellers expect.',
      },
      {
        q: 'Are FBA fulfilment fees separate from the 15%?',
        a: 'Yes. Fulfilment fees are charged per unit based on size and weight, on top of the referral fee. Enter them in the cost field so the calculator reflects your true per-unit economics.',
      },
      {
        q: 'Why is my FBA profit lower than expected?',
        a: 'Usually referral fee plus fulfilment plus PPC ads plus storage all hit the same sale. Convert them into a single effective percentage and per-unit cost, then re-run your numbers here to see the real margin.',
      },
    ],
  },
  {
    path: '/ebay-profit-calculator',
    platformName: 'eBay',
    fee: 13.25,
    title: 'eBay Profit Calculator — Final Value Fees & Margins | iLoveMyProfit',
    description:
      'Free eBay profit calculator. eBay final value fees run about 13.25% per order — enter your selling price, item cost and shipping to see what you actually keep.',
    h1: 'eBay Profit Calculator (13.25% Final Value Fees)',
    guide:
      'eBay\'s fee system is famous for its small print. The final value fee — about 13.25% on most categories — covers the sale itself and includes payment processing, but it is charged on the total amount of the sale, which includes the shipping fee you charge the buyer. Add an international fee if you sell across borders, optional listing upgrade fees, and promoted listings percentages if you boost visibility, and your effective rate can drift well above 13%. For sellers who list heavily, the monthly store subscription changes the math again by lowering the per-order percentage. The practical approach is to compute one blended rate from your last month of eBay statements and use it here. Then check the shipping gap: buyers see high shipping charges and abandon carts, while sellers who eat shipping see margins evaporate. The calculator below handles both — put your item price, item cost and shipping cost in, use 13.25% as the default fee, and the live result shows the profit that actually reaches your account after eBay takes its share.',
    faqs: [
      {
        q: 'What is eBay\'s final value fee?',
        a: 'About 13.25% of the total sale amount — including shipping charges — for most categories, plus a fixed per-order fee. It combines commission and payment processing into one rate.',
      },
      {
        q: 'Does eBay charge fees on shipping?',
        a: 'Yes. Final value fees apply to the total amount of the sale, including whatever shipping you charge the buyer. If you offer free shipping, the fee applies to the item price alone but you absorb the cost.',
      },
      {
        q: 'Is an eBay Store subscription worth it?',
        a: 'If you list more than a handful of items a month, store subscriptions lower the final value percentage. Compare your monthly sales volume against the subscription cost and use your blended rate in this calculator.',
      },
    ],
  },
  {
    path: '/etsy-profit-calculator',
    platformName: 'Etsy',
    fee: 6.5,
    title: 'Etsy Profit Calculator — Listing & Transaction Fees | iLoveMyProfit',
    description:
      'Free Etsy profit calculator. Etsy charges 6.5% transaction fee plus listing and payment fees — enter your price and costs to see your true per-sale profit.',
    h1: 'Etsy Profit Calculator (6.5% Transaction Fee)',
    guide:
      'Etsy looks cheap at 6.5%, but that transaction fee is only one layer of a multi-part stack. Every listing costs $0.20 for four months, Etsy Payments takes its own processing percentage plus a fixed fee that varies by country, and Offsite Ads charges a further 12–15% when Etsy advertises your product and it sells — which you cannot fully opt out of once you pass a revenue threshold. Add shipping subsidies and occasional seller-imposed discounts, and an order that looked like 93% margin on paper can land closer to 75% before you have bought materials. Handmade sellers feel this most because labour is often invisible in the price. The fix is discipline: list every layer — transaction, listing, payment processing, Offsite Ads, shipping subsidy — as either a percentage or a fixed per-order cost, and run the real numbers below. If your margin after the full stack is under 25%, revisit your pricing: Etsy buyers are less price-sensitive than you think, and material or labour cost increases rarely pause for your fee structure.',
    faqs: [
      {
        q: 'What fees does Etsy charge per sale?',
        a: 'A 6.5% transaction fee, a $0.20 listing fee, Etsy Payments processing (percentage plus fixed fee, varies by country), and 12–15% Offsite Ads fee when applicable. Together they usually total 10–25% of a sale.',
      },
      {
        q: 'Is the $0.20 listing fee charged every sale?',
        a: 'It is charged per listing, renewed every four months or when the listing sells out and auto-renews. Per sale it is small, but it belongs in your cost field for accuracy.',
      },
      {
        q: 'Can I turn off Offsite Ads on Etsy?',
        a: 'Shops under $10,000 in annual sales can opt out; above that, participation is mandatory. If Offsite Ads applies to you, add 12–15% to your effective fee rate here.',
      },
    ],
  },
  {
    path: '/tiktok-shop-profit-calculator',
    platformName: 'TikTok Shop',
    fee: 6,
    title: 'TikTok Shop Profit Calculator — Commission & Fees | iLoveMyProfit',
    description:
      'Free TikTok Shop profit calculator. TikTok Shop commission runs about 6% per sale — enter your price, product cost and shipping to see your true net profit.',
    h1: 'TikTok Shop Profit Calculator (6% Commission)',
    guide:
      'TikTok Shop is the newest major marketplace and its fee structure is still moving. The core commission sits around 6% per sale, but the real cost of selling there lives elsewhere: affiliate commissions to creators — often 10–20% when you work with live sellers — subsidised flash-sale prices, shipping programme fees, and return rates that run higher than traditional e-commerce because impulse purchases dominate. None of that appears in the headline 6%. Sellers who scale on TikTok Shop successfully treat creator commissions as a marketing cost with its own line, not part of the platform fee, and they price products with enough margin to survive both the 6% commission and a 15% affiliate split. The calculator below lets you model this precisely: keep 6% as the platform fee, put your average creator commission into the fee or cost field as your strategy dictates, and check the profit left per order. If the number only works at full price with no promotions, your margin is too thin for a discount-driven, live-selling marketplace.',
    faqs: [
      {
        q: 'What commission does TikTok Shop charge?',
        a: 'Around 6% per sale in most markets, though introductory rates and market-specific structures change. Check your seller centre for the current rate and use it here.',
      },
      {
        q: 'Do affiliate commissions come out of my margin too?',
        a: 'Yes. Creator or affiliate commissions — commonly 10–20% — are paid on top of the platform commission. Model them in the cost or fee fields to see your real per-order profit.',
      },
      {
        q: 'Are TikTok Shop returns a big margin factor?',
        a: 'Impulse and live-driven purchases return more often than traditional e-commerce. Track your return rate monthly and make sure the margin on kept orders covers the cost of returned ones.',
      },
    ],
  },
  {
    path: '/upwork-fee-calculator',
    platformName: 'Upwork',
    fee: 10,
    title: 'Upwork Fee Calculator — What You Really Earn Per Job | iLoveMyProfit',
    description:
      'Free Upwork fee calculator. Upwork charges freelancers about 10% per contract — enter your project rate and costs to see what you actually take home.',
    h1: 'Upwork Fee Calculator (10% Freelancer Fee)',
    guide:
      'Upwork\'s freelancer service fee is a flat 10% of what you bill a client, deducted before the money reaches you. On a 1,000 project, 100 disappears Upwork-ward — and that is before the Connects you spend bidding on jobs, the currency conversion spread if your client pays in dollars and you are paid locally, and withdrawal fees to get the money into your bank. Freelancers who treat the posted rate as their income systematically underprice: to clear 1,000 after Upwork\'s cut, you need to bill about 1,111. The calculator below does the reverse math for you — enter what you plan to charge, keep 10% as the fee, and the live result shows your take-home. Use it before every proposal, especially fixed-price ones where scope creep quietly turns a profitable rate into minimum wage. Long-term contracts deserve a re-check too: a 10% fee on a retainer repeated twelve times a year is real money, and knowing your true hourly after-fees is the difference between a freelance business and an expensive hobby.',
    faqs: [
      {
        q: 'What percentage does Upwork take from freelancers?',
        a: 'A flat 10% service fee on what you bill each client, deducted automatically. Connects for bidding and withdrawal or conversion fees are separate costs.',
      },
      {
        q: 'How do I price an Upwork job to net my target rate?',
        a: 'Divide your target by 0.9 — to net 1,000 you must bill about 1,111. The calculator does this live: type your proposed rate and the result shows what actually lands in your account.',
      },
      {
        q: 'Are Connects and withdrawal fees included in the 10%?',
        a: 'No. Connects (proposal bids) and any withdrawal or currency conversion fees are separate. Add their monthly total as a fixed cost to see your complete effective rate.',
      },
    ],
  },
  {
    path: '/fiverr-fee-calculator',
    platformName: 'Fiverr',
    fee: 20,
    title: 'Fiverr Fee Calculator — The 20% Commission Explained | iLoveMyProfit',
    description:
      'Free Fiverr fee calculator. Fiverr takes 20% of every order — enter your gig price and costs to see your real take-home earnings per delivery.',
    h1: 'Fiverr Fee Calculator (20% Commission)',
    guide:
      'Fiverr\'s fee is the bluntest in freelancing: a flat 20% of every order, whatever its size. On a 100 gig you keep 80; on a 1,000 project you keep 800. The rate does not improve with volume, which makes it the single most important number in every Fiverr pricing decision. Layer on the buyer-side expenses you may absorb — revision rounds, rush delivery without a surcharge, order cancellations that return funds — plus withdrawal and currency conversion fees, and your effective take-home can slip below 70% of what buyers pay. Fiverr sellers who thrive price against the 20% from the start: if you want to earn 400 for a delivery, the gig must be listed at 500, and every extra revision or faster timeline should carry its own premium. Use the calculator below before you create or edit a gig — enter your listed price with 20% as the fee, and watch what actually reaches you. Then compare it against your hourly target; if the math only works at full speed with zero revisions, the price is wrong, not the workload.',
    faqs: [
      {
        q: 'How much does Fiverr take from sellers?',
        a: 'A flat 20% of every order, regardless of gig price or seller level. A 500 order pays you 400 after Fiverr\'s cut.',
      },
      {
        q: 'Does the 20% fee change with seller level?',
        a: 'No. Unlike older tiered structures, today\'s Fiverr takes 20% from every transaction whether you are a new or top-rated seller.',
      },
      {
        q: 'What other Fiverr costs should I plan for?',
        a: 'Withdrawal and currency conversion fees, optional promoted gigs spending, and refunded work on cancellations. Factor them in as fixed or percentage costs to see your true effective rate.',
      },
    ],
  },
  {
    path: '/daraz-profit-calculator',
    platformName: 'Daraz',
    fee: 12,
    title: 'Daraz Profit Calculator — Commission & COD Fees | iLoveMyProfit',
    description:
      'Free Daraz profit calculator. Daraz commission runs about 12% per sale plus COD handling — enter your price and costs to see your real net profit per order.',
    h1: 'Daraz Profit Calculator (12% Commission)',
    guide:
      'Daraz is South Asia\'s largest marketplace, and its economics reward sellers who count carefully. The commission varies by category but sits around 12% for most — yet that is only the platform\'s slice. Daraz charges payment processing on top, and because a large share of orders are cash on delivery, sellers carry COD handling fees, longer settlement cycles that strain working capital, and return-to-seller rates that are materially higher than prepaid orders. Add campaign participation — the big 11.11 and 12.12 sales demand discounts on top of commissions — and shipping subsidies, and your effective cost per order can approach 20% before you have counted the product itself. The winning approach is to run prepaid and COD orders through the calculator separately, because their economics genuinely differ: put 12% as the commission, add your COD handling as a per-order cost, and compare the margin for each order type. If a product only survives at full price on prepaid, it needs a higher list price or a lighter bundle before you scale its inventory.',
    faqs: [
      {
        q: 'What commission does Daraz charge sellers?',
        a: 'Roughly 12% in most categories, varying slightly by product type and campaign. Payment processing and COD handling fees are charged separately on top.',
      },
      {
        q: 'Why are COD orders less profitable on Daraz?',
        a: 'COD adds handling fees, delays settlement by weeks, and returns more often than prepaid. Calculate each order type separately — many products are profitable prepaid but marginal on COD.',
      },
      {
        q: 'Should I join Daraz campaign sales like 11.11?',
        a: 'Campaigns drive volume but demand extra discounts on top of commissions. Run your campaign price through this calculator first — join only if the discounted margin still clears your floor.',
      },
    ],
  },
];

export const ALL_SEO_ROUTES = [
  ...TOOL_ROUTES.map((t) => t.path),
  ...PLATFORM_ROUTES.map((p) => p.path),
];
