import { POOLS } from '@/data/pools';
import type { Pool, Weekday } from '@/types/pool';
import { useLanguage } from '@/i18n/LanguageContext';
import { Header } from '@/components/Header/Header';
import { Hero } from '@/components/Hero/Hero';
import { PoolCard } from '@/components/PoolCard/PoolCard';
import { Location } from '@/components/Location/Location';
import { Footer } from '@/components/Footer/Footer';

const DAY_ORDER: readonly Weekday[] = ['wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const sortPools = (pools: readonly Pool[]): Pool[] =>
  pools
    .filter((p) => p.active)
    .sort(
      (a, b) =>
        DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day) || a.startTime.localeCompare(b.startTime),
    );

const pools = sortPools(POOLS);

export const App = () => {
  const { t } = useLanguage();
  return (
    <>
      <a className="skip-link" href="#pools">
        {t.skip}
      </a>
      <Header pools={pools} />
      <main>
        <Hero count={pools.length} />
        <section id="pools" aria-label={t.heroTitle} className="pool-list">
          {pools.map((pool, i) => (
            <PoolCard key={pool.id} pool={pool} priority={i === 0} />
          ))}
        </section>
        <Location />
      </main>
      <Footer />
    </>
  );
};
