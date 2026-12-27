import { useEffect } from 'react';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { CookieBanner } from '@/components/CookieBanner';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateDirectory } from '@/components/AffiliateShowcase';
import { Faq } from '@/components/Faq';
import { ProfitCalculator } from '@/components/tools/ProfitCalculator';
import { PLATFORM_ROUTES, type PlatformRoute } from '@/lib/seoRoutes';

export default function PlatformCalculatorPage({ route }: { route: PlatformRoute }) {
  useEffect(() => {
    document.title = route.title;
  }, [route]);

  return (
    <>
      <NavBar />
      <main id="main-content">
        <section aria-label="Platform profit calculator" className="mx-auto max-w-7xl px-4 pt-8 sm:pt-12">
          <header className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              {route.h1}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {route.description}
            </p>
          </header>

          <div className="mt-8">
            <ProfitCalculator presetPlatform={route.platformName} presetFee={route.fee} />
          </div>
        </section>

        <div className="mx-auto mt-8 max-w-7xl px-4">
          <AdSlot id="ad-slot-1" label="Advertisement" />
        </div>

        <section aria-label={`${route.platformName} fee guide`} className="mx-auto max-w-3xl px-4 py-12">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            {route.platformName} Fees: What Sellers Actually Pay
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{route.guide}</p>

          <div className="mt-10">
            <Faq items={route.faqs} title={`${route.platformName} Fee FAQs`} />
          </div>
        </section>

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

export { PLATFORM_ROUTES };
