import type { ApparelItem } from '../data/collection';

const requestedUrls = new Set<string>();
const loadedUrls = new Set<string>();
let catalogWarmupStarted = false;

export function preloadImage(
  src?: string | null,
  priority: 'high' | 'low' | 'auto' = 'auto',
): Promise<void> {
  if (!src || typeof window === 'undefined') {
    return Promise.resolve();
  }

  if (loadedUrls.has(src) || requestedUrls.has(src)) {
    return Promise.resolve();
  }

  requestedUrls.add(src);

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    if ('fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
        priority;
    }

    const done = (success: boolean) => {
      if (success) {
        loadedUrls.add(src);
      }
      resolve();
    };

    img.onload = () => done(true);
    img.onerror = () => done(false);
    img.src = src;

    if (img.complete) {
      done(true);
    }
  });
}

export async function preloadImageBatch(
  urls: Array<string | undefined | null>,
  options: {
    concurrency?: number;
    priority?: 'high' | 'low' | 'auto';
  } = {},
): Promise<void> {
  const { concurrency = 6, priority = 'low' } = options;
  const queue = Array.from(
    new Set(urls.filter((url): url is string => Boolean(url && !requestedUrls.has(url)))),
  );

  if (queue.length === 0) return;

  let cursor = 0;
  const workerCount = Math.min(concurrency, queue.length);

  const workers = Array.from({ length: workerCount }, async () => {
    while (cursor < queue.length) {
      const idx = cursor++;
      const url = queue[idx];
      await preloadImage(url, priority);
    }
  });

  await Promise.all(workers);
}

export function startAppImagePreload({
  items,
  priorityUrls,
}: {
  items: ApparelItem[];
  priorityUrls: string[];
}): void {
  if (typeof window === 'undefined' || catalogWarmupStarted) {
    return;
  }
  catalogWarmupStarted = true;

  const featuredFrontUrls = items
    .filter((item) => item.featured)
    .map((item) => item.image);

  const kidsAndInitialCatalogUrls = [
    ...items.filter((item) => item.category === 'Kids Clothing').map((item) => item.image),
    ...items.filter((item) => item.category !== 'Kids Clothing').slice(0, 12).map((item) => item.image),
  ];

  void preloadImageBatch([...priorityUrls, ...featuredFrontUrls], {
    concurrency: 6,
    priority: 'high',
  }).then(() => {
    const scheduleIdle =
      typeof window.requestIdleCallback === 'function'
        ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 1500 })
        : (cb: () => void) => window.setTimeout(cb, 250);

    scheduleIdle(() => {
      void preloadImageBatch(kidsAndInitialCatalogUrls, {
        concurrency: 4,
        priority: 'low',
      });
    });
  });
}
