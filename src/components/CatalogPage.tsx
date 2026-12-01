import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  APPAREL_CATEGORIES,
  type ApparelCategory,
  type ApparelItem,
} from '../data/collection';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltProductCard } from './TiltProductCard';

interface CatalogPageProps {
  items: ApparelItem[];
  initialCategory: ApparelCategory;
  onCategoryChange: (category: ApparelCategory) => void;
  onSelectProduct: (item: ApparelItem) => void;
  onBackHome: () => void;
}

type SortOrder = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
type PageSize = 12 | 24 | 100;
type PriceTier = 'all' | 'under-25' | '25-40' | '41-60' | 'over-60';
type AvailabilityFilter = 'all' | 'In Stock' | 'Limited Run';

interface FilterOption<T extends string | number> {
  value: T;
  label: string;
}

interface FilterMenuProps<T extends string | number> {
  label: string;
  value: T;
  options: FilterOption<T>[];
  isFiltered?: boolean;
  onChange: (value: T) => void;
}

function FilterMenu<T extends string | number>({
  label,
  value,
  options,
  isFiltered = false,
  onChange,
}: FilterMenuProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${selectedOption.label}`}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex h-10 w-full items-center justify-between gap-2.5 rounded-xl border px-3.5 text-xs transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:focus-visible:outline-[#D8B25C] sm:w-auto ${
          isFiltered
            ? 'border-[#173325] bg-[#173325]/[0.06] font-semibold text-[#173325] dark:border-[#D8B25C] dark:bg-[#D8B25C]/10 dark:text-[#F2F4F2]'
            : 'border-[#D8DCD8] bg-white font-medium text-[#141715] hover:border-[#173325] dark:border-[#2B352E] dark:bg-[#161C18] dark:text-[#F2F4F2] dark:hover:border-[#D8B25C]'
        }`}
      >
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          <span className="text-[#616663] dark:text-[#A3ABA6]">{label}:</span>
          <span className="truncate font-semibold">{selectedOption.label}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#616663] transition-transform duration-150 dark:text-[#A3ABA6] ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute right-0 left-0 z-30 mt-1.5 min-w-[190px] overflow-hidden rounded-xl border border-[#E2E5E2] bg-white p-1 shadow-[0_18px_40px_-14px_rgba(20,23,21,0.18)] dark:border-[#2B352E] dark:bg-[#161C18] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)] sm:left-auto"
        >
          {options.map((option) => {
            const active = option.value === value;
            return (
              <button
                key={String(option.value)}
                role="option"
                type="button"
                aria-selected={active}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                  active
                    ? 'bg-[#173325]/10 font-semibold text-[#173325] dark:bg-[#1E4631]/60 dark:text-[#D8B25C]'
                    : 'font-medium text-[#141715] hover:bg-[#F3F5F3] dark:text-[#E5E8E5] dark:hover:bg-[#1E2621]'
                }`}
              >
                <span className="truncate">{option.label}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function CatalogPage({
  items,
  initialCategory,
  onCategoryChange,
  onSelectProduct,
  onBackHome,
}: CatalogPageProps) {
  const { lang, copy, translateCategory, getLocalizedItem } = useLanguage();
  const [priceTier, setPriceTier] = useState<PriceTier>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [pageSize, setPageSize] = useState<PageSize>(24);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setPriceTier('all');
    setAvailabilityFilter('all');
    setCurrentPage(1);
  }, [initialCategory]);

  useEffect(() => {
    setCurrentPage(1);
  }, [priceTier, availabilityFilter, sortOrder, pageSize]);

  const activeSecondaryFilterCount =
    (priceTier !== 'all' ? 1 : 0) + (availabilityFilter !== 'all' ? 1 : 0);

  const hasAnyFilter =
    initialCategory !== 'All Apparel' || activeSecondaryFilterCount > 0;

  const resetAllFilters = () => {
    onCategoryChange('All Apparel');
    setPriceTier('all');
    setAvailabilityFilter('all');
  };

  const matchesCategoryList = useMemo(
    () =>
      APPAREL_CATEGORIES.filter((category) => category !== 'Kids Clothing'),
    [],
  );

  const filteredItems = useMemo(() => {
    const list = items.filter((item) => {
      const matchesCategory =
        initialCategory === 'All Apparel'
          ? item.category !== 'Kids Clothing'
          : item.category === initialCategory;
      const matchesPrice =
        priceTier === 'all' ||
        (priceTier === 'under-25' && item.priceEur < 25) ||
        (priceTier === '25-40' && item.priceEur >= 25 && item.priceEur <= 40) ||
        (priceTier === '41-60' && item.priceEur >= 41 && item.priceEur <= 60) ||
        (priceTier === 'over-60' && item.priceEur > 60);
      const matchesAvailability =
        availabilityFilter === 'all' || item.availability === availabilityFilter;

      return matchesCategory && matchesPrice && matchesAvailability;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.priceEur - b.priceEur);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.priceEur - a.priceEur);
    }
    if (sortOrder === 'name-asc') {
      const locale = lang === 'tr' ? 'tr' : 'en';
      return [...list].sort((a, b) =>
        getLocalizedItem(a).name.localeCompare(getLocalizedItem(b).name, locale),
      );
    }
    return list;
  }, [items, initialCategory, priceTier, availabilityFilter, sortOrder, lang, getLocalizedItem]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isKidsView = initialCategory === 'Kids Clothing';

  const priceOptions: FilterOption<PriceTier>[] = [
    { value: 'all', label: copy.catalog.allPrices },
    { value: 'under-25', label: copy.catalog.under25 },
    { value: '25-40', label: copy.catalog.from25to40 },
    { value: '41-60', label: copy.catalog.from41to60 },
    { value: 'over-60', label: copy.catalog.over60 },
  ];

  const availabilityOptions: FilterOption<AvailabilityFilter>[] = [
    { value: 'all', label: copy.catalog.allAvailability },
    { value: 'In Stock', label: copy.catalog.inStock },
    { value: 'Limited Run', label: copy.catalog.limitedRun },
  ];

  const sortOptions: FilterOption<SortOrder>[] = [
    { value: 'featured', label: copy.catalog.sortFeatured },
    { value: 'price-asc', label: copy.catalog.sortPriceAsc },
    { value: 'price-desc', label: copy.catalog.sortPriceDesc },
    { value: 'name-asc', label: copy.catalog.sortNameAsc },
  ];

  const pageSizeOptions: FilterOption<PageSize>[] = [
    { value: 12, label: `12 ${copy.catalog.perPage}` },
    { value: 24, label: `24 ${copy.catalog.perPage}` },
    { value: 100, label: copy.catalog.showAll },
  ];

  return (
    <div className="min-h-screen bg-white text-[#141715] transition-colors duration-200 dark:bg-[#0D100E] dark:text-[#F2F4F2]">
      {/* Clean Catalog Header */}
      <div className="border-b border-[#E6E9E6] bg-[#F8F9F8] dark:border-[#242C27] dark:bg-[#111513]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[38px] items-center gap-2 text-xs font-semibold tracking-wider text-[#515653] uppercase transition-colors hover:text-[#173325] dark:text-[#A3ABA6] dark:hover:text-[#D8B25C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.catalog.backHome}</span>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8A6314] uppercase dark:text-[#D8B25C]">
                {isKidsView ? copy.catalog.kidsEyebrow : copy.catalog.eyebrow}
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#141715] dark:text-[#F2F4F2] sm:text-5xl">
                {initialCategory === 'All Apparel'
                  ? copy.catalog.allTitle
                  : translateCategory(initialCategory)}
              </h1>
            </div>

            <div className="shrink-0 font-mono text-xs font-medium text-[#515653] tabular-nums dark:text-[#A3ABA6]">
              {filteredItems.length} {copy.catalog.piecesUnit}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filter Workspace */}
      <div className="border-b border-[#E6E9E6] bg-white dark:border-[#242C27] dark:bg-[#0D100E]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          {!isKidsView && (
            <div className="flex items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label={copy.collection.tablistLabel}
                className="flex flex-1 items-center gap-1 overflow-x-auto rounded-xl bg-[#F3F5F3] p-1 no-scrollbar dark:bg-[#161C18]"
              >
                {matchesCategoryList.map((category) => {
                  const isActive = initialCategory === category;
                  return (
                    <button
                      key={category}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => onCategoryChange(category)}
                      className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 ${
                        isActive
                          ? 'bg-white text-[#141715] shadow-xs dark:bg-[#232D26] dark:text-[#F2F4F2]'
                          : 'text-[#5C615E] hover:text-[#141715] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2]'
                      }`}
                    >
                      {translateCategory(category)}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D8DCD8] bg-white px-3.5 text-xs font-semibold text-[#141715] transition-colors hover:border-[#173325] dark:border-[#2B352E] dark:bg-[#161C18] dark:text-[#F2F4F2] dark:hover:border-[#D8B25C] md:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.catalog.filtersButton}</span>
                {activeSecondaryFilterCount > 0 && (
                  <span className="font-mono text-[11px] text-[#173325] tabular-nums dark:text-[#D8B25C]">
                    ({activeSecondaryFilterCount})
                  </span>
                )}
              </button>
            </div>
          )}

          <div
            className={`${
              isKidsView
                ? 'flex flex-col justify-between gap-3 sm:flex-row sm:items-center'
                : `${
                    mobileFiltersOpen
                      ? 'mt-3.5 block border-t border-[#EFF1EF] pt-3.5 dark:border-[#242C27]'
                      : 'hidden'
                  } md:mt-3.5 md:flex md:items-center md:justify-between md:border-t md:border-[#EFF1EF] md:pt-3.5 dark:md:border-[#242C27]`
            }`}
          >
            <div className="hidden items-center gap-3 text-xs text-[#616663] dark:text-[#A3ABA6] md:flex">
              <span className="font-mono tabular-nums">
                {copy.catalog.showing}{' '}
                {filteredItems.length === 0 ? 0 : startIndex + 1}–
                {Math.min(startIndex + pageSize, filteredItems.length)} {copy.catalog.of}{' '}
                {filteredItems.length}
              </span>
              {hasAnyFilter && !isKidsView && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="font-semibold text-[#173325] underline-offset-4 hover:underline dark:text-[#D8B25C]"
                >
                  {copy.catalog.clearFilters}
                </button>
              )}
              {isKidsView && activeSecondaryFilterCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setPriceTier('all');
                    setAvailabilityFilter('all');
                  }}
                  className="font-semibold text-[#173325] underline-offset-4 hover:underline dark:text-[#D8B25C]"
                >
                  {copy.catalog.clearFilters}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
              <FilterMenu
                label={copy.catalog.priceLabel}
                value={priceTier}
                options={priceOptions}
                isFiltered={priceTier !== 'all'}
                onChange={setPriceTier}
              />

              <FilterMenu
                label={copy.catalog.availabilityLabel}
                value={availabilityFilter}
                options={availabilityOptions}
                isFiltered={availabilityFilter !== 'all'}
                onChange={setAvailabilityFilter}
              />

              <FilterMenu
                label={copy.catalog.sortLabel}
                value={sortOrder}
                options={sortOptions}
                isFiltered={sortOrder !== 'featured'}
                onChange={setSortOrder}
              />

              <FilterMenu
                label={copy.catalog.perPageLabel}
                value={pageSize}
                options={pageSizeOptions}
                onChange={setPageSize}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#616663] dark:text-[#A3ABA6] md:hidden">
          <span className="font-mono tabular-nums">
            {copy.catalog.showing}{' '}
            {filteredItems.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + pageSize, filteredItems.length)} {copy.catalog.of}{' '}
            {filteredItems.length}
          </span>

          {(isKidsView ? activeSecondaryFilterCount > 0 : hasAnyFilter) && (
            <button
              type="button"
              onClick={() => {
                setPriceTier('all');
                setAvailabilityFilter('all');
                if (!isKidsView) {
                  onCategoryChange('All Apparel');
                }
              }}
              className="min-h-[34px] font-semibold text-[#173325] underline-offset-4 hover:underline dark:text-[#D8B25C]"
            >
              {copy.catalog.clearFilters}
            </button>
          )}
        </div>

        {paginatedItems.length === 0 ? (
          <div className="rounded-2xl border border-[#E6E9E6] bg-[#F8F9F8] px-6 py-16 text-center dark:border-[#242C27] dark:bg-[#141916] sm:py-20">
            <p className="font-display text-2xl font-semibold text-[#141715] dark:text-[#F2F4F2]">
              {copy.catalog.emptyFilterTitle}
            </p>
            <p className="mt-2 text-sm text-[#515653] dark:text-[#A3ABA6]">
              {copy.catalog.emptyFilterCopy}
            </p>
            <button
              type="button"
              onClick={() => {
                setPriceTier('all');
                setAvailabilityFilter('all');
                if (!isKidsView) {
                  onCategoryChange('All Apparel');
                }
              }}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-[#173325] px-6 py-2 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#10241A] dark:bg-[#1E4631] dark:hover:bg-[#275A3F]"
            >
              {copy.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {paginatedItems.map((item, idx) => (
              <TiltProductCard
                key={item.id}
                item={item}
                index={idx}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Catalog pagination"
            className="mt-12 flex flex-wrap items-center justify-center gap-2 border-t border-[#E6E9E6] pt-8 dark:border-[#242C27] sm:mt-14 sm:pt-10"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#D8DCD8] bg-white px-4 text-xs font-semibold text-[#141715] transition-colors hover:bg-[#F7F8F7] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2B352E] dark:bg-[#161C18] dark:text-[#F2F4F2] dark:hover:bg-[#1E2621]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>{copy.catalog.previous}</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  aria-current={page === safePage ? 'page' : undefined}
                  onClick={() => handlePageChange(page)}
                  className={`inline-flex h-11 min-w-[44px] items-center justify-center rounded-xl px-3 font-mono text-xs font-semibold tabular-nums transition-colors ${
                    page === safePage
                      ? 'bg-[#173325] text-white dark:bg-[#1E4631]'
                      : 'bg-[#F3F5F3] text-[#4B504D] hover:bg-[#E5E8E5] dark:bg-[#161C18] dark:text-[#A3ABA6] dark:hover:bg-[#232D26] dark:hover:text-[#F2F4F2]'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#D8DCD8] bg-white px-4 text-xs font-semibold text-[#141715] transition-colors hover:bg-[#F7F8F7] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2B352E] dark:bg-[#161C18] dark:text-[#F2F4F2] dark:hover:bg-[#1E2621]"
            >
              <span>{copy.catalog.next}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
