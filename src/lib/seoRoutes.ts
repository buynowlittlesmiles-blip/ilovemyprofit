import type { FaqItem } from '@/components/Faq';
import type { SemanticPageRoute } from '@/pages/SemanticCalculatorPage';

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

export const SEMANTIC_ROUTES: SemanticPageRoute[] = [
  {
    path: '/etsy-offsite-ads-profit-calculator',
    kind: 'profit',
    presetPlatform: 'Etsy Offsite Ads',
    presetFee: 21.5,
    title: 'Etsy Offsite Ads Profit Calculator (2027 Fee & Margin Tool) | iLoveMyProfit',
    description:
      'Free Etsy Offsite Ads profit calculator for 2027. Etsy takes 6.5% transaction plus 15% Offsite Ads — see your true margin per sale and price your handmade or print-on-demand products profitably.',
    h1: 'Etsy Offsite Ads Profit Calculator (2027 Fee & Margin Tool)',
    intro:
      'When a buyer arrives through an Etsy Offsite Ad, the platform takes its standard 6.5% transaction fee and adds a 15% advertising fee — 21.5% of the sale before you have counted materials, shipping or your own labour. For shops above $10,000 in annual sales, Offsite Ads participation is mandatory, so the 21.5% rate is not optional: it is a cost of doing business on Etsy at scale. This calculator pre-loads that combined rate so you can check what each advertised sale actually puts in your pocket, and price so that the worst case — every sale arriving via an ad — still clears your margin floor.',
    sections: [
      {
        h2: 'Standard Etsy vs. Offsite Ads: know which sale you are counting',
        paragraphs: [
          'A sale from Etsy search costs 6.5% plus listing and payment fees — often 10–12% all-in. The same product sold through an Offsite Ad costs 21.5% before those extras. Sellers who blend both traffic sources in one average number systematically under-price the ad-driven half of their orders. Run them separately: your organic margin is your pricing floor, and your Offsite Ads margin tells you whether advertising is building your business or just Etsy\'s.',
        ],
      },
      {
        h2: 'Print-on-demand margin tips for 2027',
        paragraphs: [
          'Print-on-demand margins are thin because the supplier takes the biggest slice. Add the 21.5% on top and a $25 shirt can leave you under $4. The fixes that work: raise retail prices to a premium niche position, bundle products to lift order value so the percentage fees matter less, and check every new design here before listing — if the margin only survives at full price with zero discounts, it is too thin for a promo-driven marketplace.',
        ],
      },
    ],
    tableCaption: '2027 Etsy fee comparison: Standard listing vs Offsite Ads order',
    tableHead: ['Fee line', 'Standard Etsy order', 'Offsite Ads order'],
    tableRows: [
      ['Transaction fee', '6.5%', '6.5%'],
      ['Offsite Ads fee', '—', '15%'],
      ['Listing fee', '$0.20 per listing', '$0.20 per listing'],
      ['Payment processing', '~3% + fixed fee', '~3% + fixed fee'],
      ['Effective rate on a $25 sale', '~10–12%', '~25–27%'],
    ],
    faqs: [
      {
        q: 'Why is the combined Etsy Offsite Ads fee 21.5%?',
        a: 'Etsy charges its standard 6.5% transaction fee on every sale, and adds a 15% Offsite Ads fee when the buyer clicked an Etsy-placed external ad. Together they take 21.5% of the sale before other costs.',
      },
      {
        q: 'Can I opt out of Offsite Ads in 2027?',
        a: 'Shops under $10,000 in annual sales can turn Offsite Ads off. Above that threshold participation is mandatory, so large shops should treat the extra 15% as a permanent cost line.',
      },
      {
        q: 'How should I price a product that sells through Offsite Ads?',
        a: 'Price so the product is still profitable at the 21.5% combined rate, then treat organic sales at ~10% as bonus margin. Use this calculator with 21.5% as your fee to find that floor.',
      },
    ],
  },
  {
    path: '/upwork-hourly-rate-calculator',
    kind: 'profit',
    presetPlatform: 'Upwork',
    presetFee: 10,
    title: 'Upwork Hourly Rate & Net Take-Home Pay Calculator (2027) | iLoveMyProfit',
    description:
      'Free Upwork hourly rate calculator for 2027. Upwork takes a 10% freelancer fee — enter your rate and costs to see your real take-home pay per hour and reverse-price any target net income.',
    h1: 'Upwork Hourly Rate & Net Take-Home Pay Calculator (2027)',
    intro:
      'Upwork\'s 10% freelancer fee comes off the top of every contract, and it is rarely the only deduction: Connects for proposals, currency conversion, and withdrawal fees all trim your effective hourly rate further. The freelancers who earn well on Upwork price backwards — they start from the take-home they need, add the platform cut, and quote the resulting rate. This calculator is pre-loaded with Upwork\'s 10% so you can check what any posted rate actually pays per hour, and work out the gross rate a target income requires.',
    sections: [
      {
        h2: 'Reverse-pricing: from target net pay to the rate you must quote',
        paragraphs: [
          'To net 1,000 after Upwork\'s 10%, you must bill about 1,111 — divide your target by 0.9. Then add the rest of the stack: a monthly Connects budget spread over your won contracts, 1–3% for currency conversion, and any fixed withdrawal fee, which hits small withdrawals hardest. Spread across a 20-hour week, these extras can quietly remove another 3–5% of your effective rate. Quote the sum, not the wish.',
        ],
      },
      {
        h2: 'Fixed-price vs hourly on Upwork in 2027',
        paragraphs: [
          'Both contract types carry the same 10% fee, but fixed-price projects carry scope risk: every unpaid revision lowers your effective hourly rate below what you calculated. Protect the rate you set here with milestone payments, a written revision limit, and change orders for anything beyond it.',
        ],
      },
    ],
    tableCaption: '2027 Upwork reverse-pricing table: gross rate needed for target net pay',
    tableHead: ['Target net per week', 'Gross to bill (÷0.9)', 'Plus ~5% extra costs', 'Rate to quote (40 hrs)'],
    tableRows: [
      ['$400', '$444', '~$467', '~$11.70/hr'],
      ['$800', '$889', '~$936', '~$23.40/hr'],
      ['$1,200', '$1,333', '~$1,400', '~$35.00/hr'],
      ['$2,000', '$2,222', '~$2,333', '~$58.30/hr'],
    ],
    faqs: [
      {
        q: 'What is Upwork\'s freelancer fee in 2027?',
        a: 'A flat 10% on everything you bill a client, deducted before payout. Connects, conversion and withdrawal fees are separate and should be added as extra costs.',
      },
      {
        q: 'How do I calculate my net hourly rate on Upwork?',
        a: 'Take your billed rate, subtract 10%, then subtract your weekly Connects and withdrawal costs divided by hours worked. This calculator does it instantly with 10% pre-loaded.',
      },
      {
        q: 'What rate should I charge to earn a specific amount?',
        a: 'Divide your target by 0.9 for the Upwork fee, then add your other costs. The reverse-pricing table above shows common weekly targets and the rates that actually deliver them.',
      },
    ],
  },
  {
    path: '/amazon-fba-roi-calculator',
    kind: 'profit',
    presetPlatform: 'Amazon FBA All-In',
    presetFee: 30,
    title: 'Amazon FBA ROI & Net Profit Margin Calculator (2027) | iLoveMyProfit',
    description:
      'Free Amazon FBA ROI calculator for 2027. With referral, fulfilment and PPC costs combined near 30% of sales, see your real per-unit ROI and net margin before you reorder inventory.',
    h1: 'Amazon FBA ROI & Net Profit Margin Calculator (2027)',
    intro:
      'Experienced FBA sellers rarely model Amazon at the headline 15% referral rate alone. Add fulfilment fees per unit, monthly and long-term storage, and the PPC spend needed to stay visible, and the all-in cost of an Amazon sale commonly lands near 30% of revenue. That is the number this calculator pre-loads, because ROI decisions — reorder or not, launch or kill — must be made against the full cost stack, not the referral line. Enter your product cost and ad spend and the live result shows the per-unit profit and ROI your inventory is really producing.',
    sections: [
      {
        h2: '2027 FBA fee & PPC ACOS breakdown',
        paragraphs: [
          'Referral fees sit near 15% in most categories. Fulfilment fees are charged per unit by size and weight tier, storage is billed monthly and climbs sharply in Q4, and advertising — measured as ACOS, advertising cost of sale — typically runs 15–30% of ad-driven revenue for competitive keywords. A product profitable at 15% can lose money at 30% all-in, which is why every reorder decision should wait for this calculation.',
        ],
      },
      {
        h2: 'Healthy ROI benchmarks for FBA sellers',
        paragraphs: [
          'Most established sellers target a minimum 25–30% ROI on landed cost per unit — if capital doubles, inventory should more than double in value after all fees. Below ~20% ROI, one returns spike, storage surcharge or ACOS creep erases the quarter. Use the margin shown here as your reorder gate: reprice, bundle, or cut ad spend until the number clears your floor before committing cash to new stock.',
        ],
      },
    ],
    tableCaption: '2027 Amazon FBA fee & PPC cost stack on a typical sale',
    tableHead: ['Cost line', 'Typical 2027 range', 'On a $30 sale'],
    tableRows: [
      ['Referral fee', '~15%', '$4.50'],
      ['FBA fulfilment fee', '$3.50–$6.00 per unit', '~$4.50'],
      ['Monthly storage', 'Small, Q4 spike', '~$0.30'],
      ['PPC (ACOS on ad sales)', '15–30% of ad revenue', '~$2.50 avg'],
      ['All-in effective cost', '~28–33%', '~$11.80'],
    ],
    faqs: [
      {
        q: 'Why use 30% instead of Amazon\'s 15% referral fee?',
        a: 'Because referral is only one line. Fulfilment, storage and PPC advertising together commonly bring the all-in cost of an FBA sale to roughly 30% of revenue, and ROI must be judged on that full stack.',
      },
      {
        q: 'What is a good ROI for Amazon FBA in 2027?',
        a: 'Most sellers treat 25–30% ROI on landed cost as the minimum for a healthy product. Below 20%, storage surcharges and ad costs can quickly turn the product unprofitable.',
      },
      {
        q: 'How does ACOS affect my FBA profit margin?',
        a: 'ACOS is ad spend divided by ad-driven revenue. At 25% ACOS, a quarter of your ad-sale revenue goes to Amazon\'s ad platform — fold it into the fee field to see the true margin per unit.',
      },
    ],
  },
  {
    path: '/ecommerce-break-even-roas-calculator',
    kind: 'breakeven',
    presetFixed: '80000',
    presetPrice: '1800',
    presetCost: '1000',
    title: 'E-Commerce Break-Even ROAS & Monthly Order Goal Calculator (2027) | iLoveMyProfit',
    description:
      'Free break-even ROAS calculator for Shopify and DTC stores in 2027. Enter fixed costs, order value and cost per order to see the orders per day you need — and the ROAS floor your ads must beat.',
    h1: 'E-Commerce Break-Even ROAS & Monthly Order Goal Calculator (2027)',
    intro:
      'For a Shopify or DTC store, break-even is two numbers that move together: the orders per month you need to cover fixed overhead, and the return on ad spend (ROAS) below which paid traffic loses money. This calculator opens pre-loaded with a realistic e-commerce cost structure — fixed overhead, average order value, and per-order fulfilment cost — so you can see your daily order target immediately, then read the ROAS formula section below to find the ad-performance floor every campaign must clear.',
    sections: [
      {
        h2: 'The break-even ROAS formula for Shopify & DTC stores',
        paragraphs: [
          'Break-even ROAS = selling price ÷ gross profit per order. If your average order is 1,800 with 1,000 of product, packaging and delivery cost, gross profit is 800 and break-even ROAS is 2.25 — every advertising dollar must return at least 2.25 in revenue before it contributes to fixed costs. Campaigns above that floor are building the business; campaigns below it are subsidised by your other sales.',
        ],
      },
      {
        h2: 'From break-even to monthly order goals',
        paragraphs: [
          'Once paid traffic clears break-even ROAS, your fixed costs are covered by the contribution margin of the orders it brings. Divide your monthly fixed costs by profit per order to get the break-even order count, then divide by 30 for the daily target shown above. Profit begins exactly where that daily number ends — every order beyond it is margin you can reinvest or take.',
        ],
      },
    ],
    tableCaption: '2027 break-even order volume & ROAS reference for DTC stores',
    tableHead: ['Avg order value', 'Cost per order', 'Profit/order', 'Break-even ROAS'],
    tableRows: [
      ['$25', '$15', '$10', '2.50'],
      ['$50', '$30', '$20', '2.50'],
      ['$75', '$45', '$30', '2.50'],
      ['$100', '$55', '$45', '2.22'],
    ],
    faqs: [
      {
        q: 'What is break-even ROAS?',
        a: 'It is the return on ad spend at which a campaign neither makes nor loses money: selling price divided by gross profit per order. Ads below it drain profit; ads above it build it.',
      },
      {
        q: 'How do I calculate the orders I need per month?',
        a: 'Divide monthly fixed costs by profit per order. The calculator above does this live — enter your overhead, order value and per-order cost to see the monthly and daily targets.',
      },
      {
        q: 'Does break-even ROAS include platform fees?',
        a: 'It should. Payment processing and platform fees are part of cost per order, so include them before dividing — otherwise your break-even ROAS will look better than it really is.',
      },
    ],
  },
  {
    path: '/late-fee-calculator-invoices',
    kind: 'invoice',
    presetLateFee: '5',
    presetSample: true,
    title: 'Free Invoice Late Fee Calculator & Overdue Payment Reminder (2027) | iLoveMyProfit',
    description:
      'Free invoice late fee calculator for 2027. See exactly what a 1.5% monthly or 5% flat late fee adds to an overdue invoice, then generate a polite, firm or urgent payment reminder instantly.',
    h1: 'Free Invoice Late Fee Calculator & Overdue Payment Reminder (2027)',
    intro:
      'A late fee only works when it is calculated, documented and communicated calmly. This tool opens pre-loaded with an overdue sample invoice and a 5% flat late fee so you can immediately see how the fee changes the total payable, watch the days-overdue counter, and read a payment reminder written in the tone you choose. Adjust the numbers to your own invoice and copy the message or download a formal PDF notice — the fee is only added once the due date has actually passed, so a not-yet-due invoice always shows zero.',
    sections: [
      {
        h2: 'Standard freelance late-fee percentages: 1.5% monthly vs 5% flat',
        paragraphs: [
          'The most common structure is 1.5% per month on the overdue balance — about 18% annualised, defensible in most jurisdictions because it mirrors standard commercial interest. Flat fees are simpler: 5% of the invoice after 30 days, applied once. Monthly compounding recovers more on long overdue accounts; a flat 5% is easier to explain and less likely to sour a relationship. Whichever you choose, it must appear in your invoice terms before the invoice is issued — retrospective late fees are rarely enforceable.',
        ],
      },
      {
        h2: 'The 3-stage follow-up timeline that gets invoices paid',
        paragraphs: [
          'Stage one, days 1–7 overdue: a polite nudge that assumes an oversight. Stage two, days 8–15: a firm reminder naming the amount, the due date, and a specific deadline, with the late fee stated. Stage three, day 30+: a final urgent notice with a 48-hour deadline and the named next step — collections or service pause. Escalating on schedule, in writing, settles the large majority of overdue invoices without ever reaching stage three.',
        ],
      },
    ],
    tableCaption: '2027 late-fee follow-up timeline for overdue freelance invoices',
    tableHead: ['Stage', 'When', 'Tone', 'Typical content'],
    tableRows: [
      ['1 — Polite nudge', 'Days 1–7 overdue', 'Polite', 'Amount, due date, easy-payment ask'],
      ['2 — Firm reminder', 'Days 8–15 overdue', 'Firm', 'Late fee applied, 3-day deadline'],
      ['3 — Final notice', 'Day 30+ overdue', 'Urgent', '48-hour deadline, collections warning'],
    ],
    faqs: [
      {
        q: 'How much late fee can I charge on an invoice?',
        a: 'Common practice is 1.5% per month or a one-time 5% flat fee, but the rate must be agreed in your invoice terms in advance. Check local rules — some jurisdictions cap commercial late interest.',
      },
      {
        q: 'When does the late fee start applying?',
        a: 'From the day after the due date for monthly structures, or after the grace period you specified for flat fees. This calculator only adds the fee once the due date has passed.',
      },
      {
        q: 'Should the late fee be in the payment reminder message?',
        a: 'Yes, from the firm stage onward. Stating the fee and the new total payable makes the deadline concrete — the templates here include it automatically whenever a late fee applies.',
      },
    ],
  },
];

export const ALL_SEO_ROUTES = [
  ...TOOL_ROUTES.map((t) => t.path),
  ...PLATFORM_ROUTES.map((p) => p.path),
];
