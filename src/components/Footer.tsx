import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react';
import type { ApparelCategory } from '../data/collection';
import { STORE_LINKS, useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectCategory: (category: ApparelCategory) => void;
  onNavigateHome: (sectionId?: string) => void;
}

const FOOTER_CATEGORIES: ApparelCategory[] = [
  'Kids Clothing',
  'Outerwear',
  'Trousers',
  'Tees & Polos',
  'Long Sleeves',
  'Headwear',
  'Footwear',
  'Gloves & Gear',
];

export function Footer({ onSelectCategory, onNavigateHome }: FooterProps) {
  const { copy, translateCategory } = useLanguage();

  return (
    <footer
      id="footer"
      className="border-t border-[#E6E9E6] bg-white text-[#4B504D] transition-colors duration-200 dark:border-[#242C27] dark:bg-[#0D100E] dark:text-[#A3ABA6]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="inline-flex items-center gap-2.5"
            >
              <BrandLogo size="sm" />
              <span className="bg-gradient-to-r from-[#B88B28] via-[#9C721A] to-[#7B570E] bg-clip-text font-display text-lg font-semibold tracking-[0.14em] text-transparent dark:from-[#E7C673] dark:via-[#D4AD4E] dark:to-[#B58A28]">
                GREENHUNTERS
              </span>
            </button>

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#515653] dark:text-[#A3ABA6] sm:text-sm">
              {copy.footer.brandDesc}
            </p>
          </div>

          {/* Compact Navigation & Store Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-12 lg:col-span-8">
            <div className="col-span-2 sm:col-span-5">
              <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6314] uppercase dark:text-[#D8B25C]">
                {copy.footer.collectionTitle}
              </h3>
              <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#515653] dark:text-[#A3ABA6] sm:text-sm">
                {FOOTER_CATEGORIES.map((category) => (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(category)}
                      className="min-h-[28px] text-left transition-colors hover:text-[#141715] dark:hover:text-[#F2F4F2]"
                    >
                      {translateCategory(category)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1 sm:col-span-3">
              <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6314] uppercase dark:text-[#D8B25C]">
                {copy.footer.brandTitle}
              </h3>
              <ul className="mt-2.5 space-y-1 text-xs text-[#515653] dark:text-[#A3ABA6] sm:text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome()}
                    className="min-h-[28px] text-left transition-colors hover:text-[#141715] dark:hover:text-[#F2F4F2]"
                  >
                    {copy.nav.home}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('story')}
                    className="min-h-[28px] text-left transition-colors hover:text-[#141715] dark:hover:text-[#F2F4F2]"
                  >
                    {copy.nav.story}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('All Apparel')}
                    className="min-h-[28px] text-left transition-colors hover:text-[#141715] dark:hover:text-[#F2F4F2]"
                  >
                    {copy.nav.fullCatalog}
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-1 sm:col-span-4">
              <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6314] uppercase dark:text-[#D8B25C]">
                {copy.footer.connectTitle}
              </h3>
              <ul className="mt-2.5 space-y-1 text-xs text-[#515653] dark:text-[#A3ABA6] sm:text-sm">
                <li>
                  <a
                    href={STORE_LINKS.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[28px] items-center gap-1.5 text-left transition-colors hover:text-[#173325] dark:hover:text-[#F2F4F2]"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8A6314] dark:text-[#D8B25C]" aria-hidden="true" />
                    <span>{copy.footer.mapsLink}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[28px] items-center gap-1 text-left transition-colors hover:text-[#173325] dark:hover:text-[#F2F4F2]"
                  >
                    <span>Instagram · {STORE_LINKS.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[28px] items-center gap-1 text-left transition-colors hover:text-[#173325] dark:hover:text-[#F2F4F2]"
                  >
                    <span>Facebook · {STORE_LINKS.facebookLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-3 border-t border-[#EFF1EF] pt-5 text-xs text-[#616663] dark:border-[#242C27] dark:text-[#A3ABA6] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {copy.footer.copyright}</p>
          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            <p>{copy.footer.tagline}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-xl border border-[#E2E5E2] bg-[#F8F9F8] px-3 py-1 font-semibold text-[#141715] transition-colors hover:border-[#173325] dark:border-[#2B352E] dark:bg-[#161C18] dark:text-[#F2F4F2] dark:hover:border-[#D8B25C]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.footer.top}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
