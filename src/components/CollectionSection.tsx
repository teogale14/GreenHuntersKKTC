import { ArrowRight } from 'lucide-react';
import { useMemo } from 'react';
import {
  APPAREL_CATEGORIES,
  type ApparelCategory,
  type ApparelItem,
} from '../data/collection';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltProductCard } from './TiltProductCard';

interface CollectionSectionProps {
  items: ApparelItem[];
  onSelectProduct: (item: ApparelItem) => void;
  onOpenFullCatalog: (category?: ApparelCategory) => void;
}

const JUMP_CATEGORIES: ApparelCategory[] = APPAREL_CATEGORIES;

export function CollectionSection({
  items,
  onSelectProduct,
  onOpenFullCatalog,
}: CollectionSectionProps) {
  const { copy, translateCategory } = useLanguage();

  const featuredItems = useMemo(
    () => items.filter((item) => item.featured).slice(0, 6),
    [items],
  );

  const adultCatalogCount = useMemo(
    () => items.filter((item) => item.category !== 'Kids Clothing').length,
    [items],
  );

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="border-t border-[#E6E9E6] bg-white text-[#141715] transition-colors duration-200 dark:border-[#242C27] dark:bg-[#0D100E] dark:text-[#F2F4F2]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Editorial Featured Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#E6E9E6] pb-6 dark:border-[#242C27] lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6314] uppercase dark:text-[#D8B25C]">
              {copy.collection.eyebrow}
            </p>
            <h2
              id="collection-heading"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#141715] dark:text-[#F2F4F2] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {copy.collection.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#515653] dark:text-[#A3ABA6]">
              {copy.collection.subcopy}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenFullCatalog('All Apparel')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-xl bg-[#173325] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#10241A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:bg-[#1E4631] dark:hover:bg-[#275A3F] dark:focus-visible:outline-[#D8B25C] lg:self-auto"
          >
            <span>
              {copy.collection.exploreAll} ({adultCatalogCount})
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Category Quick-Jump Row: Full Catalog First, Then Kids Clothing, Then Categories */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-9">
          {JUMP_CATEGORIES.map((category) => {
            const isFullCatalog = category === 'All Apparel';
            return (
              <button
                key={category}
                type="button"
                onClick={() => onOpenFullCatalog(category)}
                className={`flex min-h-[40px] items-center justify-center rounded-xl border px-2 py-2 text-center text-[11px] font-semibold transition-all duration-150 sm:text-xs ${
                  isFullCatalog
                    ? 'border-[#173325] bg-[#173325] text-white hover:bg-[#10241A] dark:border-[#1E4631] dark:bg-[#1E4631] dark:hover:bg-[#275A3F]'
                    : 'border-[#E6E9E6] bg-[#F8F9F8] text-[#141715] hover:border-[#173325] hover:bg-[#173325] hover:text-white dark:border-[#242C27] dark:bg-[#141916] dark:text-[#E5E8E5] dark:hover:border-[#D8B25C] dark:hover:bg-[#1E4631] dark:hover:text-white'
                }`}
              >
                <span className="truncate">
                  {isFullCatalog ? copy.nav.fullCatalog : translateCategory(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Curated Featured Grid */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {featuredItems.map((item, idx) => (
            <TiltProductCard
              key={item.id}
              item={item}
              index={idx}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
