import { ArrowRight } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { HERO_IMAGE } from '../data/collection';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';

interface HeroProps {
  onExploreClick: () => void;
}

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.05,
      staggerChildren: 0.08,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: APPLE_EASE,
    },
  },
};

export function Hero({ onExploreClick }: HeroProps) {
  const { copy } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const crestStageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setFinePointer(window.matchMedia('(pointer: fine)').matches);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const copyY = useTransform(smoothProgress, [0, 1], [0, -22]);
  const copyOpacity = useTransform(smoothProgress, [0, 0.9], [1, 0.45]);

  const photoScale = useTransform(smoothProgress, [0, 1], [1, 1.06]);
  const photoY = useTransform(smoothProgress, [0, 1], ['0%', '8%']);

  const handleCrestMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer) return;
    const rect = crestStageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetCrestTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-x-clip bg-white text-[#141715] transition-colors duration-200 dark:bg-[#0D100E] dark:text-[#F2F4F2]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px] bg-gradient-to-b from-[#F5F7F5]/85 via-white to-white dark:from-[#141A16]/90 dark:via-[#0D100E] dark:to-[#0D100E]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-14 lg:pb-18">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: copyY, opacity: copyOpacity }
            }
            className="will-change-transform lg:col-span-6"
          >
            <motion.div
              variants={prefersReducedMotion ? undefined : heroContainerVariants}
              initial={prefersReducedMotion ? false : 'hidden'}
              animate="visible"
            >
              <motion.p
                variants={prefersReducedMotion ? undefined : heroItemVariants}
                className="text-xs font-semibold tracking-[0.2em] text-[#8A6314] uppercase dark:text-[#D8B25C]"
              >
                {copy.hero.eyebrow}
              </motion.p>

              <h1
                className="mt-3.5 font-display font-semibold tracking-[-0.03em]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.8vw, 4.15rem)',
                  lineHeight: 1.04,
                  textWrap: 'balance',
                }}
              >
                <motion.span
                  variants={prefersReducedMotion ? undefined : heroItemVariants}
                  className="block bg-gradient-to-r from-[#C89D3C] via-[#9E7318] to-[#7B570E] bg-clip-text tracking-[-0.02em] text-transparent dark:from-[#EAC978] dark:via-[#D5AF54] dark:to-[#B48A2A]"
                >
                  {copy.hero.line1}
                </motion.span>
                <motion.span
                  variants={prefersReducedMotion ? undefined : heroItemVariants}
                  className="mt-1.5 block text-[#141715] dark:text-[#F2F4F2]"
                >
                  {copy.hero.line2}
                </motion.span>
              </h1>

              <motion.p
                variants={prefersReducedMotion ? undefined : heroItemVariants}
                className="mt-4 max-w-lg text-base leading-relaxed font-normal text-[#4B504D] dark:text-[#B3BBB6] sm:text-lg sm:leading-relaxed"
              >
                {copy.hero.subtitle}
              </motion.p>

              <motion.div
                variants={prefersReducedMotion ? undefined : heroItemVariants}
                className="mt-7"
              >
                <motion.button
                  type="button"
                  onClick={onExploreClick}
                  whileHover={finePointer ? { scale: 1.015 } : undefined}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.16 }}
                  className="group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#173325] px-7 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-[0_14px_30px_-10px_rgba(23,51,37,0.42)] transition-colors duration-150 hover:bg-[#10241A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173325] dark:bg-[#1E4631] dark:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)] dark:hover:bg-[#275A3F] dark:focus-visible:outline-[#D8B25C] sm:w-auto"
                >
                  <span>{copy.hero.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Full-Bleed Editorial Photo with Tucked Corner Crest (zero wasted bottom margin) */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12, ease: APPLE_EASE }}
              className="relative"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E6E9E6] bg-[#E9ECE9] shadow-[0_24px_60px_-20px_rgba(20,23,21,0.18)] dark:border-[#242C27] dark:bg-[#1B221D] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] sm:aspect-[16/12]">
                {!imgError ? (
                  <motion.div
                    style={
                      prefersReducedMotion
                        ? undefined
                        : { scale: photoScale, y: photoY }
                    }
                    className="h-full w-full will-change-transform"
                  >
                    <img
                      src={HERO_IMAGE}
                      alt={copy.hero.imgAlt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="h-full w-full bg-gradient-to-br from-[#EAEFEA] via-[#DDE4DE] to-[#CFD8D0] dark:from-[#1B221D] dark:via-[#141916] dark:to-[#0D100E]"
                  />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
                />

                {/* Prominent Circular Emblem Anchored Inside the Bottom-Right Corner */}
                <div className="perspective-stage pointer-events-auto absolute right-3.5 bottom-3.5 z-20 sm:right-5 sm:bottom-5">
                  <div
                    ref={crestStageRef}
                    onPointerMove={handleCrestMove}
                    onPointerLeave={resetCrestTilt}
                    className="preserve-3d relative flex h-28 w-28 cursor-grab items-center justify-center rounded-full border border-white/75 bg-white/95 shadow-[0_20px_42px_-12px_rgba(20,23,21,0.4)] backdrop-blur-md dark:border-[#2C362F] dark:bg-[#141916]/95 dark:shadow-[0_20px_42px_-12px_rgba(0,0,0,0.8)] sm:h-36 sm:w-36 lg:h-40 lg:w-40"
                    style={{
                      transform: finePointer
                        ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                        : undefined,
                      transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 rounded-full border border-[#C89D3C]/35"
                      style={{ transform: 'translateZ(-4px)' }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full opacity-85"
                      style={{
                        background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(200, 157, 60, 0.18), transparent 65%)`,
                        transform: 'translateZ(4px)',
                      }}
                    />
                    <div
                      style={{ transform: 'translateZ(20px)' }}
                      className="relative flex h-20 w-20 items-center justify-center sm:h-28 sm:w-28 lg:h-32 lg:w-32"
                    >
                      <BrandLogo size="lg" className="!h-full !w-full" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
