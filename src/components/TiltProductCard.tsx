import { ArrowUpRight, Shirt } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { ApparelItem } from '../data/collection';
import { useLanguage } from '../i18n/LanguageContext';
import { preloadImage } from '../utils/preloadImages';

interface TiltProductCardProps {
  item: ApparelItem;
  index: number;
  onSelect: (item: ApparelItem) => void;
}

export function TiltProductCard({
  item,
  index,
  onSelect,
}: TiltProductCardProps) {
  const { copy, translateCategory, translateAvailability, getLocalizedItem } = useLanguage();
  const localized = getLocalizedItem(item);

  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const [imgError, setImgError] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [activeSide, setActiveSide] = useState<'front' | 'back'>('front');

  useEffect(() => {
    setFinePointer(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    setActiveSide('front');
    setImgError(false);
  }, [item.id]);

  const warmBackImage = () => {
    if (item.backImage) {
      void preloadImage(item.backImage, 'low');
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!finePointer) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 6,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const displayedImage =
    activeSide === 'back' && item.backImage ? item.backImage : item.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index % 6, 5) * 0.035,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="perspective-stage h-full"
    >
      <article
        ref={cardRef}
        onClick={() => onSelect(item)}
        onPointerEnter={warmBackImage}
        onFocus={warmBackImage}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        className="group preserve-3d relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E6E9E6] bg-white transition-all duration-200 hover:border-[#CFD5CF] hover:shadow-[0_24px_48px_-18px_rgba(20,23,21,0.12)] dark:border-[#242C27] dark:bg-[#141916] dark:hover:border-[#39463D] dark:hover:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.65)]"
        style={{
          transform: finePointer
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.active ? 6 : 0}px)`
            : undefined,
          transition: tilt.active
            ? 'transform 90ms ease-out, box-shadow 200ms ease, border-color 200ms ease'
            : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms ease, border-color 200ms ease',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200 dark:mix-blend-soft-light"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.55), transparent 70%)`,
          }}
        />

        {/* 4:3 Uniform Studio Garment Frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F8F7] dark:bg-[#EFEFEF]">
          {!imgError ? (
            <img
              src={displayedImage}
              alt={`${localized.name} · ${localized.colorway}`}
              referrerPolicy="no-referrer"
              loading={item.featured || index < 9 ? 'eager' : 'lazy'}
              fetchPriority={index < 6 ? 'high' : 'auto'}
              decoding="async"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.035]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#EEF1EE] p-6 text-center text-[#616663] dark:bg-[#1B221D] dark:text-[#A3ABA6]">
              <Shirt className="h-8 w-8 text-[#173325] dark:text-[#D8B25C]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                {localized.name}
              </span>
            </div>
          )}

          {/* Front / Back View Toggle */}
          {item.backImage && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1 rounded-xl border border-[#E2E5E2] bg-white/95 p-1 shadow-xs backdrop-blur-sm dark:border-[#2C352F] dark:bg-[#141916]/92"
            >
              <button
                type="button"
                onClick={() => setActiveSide('front')}
                className={`min-h-[28px] rounded-lg px-2.5 text-[11px] font-semibold transition-colors ${
                  activeSide === 'front'
                    ? 'bg-[#173325] text-white dark:bg-[#1E4631]'
                    : 'text-[#515653] hover:text-[#141715] dark:text-[#C5CBC7] dark:hover:text-white'
                }`}
              >
                {copy.card.front}
              </button>
              <button
                type="button"
                onClick={() => setActiveSide('back')}
                className={`min-h-[28px] rounded-lg px-2.5 text-[11px] font-semibold transition-colors ${
                  activeSide === 'back'
                    ? 'bg-[#173325] text-white dark:bg-[#1E4631]'
                    : 'text-[#515653] hover:text-[#141715] dark:text-[#C5CBC7] dark:hover:text-white'
                }`}
              >
                {copy.card.back}
              </button>
            </div>
          )}
        </div>

        {/* Card Body — Crisp Studio Metadata */}
        <div className="relative z-20 flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-3 text-xs text-[#616663] dark:text-[#A3ABA6]">
              <span className="truncate font-medium tracking-wide uppercase">
                {translateCategory(item.category)} · {item.sku}
              </span>
              <span
                className={`shrink-0 font-semibold ${
                  item.availability === 'Limited Run'
                    ? 'text-[#8A6314] dark:text-[#D8B25C]'
                    : 'text-[#173325] dark:text-[#7FD3A2]'
                }`}
              >
                {translateAvailability(item.availability)}
              </span>
            </div>

            <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-[#141715] group-hover:text-[#173325] dark:text-[#F2F4F2] dark:group-hover:text-[#D8B25C] sm:text-xl">
              {localized.name}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#515653] dark:text-[#A3ABA6]">
              {localized.fabricSummary}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#EFF1EF] pt-4 dark:border-[#242C27] sm:mt-6">
            <div>
              <span className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-[#616663] dark:text-[#A3ABA6]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full border border-black/15 dark:border-white/25"
                  style={{ backgroundColor: item.swatchHex }}
                />
                <span>{localized.colorway}</span>
              </span>
              <span className="mt-0.5 block font-mono text-base font-semibold text-[#141715] tabular-nums dark:text-[#F2F4F2]">
                €{item.priceEur}
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(item);
              }}
              aria-label={`${copy.card.viewDetails}: ${localized.name}`}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#F3F5F3] px-4 py-1.5 text-xs font-semibold text-[#141715] transition-colors duration-150 group-hover:bg-[#173325] group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:bg-[#1E2621] dark:text-[#F2F4F2] dark:group-hover:bg-[#1E4631] dark:focus-visible:outline-[#D8B25C]"
            >
              <span>{copy.card.viewDetails}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </motion.div>
  );
}
