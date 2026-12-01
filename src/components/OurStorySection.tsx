import {
  ArrowUpRight,
  Compass,
  Layers,
  MapPin,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { STORE_IMAGES, STORE_LINKS, useLanguage } from '../i18n/LanguageContext';

function InstagramGlyph({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3z" />
    </svg>
  );
}

export function OurStorySection() {
  const { copy } = useLanguage();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const markError = (key: string) =>
    setImgErrors((prev) => ({ ...prev, [key]: true }));

  const pillarIcons = [ShieldCheck, Layers, Compass];

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-t border-[#E6E9E6] bg-[#F8F9F8] text-[#141715] transition-colors duration-200 dark:border-[#242C27] dark:bg-[#111513] dark:text-[#F2F4F2]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Top Row: Clean Editorial Story + Visit Store Card */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8A6314] uppercase dark:text-[#D8B25C]">
              {copy.story.eyebrow}
            </p>
            <h2
              id="story-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#141715] dark:text-[#F2F4F2] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {copy.story.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed font-medium text-[#141715] dark:text-[#E5E8E5] sm:text-base sm:leading-relaxed">
              {copy.story.lead}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#515653] dark:text-[#A3ABA6]">
              {copy.story.body}
            </p>
          </motion.div>

          {/* Compact Store Visit & Social Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, delay: 0.05 }}
            className="rounded-2xl border border-[#E6E9E6] bg-white p-5 dark:border-[#242C27] dark:bg-[#161C18] sm:p-6 lg:col-span-5"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8A6314] uppercase dark:text-[#D8B25C]">
              {copy.story.visitLabel}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#141715] dark:text-[#F2F4F2]">
              {copy.story.mapsSub}
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={STORE_LINKS.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-3 rounded-xl bg-[#173325] px-4 py-2.5 text-white transition-colors hover:bg-[#10241A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:bg-[#1E4631] dark:hover:bg-[#275A3F] dark:focus-visible:outline-[#D8B25C]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D8B25C]" aria-hidden="true" />
                  <span className="truncate text-xs font-semibold tracking-wider uppercase">
                    {copy.story.mapsCta}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={STORE_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-[#D8DCD8] bg-[#F8F9F8] px-3.5 py-2 text-xs font-semibold text-[#141715] transition-colors hover:border-[#173325] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:border-[#2B352E] dark:bg-[#1B221D] dark:text-[#F2F4F2] dark:hover:border-[#D8B25C] dark:hover:bg-[#222B25]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <InstagramGlyph className="h-4 w-4 shrink-0 text-[#173325] dark:text-[#D8B25C]" />
                    <span className="truncate">{copy.story.igCta}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#616663] dark:text-[#A3ABA6]" aria-hidden="true" />
                </a>

                <a
                  href={STORE_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-[#D8DCD8] bg-[#F8F9F8] px-3.5 py-2 text-xs font-semibold text-[#141715] transition-colors hover:border-[#173325] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173325] dark:border-[#2B352E] dark:bg-[#1B221D] dark:text-[#F2F4F2] dark:hover:border-[#D8B25C] dark:hover:bg-[#222B25]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <FacebookGlyph className="h-4 w-4 shrink-0 text-[#173325] dark:text-[#D8B25C]" />
                    <span className="truncate">{copy.story.fbCta}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#616663] dark:text-[#A3ABA6]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Middle Row: Balanced 2-Column Store Gallery (16:9 Storefront + 3:4 Real Store Gallery) */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36 }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E9E6] bg-white dark:border-[#242C27] dark:bg-[#161C18] md:col-span-8"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAEFEA] dark:bg-[#1B221D] md:aspect-auto md:h-[420px] lg:h-[460px]">
              {!imgErrors.exterior ? (
                <img
                  src={STORE_IMAGES.exterior}
                  alt={copy.story.photos.exteriorAlt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  onError={() => markError('exterior')}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#515653] dark:text-[#A3ABA6]">
                  <Store className="h-7 w-7 text-[#173325] dark:text-[#D8B25C]" aria-hidden="true" />
                </div>
              )}
            </div>
            <figcaption className="flex items-center justify-between gap-3 border-t border-[#EFF1EF] px-4 py-3 text-xs font-medium text-[#515653] dark:border-[#242C27] dark:text-[#A3ABA6]">
              <span className="truncate font-semibold text-[#141715] dark:text-[#F2F4F2]">
                {copy.story.photos.exteriorCaption}
              </span>
              <span className="shrink-0 font-semibold text-[#8A6314] dark:text-[#D8B25C]">
                {copy.story.showroomLabel}
              </span>
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, delay: 0.05 }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E9E6] bg-white dark:border-[#242C27] dark:bg-[#161C18] md:col-span-4"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#EAEFEA] dark:bg-[#1B221D] md:aspect-auto md:h-[420px] lg:h-[460px]">
              {!imgErrors.racks ? (
                <img
                  src={STORE_IMAGES.interiorRacks}
                  alt={copy.story.photos.interiorRacksAlt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  onError={() => markError('racks')}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[#515653] dark:text-[#A3ABA6]">
                  <Store className="h-7 w-7 text-[#173325] dark:text-[#D8B25C]" aria-hidden="true" />
                </div>
              )}
            </div>
            <figcaption className="flex items-center justify-between gap-3 border-t border-[#EFF1EF] px-4 py-3 text-xs font-medium text-[#515653] dark:border-[#242C27] dark:text-[#A3ABA6]">
              <span className="truncate font-semibold text-[#141715] dark:text-[#F2F4F2]">
                {copy.story.photos.interiorRacksCaption}
              </span>
              <span className="shrink-0 font-semibold text-[#8A6314] dark:text-[#D8B25C]">
                {copy.story.showroomLabel}
              </span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Bottom Row: Compact 3-Column Field Standards */}
        <div
          id="heritage"
          className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E6E9E6] pt-6 dark:border-[#242C27] md:grid-cols-3 md:gap-6"
        >
          {copy.story.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            return (
              <div key={pillar.title} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E6E9E6] bg-white text-[#8A6314] dark:border-[#242C27] dark:bg-[#161C18] dark:text-[#D8B25C]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold text-[#141715] dark:text-[#F2F4F2] sm:text-sm">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#515653] dark:text-[#A3ABA6]">
                    {pillar.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
