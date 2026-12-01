import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { type ApparelCategory } from '../data/collection';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeView: 'home' | 'catalog';
  activeCatalogCategory?: ApparelCategory;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCatalog: (category?: ApparelCategory) => void;
}

export function Navbar({
  activeView,
  activeCatalogCategory = 'All Apparel',
  onNavigateHome,
  onNavigateCatalog,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, copy } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const isKidsTabActive = activeView === 'catalog' && activeCatalogCategory === 'Kids Clothing';
  const isCatalogTabActive = activeView === 'catalog' && activeCatalogCategory !== 'Kids Clothing';

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E9E6] bg-white/92 backdrop-blur-xl transition-colors duration-200 dark:border-[#242C27] dark:bg-[#0D100E]/92">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line transparent crest + gold GREENHUNTERS wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173325] dark:focus-visible:outline-[#D8B25C] sm:gap-2.5"
        >
          <BrandLogo size="sm" />
          <span className="bg-gradient-to-r from-[#B88B28] via-[#9C721A] to-[#7B570E] bg-clip-text font-display text-[15px] font-semibold tracking-[0.12em] text-transparent dark:from-[#E7C673] dark:via-[#D4AD4E] dark:to-[#B58A28] sm:text-lg sm:tracking-[0.14em]">
            GREENHUNTERS
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className={`shrink-0 whitespace-nowrap py-1 text-xs font-semibold tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173325] dark:focus-visible:outline-[#D8B25C] ${
              activeView === 'home'
                ? 'text-[#141715] dark:text-[#F2F4F2]'
                : 'text-[#5C615E] hover:text-[#141715] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2]'
            }`}
          >
            {copy.nav.home}
          </button>

          <button
            type="button"
            onClick={() => onNavigateHome('collection')}
            className="shrink-0 whitespace-nowrap py-1 text-xs font-semibold tracking-wide text-[#5C615E] transition-colors duration-150 hover:text-[#141715] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173325] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2] dark:focus-visible:outline-[#D8B25C]"
          >
            {copy.nav.collection}
          </button>

          <button
            type="button"
            onClick={() => onNavigateHome('story')}
            className="shrink-0 whitespace-nowrap py-1 text-xs font-semibold tracking-wide text-[#5C615E] transition-colors duration-150 hover:text-[#141715] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173325] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2] dark:focus-visible:outline-[#D8B25C]"
          >
            {copy.nav.story}
          </button>

          <button
            type="button"
            onClick={() => onNavigateCatalog('Kids Clothing')}
            className={`shrink-0 whitespace-nowrap py-1 text-xs font-semibold tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173325] dark:focus-visible:outline-[#D8B25C] ${
              isKidsTabActive
                ? 'text-[#173325] underline decoration-[#9C721A] decoration-2 underline-offset-8 dark:text-[#F2F4F2] dark:decoration-[#D8B25C]'
                : 'text-[#5C615E] hover:text-[#141715] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2]'
            }`}
          >
            {copy.nav.kidsClothing}
          </button>

          <button
            type="button"
            onClick={() => onNavigateCatalog('All Apparel')}
            className={`shrink-0 whitespace-nowrap py-1 text-xs font-semibold tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173325] dark:focus-visible:outline-[#D8B25C] ${
              isCatalogTabActive
                ? 'text-[#173325] underline decoration-[#9C721A] decoration-2 underline-offset-8 dark:text-[#F2F4F2] dark:decoration-[#D8B25C]'
                : 'text-[#5C615E] hover:text-[#141715] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2]'
            }`}
          >
            {copy.nav.fullCatalog}
          </button>
        </nav>

        {/* Zone 3: Top-right persistent Dark/Light toggle + Language toggle + Catalog CTA + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label={copy.nav.langToggleLabel}
            className="inline-flex h-9 shrink-0 items-center rounded-xl border border-[#D8DCD8] bg-[#F3F5F3] p-0.5 dark:border-[#2B352E] dark:bg-[#161C18]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`h-8 shrink-0 whitespace-nowrap rounded-lg px-2 text-[11px] font-semibold tracking-wider transition-colors duration-150 sm:px-2.5 ${
                lang === 'en'
                  ? 'bg-[#173325] text-white dark:bg-[#1E4631]'
                  : 'text-[#4B504D] hover:text-[#141715] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('tr')}
              aria-pressed={lang === 'tr'}
              className={`h-8 shrink-0 whitespace-nowrap rounded-lg px-2 text-[11px] font-semibold tracking-wider transition-colors duration-150 sm:px-2.5 ${
                lang === 'tr'
                  ? 'bg-[#173325] text-white dark:bg-[#1E4631]'
                  : 'text-[#4B504D] hover:text-[#141715] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2]'
              }`}
            >
              TR
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateCatalog('All Apparel');
            }}
            className="hidden min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-xl bg-[#173325] px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors duration-150 hover:bg-[#10241A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:bg-[#1E4631] dark:hover:bg-[#275A3F] dark:focus-visible:outline-[#D8B25C] sm:inline-flex"
          >
            {copy.nav.catalogCta}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? copy.nav.themeToLight : copy.nav.themeToDark}
            title={isDark ? copy.nav.themeToLight : copy.nav.themeToDark}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D8DCD8] bg-[#F3F5F3] text-[#141715] transition-colors duration-150 hover:border-[#173325] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:border-[#2B352E] dark:bg-[#161C18] dark:text-[#D8B25C] dark:hover:border-[#D8B25C] dark:hover:bg-[#1E2621] dark:focus-visible:outline-[#D8B25C]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E2E5E2] bg-[#F7F8F7] text-[#141715] transition-colors hover:bg-[#EDF0ED] dark:border-[#2B352E] dark:bg-[#161C18] dark:text-[#F2F4F2] dark:hover:bg-[#1E2621] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E6E9E6] bg-white px-4 py-4 shadow-lg dark:border-[#242C27] dark:bg-[#111513] md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#F0F2F0] dark:divide-[#202722]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome();
              }}
              className="flex min-h-[46px] w-full items-center justify-between text-left text-sm font-semibold text-[#141715] dark:text-[#F2F4F2]"
            >
              <span>{copy.nav.home}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome('collection');
              }}
              className="flex min-h-[46px] w-full items-center justify-between text-left text-sm font-semibold text-[#141715] dark:text-[#F2F4F2]"
            >
              <span>{copy.nav.collection}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome('story');
              }}
              className="flex min-h-[46px] w-full items-center justify-between text-left text-sm font-semibold text-[#141715] dark:text-[#F2F4F2]"
            >
              <span>{copy.nav.story}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateCatalog('Kids Clothing');
              }}
              className="flex min-h-[46px] w-full items-center justify-between text-left text-sm font-semibold text-[#141715] dark:text-[#F2F4F2]"
            >
              <span>{copy.nav.kidsClothing}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateCatalog('All Apparel');
              }}
              className="flex min-h-[46px] w-full items-center justify-between text-left text-sm font-semibold text-[#173325] dark:text-[#D8B25C]"
            >
              <span>{copy.nav.fullCatalog}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
