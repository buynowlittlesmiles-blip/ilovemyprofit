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
      'An Etsy sale can look healthy until the fees are stacked against the item in front of you. Every order carries the 6.5% transaction fee, payment processing and usually a listing fee. If Etsy brought the buyer through an Offsite Ad, add another 15%. This guide and calculator use the expensive version of that sale so you can price for the order that puts the most pressure on your margin.',
    sections: [
      {
        h2: 'The fee stack behind an Offsite Ads order',
        paragraphs: [
          'The 6.5% transaction fee is charged on the sale price, while Etsy Payments adds a country-specific percentage and fixed processing charge. The $0.20 listing fee is small on one order but worth including when you are comparing low-priced products. Offsite Ads is the big swing: a qualifying sale adds 15% of the order value before materials, postage or your own labour are paid.',
          'That 15% is not optional for shops that cross Etsy\'s annual sales threshold. Smaller shops may be able to opt out, but should still model it before scaling because a product promoted by Etsy can suddenly have a different margin from the same product sold through search. Keep organic and ad-attributed sales separate in your spreadsheet instead of hiding both inside one optimistic average.',
        ],
      },
      {
        h2: 'Price from the expensive sale, not the average sale',
        paragraphs: [
          'Start with the price you need after materials, postage and labour, then work backwards. If the product only works without Offsite Ads, it is not ready for a promotion-heavy channel. Bundles help because one fixed processing charge is spread across a larger order, while a premium price gives the 15% ad fee somewhere to land without taking your whole profit.',
          'For handmade and print-on-demand products, write down the time spent making, packing and handling customer messages. Etsy does not charge a separate labour fee, but your business still pays it. A margin that looks fine before your time is counted can be a very expensive hobby after it is counted.',
        ],
      },
    ],
    workedExample: {
      title: 'A $35 handmade item with and without Offsite Ads',
      paragraphs: [
        'Imagine a $35 handmade item with $11 in materials and $4 shipping. For a simple comparison, allow $0.20 for the listing, about $2.28 for Etsy\'s 6.5% transaction fee, and $1.30 for payment processing (3% plus a $0.25 fixed charge).',
        'Without Offsite Ads, the order leaves about $16.22 before your labour. If the buyer came through an Offsite Ad, another $5.25 is deducted and the same order leaves about $10.97. The ad-attributed sale is profitable, but it is $5.25 less profitable than the organic sale.',
      ],
      calculation: '$35 − $11 − $4 − $0.20 − $2.28 − $1.30 = $16.22 without Offsite Ads; subtract another $5.25 for the 15% ad fee to get about $10.97.',
      takeaway: 'If your shop must absorb Offsite Ads, this is the margin floor to use when setting the price. The difference is not a rounding error; it is the cost of the customer acquisition Etsy supplied.',
    },
    tableCaption: '2027 Etsy fee comparison: Standard listing vs Offsite Ads order',
    tableHead: ['Fee line', 'Standard Etsy order', 'Offsite Ads order'],
    tableRows: [
      ['Transaction fee', '6.5%', '6.5%'],
      ['Offsite Ads fee', '0%', '15%'],
      ['Listing fee', '$0.20 per listing', '$0.20 per listing'],
      ['Payment processing', '~3% + fixed fee', '~3% + fixed fee'],
      ['Percentage fees before fixed charges', '~9.5%', '~24.5%'],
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
      'The hourly rate a client sees on Upwork is not the rate you take home. Upwork removes 10% from the contract, and Connects, currency conversion and withdrawals can take another slice. A reliable quote starts with the amount you want in your pocket, then works backwards so the platform fee is a cost you planned for rather than a surprise on payout day.',
    sections: [
      {
        h2: 'Reverse-price your rate from the take-home you need',
        paragraphs: [
          'For the 10% service fee alone, divide your target net rate by 0.90. Want to keep $45 per hour? $45 ÷ 0.90 = $50 per hour on the proposal. That is the minimum quote before you account for proposal costs, unpaid admin, conversion spreads or a withdrawal charge.',
          'If those extras average $2 per working hour, add them to the net target before dividing: ($45 + $2) ÷ 0.90 = $52.22. This is not overcharging; it is the difference between a rate that looks competitive and a rate that actually pays your bills.',
        ],
      },
      {
        h2: 'Make the rate survive real project work',
        paragraphs: [
          'Hourly contracts make the calculation visible, but fixed-price work can hide it. A project quoted at 20 hours becomes a $25 hourly job if it takes 40 hours. Set a revision limit, define what counts as a change, and price meetings and project management into the hours you expect to spend.',
          'Review your effective rate monthly. Spread Connects, software, tax set-asides and withdrawal costs over paid hours, not calendar hours. If the result is below your floor, increase the quote or reduce the work that is included rather than hoping volume will repair the gap.',
        ],
      },
    ],
    workedExample: {
      title: 'Quoting for a $45 per hour net take-home rate',
      paragraphs: [
        'You want to keep $45 for every hour of client work after Upwork\'s 10% service fee. The first calculation is $45 ÷ 0.90, so your proposal rate needs to be $50 per hour. Upwork keeps $5 and you receive $45.',
        'Now assume Connects, conversion and withdrawal costs average $2 for each paid hour. Your real target is $47 before the platform fee: $47 ÷ 0.90 = $52.22. At that quote, the 10% fee leaves $47, and the extra $2 brings your practical take-home back to $45.',
      ],
      calculation: '$45 ÷ 0.90 = $50/hr before extra costs; ($45 + $2) ÷ 0.90 = $52.22/hr when the extra costs average $2/hr.',
      takeaway: 'Use $50 as the clean platform-only floor and the higher figure when your account history shows recurring costs. Your public rate should be based on the second number if $45 is a genuine minimum.',
    },
    tableCaption: '2027 Upwork reverse-pricing table: gross rate needed for target net pay',
    tableHead: ['Target net per hour', 'Gross after 10% fee', 'With $2/hr extra costs', 'Practical quote'],
    tableRows: [
      ['$35', '$38.89', '$41.11', '$41.11/hr'],
      ['$45', '$50.00', '$52.22', '$52.22/hr'],
      ['$60', '$66.67', '$68.89', '$68.89/hr'],
      ['$80', '$88.89', '$91.11', '$91.11/hr'],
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
      'Amazon\'s 15% referral fee is the line everyone remembers and the line that makes many FBA products look better than they are. Fulfilment is charged per unit, storage changes with season and inventory age, and PPC is often the price of staying visible. This calculator uses an all-in starting point so you can judge a reorder on the cash left per unit, not on the referral percentage alone.',
    sections: [
      {
        h2: 'Why the 15% referral fee is only the starting line',
        paragraphs: [
          'Amazon usually calculates the referral fee as a percentage of the sale price, with the exact rate depending on category. FBA fulfilment then takes a fixed amount based on the item\'s size and weight. Storage, returns and removal orders may not appear on every unit\'s settlement statement, but they still belong in your product-level reserve.',
          'PPC adds a second percentage to ad-attributed sales. ACOS is ad spend divided by ad revenue: a 20% ACOS means $20 of every $100 in ad sales went to advertising. Put the PPC cost beside the referral and fulfilment costs when you decide whether a product deserves another purchase order.',
        ],
      },
      {
        h2: 'Use ROI as a reorder gate, not a vanity metric',
        paragraphs: [
          'Revenue and margin tell you how the listing performed; ROI tells you what your inventory cash produced. Divide per-unit profit by landed cost to see whether the capital tied up in stock is earning enough to justify the next order. A product with a strong margin but slow sell-through can still leave cash trapped on a shelf.',
          'Run the number again after a price change, a PPC bid change or an Amazon fee update. If the product only clears your target when ads are paused, it may be a good organic item but a poor scale item.',
        ],
      },
    ],
    workedExample: {
      title: 'A $29.99 product with $7.50 landed COGS and $4.00 ad spend',
      paragraphs: [
        'Suppose one unit sells for $29.99. Landed COGS is $7.50 and PPC costs $4.00 per unit. Assume the item is small enough for a $5.25 FBA fulfilment charge and set aside no extra storage reserve for this simple example.',
        'The 15% referral fee is about $4.50. After all four lines, the unit leaves about $8.74. That is a 29.1% margin on the sale and roughly 116.6% ROI on the $7.50 landed cost, before storage, returns and tax.',
      ],
      calculation: '$29.99 − $7.50 landed COGS − $4.00 PPC − $4.50 referral − $5.25 FBA fulfilment = about $8.74 profit per unit.',
      takeaway: 'The referral fee alone would have left the product looking far stronger. Keep a reserve for storage and returns before approving a reorder, and compare the final ROI with the return you need from tied-up inventory.',
    },
    tableCaption: '2027 Amazon FBA fee & PPC cost stack on a typical sale',
    tableHead: ['Cost line', 'Typical basis', 'Example on $29.99'],
    tableRows: [
      ['Referral fee', 'About 15% of sale', '$4.50'],
      ['FBA fulfilment', 'Size and weight based', '$5.25 assumed'],
      ['PPC (ACOS)', 'Ad spend per ad sale', '$4.00'],
      ['Landed COGS', 'Supplier, freight and prep', '$7.50'],
      ['Profit before storage and returns', 'Sale minus listed costs', '$8.74'],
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
      'A Shopify or DTC store breaks even when the contribution from each order has paid for the month\'s fixed overhead. That is different from revenue break-even: a $60 order can still lose money if product, shipping, payment processing and advertising consume most of it. Use this page to connect your contribution margin, monthly order target and break-even ROAS in one view.',
    sections: [
      {
        h2: 'Contribution margin is the number that pays the bills',
        paragraphs: [
          'Contribution margin per order is selling price minus the costs that rise with each order. Include COGS, packing, shipping, payment processing and any per-order advertising cost you want the campaign to carry. The remaining dollars are what pay rent, software, salaries and other fixed overhead.',
          'Break-even orders are monthly fixed costs divided by contribution margin. That is the useful daily target: it tells the team how many completed orders are needed before the store is funding profit rather than just moving money through the checkout.',
        ],
      },
      {
        h2: 'Set a ROAS floor before you scale ads',
        paragraphs: [
          'When contribution before advertising is $38 on a $60 order, break-even ROAS is $60 ÷ $38 = 1.58. A campaign returning 1.58 is not automatically a winner; it is only covering the variable cost of the order. Your actual target should sit above that floor to leave room for refunds, discounts and fixed costs.',
          'Recalculate after shipping rates, COGS or average order value changes. The ROAS number is not a permanent benchmark for the store; it moves whenever the contribution margin moves.',
        ],
      },
    ],
    workedExample: {
      title: 'A $60 average order with $22 variable cost and $1,500 monthly overhead',
      paragraphs: [
        'Assume the average order value is $60 and COGS plus shipping is $22. The contribution margin is $38 before advertising. With $1,500 in monthly fixed costs, the store needs 1,500 ÷ 38 = 39.47, so the practical target is 40 orders per month.',
        'Forty orders is about 1.33 orders per day. The contribution-based break-even ROAS is $60 ÷ $38 = 1.58, before payment fees or ad spend are added. If payment processing or an agency fee is not already inside the $22, add it before trusting the result.',
      ],
      calculation: '$60 − $22 = $38 contribution per order; $1,500 ÷ $38 = 39.47, rounded up to 40 orders per month; $60 ÷ $38 = 1.58 break-even ROAS.',
      takeaway: 'The store does not need a vague revenue goal; it needs roughly 40 profitable orders to cover the month. Every cost left outside the $22 raises the order target and the ROAS floor.',
    },
    tableCaption: '2027 break-even order volume and ROAS reference for DTC stores',
    tableHead: ['Avg order value', 'Variable cost', 'Contribution/order', 'Break-even ROAS'],
    tableRows: [
      ['$40', '$18', '$22', '1.82'],
      ['$60', '$22', '$38', '1.58'],
      ['$80', '$35', '$45', '1.78'],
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
      'Late invoices create a cash-flow problem before they become a relationship problem. The safest approach is to use the fee written into your terms, show the calculation plainly and escalate the message in stages. This tool opens with a sample overdue invoice so you can compare the total, choose a tone and send a reminder without doing the arithmetic from scratch.',
    sections: [
      {
        h2: 'Choose a fee you can explain and defend',
        paragraphs: [
          'A flat percentage is charged once: 5% on a $1,200 invoice adds $60. A per-day percentage keeps growing with every day overdue: 1% per day adds $12 each day on that same invoice. Both can be written clearly, but a daily rate can become extreme very quickly and may be restricted by local law or contract rules.',
          'Put the rate, start date and calculation method in your quote or invoice before the work begins. Do not surprise a client with a new fee after the due date. Check the rules that apply to your business, especially for consumer work or cross-border clients, before applying any charge.',
        ],
      },
      {
        h2: 'Escalate the message, not the emotion',
        paragraphs: [
          'Days 1–7 call for a polite nudge: name the invoice, amount and due date, then ask whether anything is needed to release payment. Around days 8–15, be firm and give a specific deadline. After 30 days, send a final notice that states the total, the 48-hour deadline and the next contractual step.',
          'Keep every reminder factual and save a copy. A calm sequence gives a good client a simple way to fix an oversight while creating a clear record if you need to pause work or use a collection process later.',
        ],
      },
    ],
    workedExample: {
      title: 'A $1,200 invoice that is seven days overdue',
      paragraphs: [
        'With a 5% flat fee, the late charge is $60 and the new amount due is $1,260. With a 1% per-day fee applied for seven days, the charge is $84 and the total is $1,284. The difference is only $24 at day seven, but the daily method keeps adding $12 every day.',
        'That daily rate works out to 365% over a full year before compounding, so it may be unreasonable or unlawful depending on the agreement and jurisdiction. Use the example to show the client exactly how you arrived at the total, not to turn a small delay into a confrontation.',
      ],
      calculation: 'Flat: $1,200 × 5% = $60, so $1,200 + $60 = $1,260. Daily: $1,200 × 1% × 7 = $84, so $1,200 + $84 = $1,284.',
      takeaway: 'A flat fee is predictable and easier to communicate; a daily fee needs a tighter legal and contractual check. Whichever method your terms allow, show the original balance, rate, days and new total in the firm reminder.',
    },
    tableCaption: '2027 late-fee follow-up timeline for overdue freelance invoices',
    tableHead: ['Stage', 'When', 'Tone', 'Typical content'],
    tableRows: [
      ['1 — Polite nudge', 'Days 1–7 overdue', 'Polite', 'Invoice, amount, due date, easy-payment ask'],
      ['2 — Firm reminder', 'Days 8–15 overdue', 'Firm', 'Fee calculation and specific deadline'],
      ['3 — Final notice', 'Day 30+ overdue', 'Urgent', 'Total due, 48-hour deadline, next step'],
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
