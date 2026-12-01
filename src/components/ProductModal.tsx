import { ArrowLeft, ArrowRight, Ruler, Shirt, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  type ApparelItem,
  FOOTWEAR_SIZE_GUIDE,
  type GarmentSize,
  KIDS_SIZE_GUIDE,
  SIZE_GUIDE,
} from '../data/collection';
import { useLanguage } from '../i18n/LanguageContext';
import { preloadImage } from '../utils/preloadImages';

interface ProductModalProps {
  item: ApparelItem | null;
  itemNumber?: number;
  totalCount?: number;
  neighborUrls?: string[];
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function ProductModal({
  item,
  itemNumber,
  totalCount,
  neighborUrls = [],
  onClose,
  onPrev,
  onNext,
}: ProductModalProps) {
  const {
    lang,
    copy,
    translateCategory,
    translateAvailability,
    translateSize,
    getLocalizedItem,
  } = useLanguage();

  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [activeSide, setActiveSide] = useState<'front' | 'back'>('front');

  useEffect(() => {
    if (!item) return;
    setSelectedSize(item.sizes.includes('L') ? 'L' : item.sizes[0]);
    setShowSizeGuide(false);
    setImgError(false);
    setActiveSide('front');
  }, [item?.id]);

  const neighborKey = neighborUrls.join('|');

  useEffect(() => {
    if (!item) return;
    if (item.backImage) {
      void preloadImage(item.backImage, 'high');
    }
    if (neighborKey) {
      neighborKey.split('|').forEach((url) => {
        void preloadImage(url, 'low');
      });
    }
  }, [item?.id, item?.backImage, neighborKey]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  const localized = getLocalizedItem(item);
  const isFootwear = item.category === 'Footwear';
  const isKidsClothing = item.category === 'Kids Clothing';
  const isClothing =
    item.category === 'Outerwear' ||
    item.category === 'Trousers' ||
    item.category === 'Tees & Polos' ||
    item.category === 'Long Sleeves';

  const activeSizeMetrics = isClothing
    ? SIZE_GUIDE.find((row) => row.size === selectedSize)
    : undefined;
  const activeKidsMetrics = isKidsClothing
    ? KIDS_SIZE_GUIDE.find((row) => row.size === selectedSize)
    : undefined;
  const activeFootwearMetrics = isFootwear
    ? FOOTWEAR_SIZE_GUIDE.find((row) => row.size === selectedSize)
    : undefined;

  const displayedImage =
    activeSide === 'back' && item.backImage ? item.backImage : item.image;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm dark:bg-black/75 sm:p-5"
      onClick={onClose}
    >
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-transparent bg-white text-[#141715] shadow-2xl dark:border-[#242C27] dark:bg-[#141916] dark:text-[#F2F4F2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#EFF1EF] bg-white px-4 py-2.5 dark:border-[#242C27] dark:bg-[#141916] sm:px-5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#616663] dark:text-[#A3ABA6]">
            <span className="font-semibold tracking-wider text-[#8A6314] uppercase dark:text-[#D8B25C]">
              {item.sku}
            </span>
            {typeof itemNumber === 'number' && typeof totalCount === 'number' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {itemNumber} {copy.modal.of} {totalCount}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.modal.closeLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F3F5F3] text-[#141715] transition-colors hover:bg-[#E5E8E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:bg-[#1E2621] dark:text-[#F2F4F2] dark:hover:bg-[#27322B] dark:focus-visible:outline-[#D8B25C]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left: Larger Studio Product Visual + Front/Back Switcher */}
            <div className="flex flex-col items-center justify-center border-b border-[#EFF1EF] bg-[#F8F9F8] p-3.5 dark:border-[#242C27] dark:bg-[#111513] sm:p-5 md:col-span-7 md:border-r md:border-b-0">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white dark:bg-[#EFEFEF]">
                {!imgError ? (
                  <img
                    src={displayedImage}
                    alt={`${localized.name} · ${activeSide === 'front' ? copy.modal.frontView : copy.modal.backView}`}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#616663] dark:bg-[#1B221D] dark:text-[#A3ABA6]">
                    <Shirt className="h-8 w-8 text-[#173325] dark:text-[#D8B25C]" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase">{localized.name}</span>
                  </div>
                )}
              </div>

              {item.backImage && (
                <div className="mt-3 flex items-center justify-center">
                  <div className="inline-flex items-center gap-1 rounded-xl border border-[#E2E5E2] bg-white p-1 dark:border-[#2B352E] dark:bg-[#161C18]">
                    <button
                      type="button"
                      onClick={() => setActiveSide('front')}
                      className={`min-h-[28px] rounded-lg px-3 text-[11px] font-semibold transition-colors ${
                        activeSide === 'front'
                          ? 'bg-[#173325] text-white dark:bg-[#1E4631]'
                          : 'text-[#515653] hover:text-[#141715] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2]'
                      }`}
                    >
                      {copy.modal.frontView}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSide('back')}
                      className={`min-h-[28px] rounded-lg px-3 text-[11px] font-semibold transition-colors ${
                        activeSide === 'back'
                          ? 'bg-[#173325] text-white dark:bg-[#1E4631]'
                          : 'text-[#515653] hover:text-[#141715] dark:text-[#A3ABA6] dark:hover:text-[#F2F4F2]'
                      }`}
                    >
                      {copy.modal.backView}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Compact Item Details & Size Measurements */}
            <div className="flex flex-col justify-center p-4 sm:p-5 md:col-span-5">
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-[#173325] uppercase dark:text-[#D8B25C]">
                  GREENHUNTERS · {translateCategory(item.category)}
                </p>

                <h2
                  id="pdp-modal-title"
                  className="mt-1 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#141715] dark:text-[#F2F4F2] sm:text-xl"
                >
                  {localized.name}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-lg font-semibold text-[#141715] tabular-nums dark:text-[#F2F4F2]">
                    €{item.priceEur}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#173325] dark:text-[#7FD3A2]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full border border-black/15 dark:border-white/25"
                      style={{ backgroundColor: item.swatchHex }}
                    />
                    <span>
                      {translateAvailability(item.availability)} · {localized.colorway}
                    </span>
                  </span>
                </div>

                {/* Interactive Size Selector with Category-Aware Fit Measurements */}
                <div className="mt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-wide text-[#141715] uppercase dark:text-[#F2F4F2]">
                      {item.sizes.length === 1
                        ? copy.modal.specSizing
                        : isFootwear
                          ? copy.modal.selectBootSize
                          : isKidsClothing
                            ? copy.modal.selectKidsSize
                            : copy.modal.selectSize}
                    </span>
                    {(isClothing || isKidsClothing || isFootwear) && (
                      <button
                        type="button"
                        onClick={() => setShowSizeGuide((prev) => !prev)}
                        className="inline-flex min-h-[26px] items-center gap-1 text-[11px] font-semibold text-[#173325] underline-offset-4 hover:underline dark:text-[#D8B25C]"
                      >
                        <Ruler className="h-3 w-3" aria-hidden="true" />
                        <span>
                          {showSizeGuide
                            ? copy.modal.hideChart
                            : isFootwear
                              ? copy.modal.bootChart
                              : isKidsClothing
                                ? copy.modal.kidsChart
                                : copy.modal.sizeChart}
                        </span>
                      </button>
                    )}
                  </div>

                  <div
                    className={`mt-1.5 grid gap-1.5 ${
                      item.sizes.length === 1
                        ? 'max-w-[150px] grid-cols-1'
                        : item.sizes.length === 4
                          ? 'grid-cols-2 sm:grid-cols-4'
                          : item.sizes.length === 6
                            ? 'grid-cols-3 sm:grid-cols-6'
                            : 'grid-cols-3 sm:grid-cols-5'
                    }`}
                  >
                    {item.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`min-h-[34px] rounded-lg border text-[11px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:focus-visible:outline-[#D8B25C] ${
                            active
                              ? 'border-[#173325] bg-[#173325] text-white dark:border-[#1E4631] dark:bg-[#1E4631]'
                              : 'border-[#D8DCD8] bg-white text-[#141715] hover:border-[#173325] dark:border-[#2B352E] dark:bg-[#1B221D] dark:text-[#F2F4F2] dark:hover:border-[#D8B25C]'
                          }`}
                        >
                          {isFootwear ? `EU ${size}` : translateSize(size)}
                        </button>
                      );
                    })}
                  </div>

                  {activeSizeMetrics && (
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 rounded-lg border border-[#E6E9E6] bg-[#F8F9F8] px-2.5 py-1.5 text-[11px] text-[#4B504D] dark:border-[#242C27] dark:bg-[#111513] dark:text-[#A3ABA6]">
                      <span className="font-semibold text-[#141715] dark:text-[#F2F4F2]">
                        {copy.modal.sizeCol} {activeSizeMetrics.size} (EU {activeSizeMetrics.eu})
                      </span>
                      <span className="font-mono tabular-nums">
                        {lang === 'tr'
                          ? `Göğüs ${activeSizeMetrics.chestCm} cm · Bel ${activeSizeMetrics.waistCm} cm · Kol ${activeSizeMetrics.sleeveCm} cm`
                          : `Chest ${activeSizeMetrics.chestCm} cm · Waist ${activeSizeMetrics.waistCm} cm · Sleeve ${activeSizeMetrics.sleeveCm} cm`}
                      </span>
                    </div>
                  )}

                  {activeKidsMetrics && (
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 rounded-lg border border-[#E6E9E6] bg-[#F8F9F8] px-2.5 py-1.5 text-[11px] text-[#4B504D] dark:border-[#242C27] dark:bg-[#111513] dark:text-[#A3ABA6]">
                      <span className="font-semibold text-[#141715] dark:text-[#F2F4F2]">
                        {translateSize(activeKidsMetrics.size)} ({activeKidsMetrics.heightCm} cm)
                      </span>
                      <span className="font-mono tabular-nums">
                        {lang === 'tr'
                          ? `Göğüs ${activeKidsMetrics.chestCm} cm · Bel ${activeKidsMetrics.waistCm} cm`
                          : `Chest ${activeKidsMetrics.chestCm} cm · Waist ${activeKidsMetrics.waistCm} cm`}
                      </span>
                    </div>
                  )}

                  {activeFootwearMetrics && (
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 rounded-lg border border-[#E6E9E6] bg-[#F8F9F8] px-2.5 py-1.5 text-[11px] text-[#4B504D] dark:border-[#242C27] dark:bg-[#111513] dark:text-[#A3ABA6]">
                      <span className="font-semibold text-[#141715] dark:text-[#F2F4F2]">
                        EU {activeFootwearMetrics.eu} (UK {activeFootwearMetrics.uk})
                      </span>
                      <span className="font-mono tabular-nums">
                        {copy.modal.footbedPrefix} {activeFootwearMetrics.footCm} cm
                      </span>
                    </div>
                  )}

                  {showSizeGuide && isClothing && (
                    <div className="mt-2 overflow-x-auto rounded-lg border border-[#E6E9E6] bg-[#F8F9F8] p-2 dark:border-[#242C27] dark:bg-[#111513]">
                      <table className="w-full text-left text-[11px]">
                        <thead>
                          <tr className="border-b border-[#E6E9E6] text-[#616663] dark:border-[#242C27] dark:text-[#A3ABA6]">
                            <th className="py-1 font-semibold">{copy.modal.sizeCol}</th>
                            <th className="py-1 font-semibold">{copy.modal.euCol}</th>
                            <th className="py-1 font-semibold">{copy.modal.chestCol}</th>
                            <th className="py-1 font-semibold">{copy.modal.waistCol}</th>
                            <th className="py-1 font-semibold">{copy.modal.sleeveCol}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E6E9E6] font-mono tabular-nums dark:divide-[#242C27]">
                          {SIZE_GUIDE.map((row) => (
                            <tr
                              key={row.size}
                              className={row.size === selectedSize ? 'bg-white font-semibold dark:bg-[#1B221D]' : ''}
                            >
                              <td className="py-1 font-semibold text-[#141715] dark:text-[#F2F4F2]">{row.size}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">{row.eu}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">{row.chestCm}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">{row.waistCm}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">{row.sleeveCm}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {showSizeGuide && isKidsClothing && (
                    <div className="mt-2 overflow-x-auto rounded-lg border border-[#E6E9E6] bg-[#F8F9F8] p-2 dark:border-[#242C27] dark:bg-[#111513]">
                      <table className="w-full text-left text-[11px]">
                        <thead>
                          <tr className="border-b border-[#E6E9E6] text-[#616663] dark:border-[#242C27] dark:text-[#A3ABA6]">
                            <th className="py-1 font-semibold">{copy.modal.ageCol}</th>
                            <th className="py-1 font-semibold">{copy.modal.heightCol}</th>
                            <th className="py-1 font-semibold">{copy.modal.chestCol}</th>
                            <th className="py-1 font-semibold">{copy.modal.waistCol}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E6E9E6] font-mono tabular-nums dark:divide-[#242C27]">
                          {KIDS_SIZE_GUIDE.map((row) => (
                            <tr
                              key={row.size}
                              className={row.size === selectedSize ? 'bg-white font-semibold dark:bg-[#1B221D]' : ''}
                            >
                              <td className="py-1 font-semibold text-[#141715] dark:text-[#F2F4F2]">{translateSize(row.size)}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">{row.heightCm}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">{row.chestCm}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">{row.waistCm}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {showSizeGuide && isFootwear && (
                    <div className="mt-2 overflow-x-auto rounded-lg border border-[#E6E9E6] bg-[#F8F9F8] p-2 dark:border-[#242C27] dark:bg-[#111513]">
                      <table className="w-full text-left text-[11px]">
                        <thead>
                          <tr className="border-b border-[#E6E9E6] text-[#616663] dark:border-[#242C27] dark:text-[#A3ABA6]">
                            <th className="py-1 font-semibold">EU {copy.modal.sizeCol}</th>
                            <th className="py-1 font-semibold">UK {copy.modal.sizeCol}</th>
                            <th className="py-1 font-semibold">{copy.modal.insoleCol}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E6E9E6] font-mono tabular-nums dark:divide-[#242C27]">
                          {FOOTWEAR_SIZE_GUIDE.map((row) => (
                            <tr
                              key={row.size}
                              className={row.size === selectedSize ? 'bg-white font-semibold dark:bg-[#1B221D]' : ''}
                            >
                              <td className="py-1 font-semibold text-[#141715] dark:text-[#F2F4F2]">EU {row.eu}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">UK {row.uk}</td>
                              <td className="py-1 text-[#4B504D] dark:text-[#A3ABA6]">{row.footCm} cm</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <p className="mt-3.5 border-t border-[#EFF1EF] pt-2.5 text-[11px] leading-snug text-[#616663] dark:border-[#242C27] dark:text-[#A3ABA6]">
                  <strong className="font-semibold text-[#141715] dark:text-[#F2F4F2]">{copy.modal.careTitle}</strong>{' '}
                  {localized.care}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Stepping Footer */}
        <div className="flex shrink-0 items-center gap-2.5 border-t border-[#EFF1EF] bg-white px-4 py-3 dark:border-[#242C27] dark:bg-[#141916] sm:px-5">
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label={copy.modal.prev}
              className="inline-flex h-10 min-w-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D8DCD8] bg-white px-3.5 text-xs font-semibold text-[#141715] transition-colors hover:bg-[#F7F8F7] dark:border-[#2B352E] dark:bg-[#1B221D] dark:text-[#F2F4F2] dark:hover:bg-[#232D26]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{copy.modal.prev}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-xl bg-[#173325] px-5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors duration-150 hover:bg-[#10241A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:bg-[#1E4631] dark:hover:bg-[#275A3F] dark:focus-visible:outline-[#D8B25C]"
          >
            {copy.modal.done}
          </button>

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label={copy.modal.next}
              className="inline-flex h-10 min-w-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D8DCD8] bg-white px-3.5 text-xs font-semibold text-[#141715] transition-colors hover:bg-[#F7F8F7] dark:border-[#2B352E] dark:bg-[#1B221D] dark:text-[#F2F4F2] dark:hover:bg-[#232D26]"
            >
              <span className="hidden sm:inline">{copy.modal.next}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
