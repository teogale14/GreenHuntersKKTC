import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { CatalogPage } from './components/CatalogPage';
import { CollectionSection } from './components/CollectionSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OurStorySection } from './components/OurStorySection';
import { ProductModal } from './components/ProductModal';
import {
  type ApparelCategory,
  type ApparelItem,
  COLLECTION_ITEMS,
  HERO_IMAGE,
  OFFICIAL_LOGO,
} from './data/collection';
import { LanguageProvider, STORE_IMAGES } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
import { startAppImagePreload } from './utils/preloadImages';

const CATEGORY_HASH_SLUGS: Record<ApparelCategory, string> = {
  'All Apparel': '#/catalog',
  'Kids Clothing': '#/kids',
  Outerwear: '#/catalog/outerwear',
  Trousers: '#/catalog/trousers',
  'Tees & Polos': '#/catalog/tees-polos',
  'Long Sleeves': '#/catalog/long-sleeves',
  Headwear: '#/catalog/headwear',
  Footwear: '#/catalog/footwear',
  'Gloves & Gear': '#/catalog/gloves-gear',
};

function categoryToHash(category: ApparelCategory): string {
  return CATEGORY_HASH_SLUGS[category] ?? '#/catalog';
}

function parseHashRoute(hash: string): {
  view: 'home' | 'catalog';
  category: ApparelCategory;
} {
  const normalized = hash.toLowerCase();
  if (normalized.startsWith('#/kids')) {
    return { view: 'catalog', category: 'Kids Clothing' };
  }
  const matched = (Object.entries(CATEGORY_HASH_SLUGS) as [ApparelCategory, string][]).find(
    ([cat, slug]) => cat !== 'All Apparel' && normalized === slug,
  );
  if (matched) {
    return { view: 'catalog', category: matched[0] };
  }
  if (normalized.startsWith('#/catalog')) {
    return { view: 'catalog', category: 'All Apparel' };
  }
  return { view: 'home', category: 'All Apparel' };
}

function AppShell() {
  const initialRoute = parseHashRoute(window.location.hash);
  const [view, setView] = useState<'home' | 'catalog'>(initialRoute.view);
  const [catalogCategory, setCatalogCategory] = useState<ApparelCategory>(
    initialRoute.category,
  );
  const [selectedProduct, setSelectedProduct] = useState<ApparelItem | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setCatalogCategory(next.category);
      setView(next.view);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    startAppImagePreload({
      items: COLLECTION_ITEMS,
      priorityUrls: [
        HERO_IMAGE,
        OFFICIAL_LOGO,
        STORE_IMAGES.exterior,
        STORE_IMAGES.interiorRacks,
      ],
    });
  }, []);

  const navigateToCatalog = (category: ApparelCategory = 'All Apparel') => {
    setCatalogCategory(category);
    setView('catalog');
    const targetHash = categoryToHash(category);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionId?: string) => {
    setView('home');
    if (
      window.location.hash.startsWith('#/catalog') ||
      window.location.hash.startsWith('#/kids')
    ) {
      window.location.hash = '';
    }
    window.setTimeout(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const modalItems =
    view === 'catalog'
      ? catalogCategory === 'All Apparel'
        ? COLLECTION_ITEMS.filter((item) => item.category !== 'Kids Clothing')
        : COLLECTION_ITEMS.filter((item) => item.category === catalogCategory)
      : COLLECTION_ITEMS;

  const selectedIndex = selectedProduct
    ? modalItems.findIndex((item) => item.id === selectedProduct.id)
    : -1;

  const neighborUrls =
    selectedIndex >= 0
      ? [
          modalItems[(selectedIndex - 1 + modalItems.length) % modalItems.length],
          modalItems[(selectedIndex + 1) % modalItems.length],
        ].flatMap((neighbor) =>
          neighbor.backImage ? [neighbor.image, neighbor.backImage] : [neighbor.image],
        )
      : [];

  const handlePrevProduct = () => {
    if (selectedIndex < 0) return;
    const prevIndex = (selectedIndex - 1 + modalItems.length) % modalItems.length;
    setSelectedProduct(modalItems[prevIndex]);
  };

  const handleNextProduct = () => {
    if (selectedIndex < 0) return;
    const nextIndex = (selectedIndex + 1) % modalItems.length;
    setSelectedProduct(modalItems[nextIndex]);
  };

  return (
    <div className="min-h-screen bg-white text-[#141715] transition-colors duration-200 dark:bg-[#0D100E] dark:text-[#F2F4F2]">
      <Navbar
        activeView={view}
        activeCatalogCategory={catalogCategory}
        onNavigateHome={navigateToHome}
        onNavigateCatalog={(cat = 'All Apparel') => navigateToCatalog(cat)}
      />

      {view === 'home' ? (
        <main>
          <Hero onExploreClick={() => navigateToCatalog('All Apparel')} />

          <CollectionSection
            items={COLLECTION_ITEMS}
            onSelectProduct={(item) => setSelectedProduct(item)}
            onOpenFullCatalog={(cat = 'All Apparel') => navigateToCatalog(cat)}
          />

          <OurStorySection />
        </main>
      ) : (
        <main>
          <CatalogPage
            items={COLLECTION_ITEMS}
            initialCategory={catalogCategory}
            onCategoryChange={(cat) => {
              setCatalogCategory(cat);
              const targetHash = categoryToHash(cat);
              if (window.location.hash !== targetHash) {
                window.location.hash = targetHash;
              }
            }}
            onSelectProduct={(item) => setSelectedProduct(item)}
            onBackHome={() => navigateToHome()}
          />
        </main>
      )}

      <Footer
        onSelectCategory={(category) => navigateToCatalog(category)}
        onNavigateHome={navigateToHome}
      />

      <ProductModal
        item={selectedProduct}
        itemNumber={selectedIndex >= 0 ? selectedIndex + 1 : undefined}
        totalCount={modalItems.length}
        neighborUrls={neighborUrls}
        onClose={() => setSelectedProduct(null)}
        onPrev={selectedIndex >= 0 ? handlePrevProduct : undefined}
        onNext={selectedIndex >= 0 ? handleNextProduct : undefined}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <AppShell />
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
