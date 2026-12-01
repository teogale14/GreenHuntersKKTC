import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import type { ApparelCategory, ApparelItem, GarmentSize, WeatherTag } from '../data/collection';
import { PRODUCT_TRANSLATIONS_TR } from './productTranslationsTr';

export type Language = 'en' | 'tr';

const LANG_STORAGE_KEY = 'greenhunters_lang_v1';

export const STORE_LINKS = {
  maps: 'https://maps.app.goo.gl/vx3Gh8j9LWwRPmAF7',
  instagram: 'https://www.instagram.com/green.hunters.cyprus/',
  facebook: 'https://www.facebook.com/p/Green-Hunters-61586075200043/',
  instagramHandle: '@green.hunters.cyprus',
  facebookLabel: 'Green Hunters',
} as const;

export const STORE_IMAGES = {
  exterior: './src/assets/images/store_exterior_cyprus_v2_1795529905913.webp',
  interiorRacks: './src/assets/images/store_apparel_gallery_original_lit.webp',
} as const;

const CATEGORY_LABELS_TR: Record<ApparelCategory, string> = {
  'All Apparel': 'Tüm Ürünler',
  'Kids Clothing': 'Çocuk Giyim',
  Outerwear: 'Dış Giyim',
  Trousers: 'Pantolonlar',
  'Tees & Polos': 'Tişört & Polo',
  'Long Sleeves': 'Uzun Kollu',
  Headwear: 'Şapka & Başlık',
  Footwear: 'Bot & Ayakkabı',
  'Gloves & Gear': 'Eldiven & Ekipman',
};

const WEATHER_LABELS_TR: Record<WeatherTag, string> = {
  'All Textiles': 'Tüm Kumaşlar',
  'Thermal Fleece': 'Termal Polar',
  'Softshell & Insulated': 'Softshell & Yalıtımlı',
  'Waterproof Shell': 'Su Geçirmez Kabuk',
  'Technical Camo': 'Teknik Kamuflaj',
  'Micro-Mesh': 'Mikro File',
  'Combed Jersey': 'Penye Pamuk',
  'Nubuck & Suede': 'Nubuk & Süet',
  'Ripstop & Twill': 'Ripstop & Gabardin',
  'Field Hardware & Care': 'Saha Ekipmanı & Bakım',
};

const SIZE_LABELS_TR: Partial<Record<GarmentSize, string>> = {
  '4 Yrs': '4 Yaş',
  '6 Yrs': '6 Yaş',
  '8 Yrs': '8 Yaş',
  '10 Yrs': '10 Yaş',
  '12 Yrs': '12 Yaş',
  'One Size': 'Tek Beden',
  '240 cm': '240 cm',
  '150 ml': '150 ml',
  '200 ml': '200 ml',
};

export const UI_COPY = {
  en: {
    pageTitle: 'GREENHUNTERS — Built for the Wild | Northern Cyprus Hunting & Outdoor Store',
    nav: {
      home: 'Home',
      collection: 'Featured',
      story: 'Our Story',
      kidsClothing: 'Kids Clothing',
      fullCatalog: 'Full Catalog',
      catalogCta: 'Catalog',
      standard: 'Standard',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langToggleLabel: 'Switch website language to Turkish',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
    },
    hero: {
      eyebrow: 'Northern Cyprus · Hunting & Outdoor Store',
      line1: 'GREENHUNTERS',
      line2: 'BUILT FOR THE WILD.',
      subtitle: 'Premium hunting apparel designed for those who feel at home in the outdoors.',
      cta: 'EXPLORE THE COLLECTION',
      imgAlt:
        'Hunter dressed in a GREENHUNTERS waxed cotton field jacket overlooking a misty pine ridge',
    },
    collection: {
      eyebrow: 'Featured Selection',
      heading: 'Signature field essentials from our Northern Cyprus store.',
      subcopy:
        'A curated cross-section of our seasonal outerwear, trousers, field tees, headwear, boots, and tactical gloves. Open the full catalog to browse every style, textile, and size.',
      featuredTab: 'Featured',
      exploreAll: 'Open Full Catalog',
      viewAllPrefix: 'View All',
      tablistLabel: 'Browse collection by garment category',
      catalogPrompt: 'featured highlights from our complete store range',
      browseAllCta: 'View All Items in Full Catalog',
      browseByCategory: 'Or jump straight to a category:',
    },
    story: {
      eyebrow: 'Our Story · Northern Cyprus',
      heading: 'Rooted in Northern Cyprus, outfitted for every horizon in the field.',
      lead:
        'From dawn walks across Beşparmak limestone ridges and Mesaoria scrubland to crisp autumn drives in pine forests, GREENHUNTERS was founded in Northern Cyprus to give hunters and outdoorspeople gear they can trust for decades.',
      body:
        'Our brick-and-stone store in Northern Cyprus brings trusted European field gear together under one roof—pairing brands like Beretta, Browning, and Chiruca with YDS tactical mountain boots, Spayko gamekeeper vests, and Archer Camp technical shells selected for Mediterranean and mountain climates.',
      pillarEyebrow: 'The GREENHUNTERS Standard',
      pillars: [
        {
          title: 'Tested Across Rugged Terrain',
          copy: 'Every shell jacket, waxed trouser, and stitched nubuck boot is selected to handle dense scrub, coastal squalls, and rocky steep climbs.',
        },
        {
          title: 'Complete Head-to-Boot System',
          copy: 'Coordinate moisture-wicking micro-mesh layers, thermal fleece midlayers, blaze safety headwear, tactical gloves, and Spanish field boots.',
        },
        {
          title: 'Personal Guidance in Store',
          copy: 'Visit our Northern Cyprus store to compare fits in person, size boots with field socks, and pick up essential care sprays.',
        },
      ],
      showroomLabel: 'Northern Cyprus',
      photos: {
        exteriorAlt: 'GREENHUNTERS store exterior with stone brickwork and gold signage in Northern Cyprus',
        exteriorCaption: 'GREENHUNTERS Storefront',
        interiorRacksAlt: 'Retouched interior of the GREENHUNTERS store showing walnut camo wall shelving, headwear display cabinet, and center tee racks',
        interiorRacksCaption: 'Apparel Gallery & Headwear Wall',
      },
      visitLabel: 'Visit & Follow GREENHUNTERS',
      mapsCta: 'Find Us on Google Maps',
      mapsSub: 'Northern Cyprus Store Directions',
      igCta: 'Instagram',
      fbCta: 'Facebook',
    },
    card: {
      front: 'Front',
      back: 'Back',
      inStock: 'In Stock',
      limitedRun: 'Limited Run',
      viewDetails: 'View Details',
    },
    modal: {
      of: 'of',
      closeLabel: 'Close item details',
      frontView: 'Front View',
      backView: 'Back View',
      specMaterial: 'Material & Spec',
      specProtection: 'Field Protection',
      specMill: 'Maker / Origin',
      specFit: 'Cut & Format',
      specSizing: 'Specification / Sizing',
      selectBootSize: 'Select EU Boot Size',
      selectKidsSize: 'Select Age Size',
      selectSize: 'Select Size for Fit Metrics',
      hideChart: 'Hide Size Chart',
      bootChart: 'Boot Size Chart',
      kidsChart: 'Kids Size Chart',
      sizeChart: 'Full Size Chart',
      sizeCol: 'Size',
      ageCol: 'Age',
      heightCol: 'Height (cm)',
      euCol: 'EU',
      ukCol: 'UK',
      chestCol: 'Chest (cm)',
      waistCol: 'Waist (cm)',
      sleeveCol: 'Sleeve (cm)',
      insoleCol: 'Insole (cm)',
      footbedPrefix: 'Footbed Length',
      careTitle: 'Care & Usage:',
      prev: 'Prev',
      next: 'Next',
      done: 'Done Viewing',
    },
    catalog: {
      backHome: 'Back to Home',
      eyebrow: 'GREENHUNTERS Collection',
      kidsEyebrow: 'GREENHUNTERS Youth Range',
      allTitle: 'Hunting Apparel, Footwear & Gear',
      piecesUnit: 'pieces',
      filtersButton: 'Filters',
      priceLabel: 'Price',
      allPrices: 'All Prices',
      under25: 'Under €25',
      from25to40: '€25 – €40',
      from41to60: '€41 – €60',
      over60: '€60+',
      availabilityLabel: 'Availability',
      allAvailability: 'All Availability',
      inStock: 'In Stock',
      limitedRun: 'Limited Run',
      sortLabel: 'Sort',
      sortFeatured: 'Featured',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortNameAsc: 'Name: A–Z',
      perPageLabel: 'Show',
      perPage: 'per page',
      showAll: 'Show all',
      showing: 'Showing',
      of: 'of',
      clearFilters: 'Clear all filters',
      emptyFilterTitle: 'No items match these filters.',
      emptyFilterCopy: 'Reset your active filters to browse the collection.',
      resetFilters: 'Reset Filters',
      previous: 'Previous',
      next: 'Next',
    },
    footer: {
      brandDesc:
        'GREENHUNTERS is a Northern Cyprus hunting and outdoor store offering waterproof shells, thermal fleece, mountain boots, headwear, gloves, and field care gear.',
      collectionTitle: 'Collection',
      brandTitle: 'GREENHUNTERS',
      connectTitle: 'Northern Cyprus & Social',
      mapsLink: 'Store Location · Google Maps',
      copyright: 'GREENHUNTERS · Northern Cyprus. All rights reserved.',
      tagline: 'GREENHUNTERS · Northern Cyprus · Built for the Wild',
      top: 'Top',
    },
  },
  tr: {
    pageTitle: 'GREENHUNTERS — Doğa İçin Tasarlandı | Kuzey Kıbrıs Av ve Outdoor Mağazası',
    nav: {
      home: 'Ana Sayfa',
      collection: 'Öne Çıkanlar',
      story: 'Hikayemiz',
      kidsClothing: 'Çocuk Giyim',
      fullCatalog: 'Tüm Katalog',
      catalogCta: 'Katalog',
      standard: 'Standart',
      openMenu: 'Navigasyon menüsünü aç',
      closeMenu: 'Navigasyon menüsünü kapat',
      langToggleLabel: 'Web sitesi dilini İngilizceye çevir',
      themeToDark: 'Karanlık moda geç',
      themeToLight: 'Aydınlık moda geç',
    },
    hero: {
      eyebrow: 'Kuzey Kıbrıs · Av ve Outdoor Mağazası',
      line1: 'GREENHUNTERS',
      line2: 'DOĞA İÇİN TASARLANDI.',
      subtitle: 'Açık havayı evi bilenler için tasarlanmış seçkin av ve doğa giyimi.',
      cta: 'KOLEKSİYONU KEŞFET',
      imgAlt:
        'Sisli bir çam sırtına bakan GREENHUNTERS mumlu pamuklu saha ceketi giymiş avcı',
    },
    collection: {
      eyebrow: 'Öne Çıkan Seçki',
      heading: 'Kuzey Kıbrıs mağazamızdan öne çıkan temel saha ekipmanları.',
      subcopy:
        'Dış giyim, pantolon, tişört, şapka, arazi botu ve taktik eldiven koleksiyonumuzdan seçilmiş 6 özel parça. Tüm modelleri, kumaşları ve bedenleri incelemek için kataloğa geçin.',
      featuredTab: 'Öne Çıkanlar',
      exploreAll: 'Tüm Kataloğu Aç',
      viewAllPrefix: 'Tümünü Gör:',
      tablistLabel: 'Koleksiyonu kategoriye göre filtrele',
      catalogPrompt: 'ürünlük mağaza koleksiyonumuzdan öne çıkan seçki',
      browseAllCta: 'Tüm Ürünleri Katalogda İncele',
      browseByCategory: 'Veya doğrudan bir kategoriye gidin:',
    },
    story: {
      eyebrow: 'Hikayemiz · Kuzey Kıbrıs',
      heading: 'Kuzey Kıbrıs’tan doğan, her arazide güven veren av ve outdoor mağazası.',
      lead:
        'Beşparmak’ın kayalık sırtlarından Mesarya makiliklerine ve çam ormanlarındaki serin şafak sürgünlerine kadar uzanan tecrübeyle GREENHUNTERS, yıllarca yıpranmadan eşlik edecek av ve doğa ekipmanları sunmak için Kuzey Kıbrıs’ta kuruldu.',
      body:
        'Doğal taş ve tuğla dokulu mağazamız; Beretta, Browning ve Chiruca gibi köklü Avrupa markalarını YDS taktik arazi botları, Spayko sürek yelekleri ve Archer Camp teknik dış giyim koleksiyonlarıyla tek çatı altında buluşturarak Akdeniz ve dağ iklimine uygun gerçek saha çözümleri sunar.',
      pillarEyebrow: 'GREENHUNTERS Standardı',
      pillars: [
        {
          title: 'Zorlu Arazide Test Edilmiş Kalite',
          copy: 'Her kabuk ceket, takviyeli pantolon ve nubuk arazi botu; dikenli çalılıklara, kıyı rüzgarına ve dik kayalıklara dayanacak şekilde seçilir.',
        },
        {
          title: 'Baştan Ayağa Tam Saha Sistemi',
          copy: 'Nefes alan mikro-file katmanları, termal polarları, yüksek görünürlüklü şapkaları, taktik eldivenleri ve İspanyol botlarını tek sistemde tamamlayın.',
        },
        {
          title: 'Kuzey Kıbrıs Mağazasında Birebir Deneyim',
          copy: 'Kalıpları üzerinizde görmek, arazi çoraplarıyla bot numaranızı denemek ve bakım spreylerini incelemek için Kuzey Kıbrıs mağazamızı ziyaret edin.',
        },
      ],
      showroomLabel: 'Kuzey Kıbrıs',
      photos: {
        exteriorAlt: 'Kuzey Kıbrıs’ta doğal taş cepheli ve altın harfli GREENHUNTERS mağaza dış görünümü',
        exteriorCaption: 'GREENHUNTERS Mağaza Cephesi',
        interiorRacksAlt: 'Ceviz dolaplar, kamuflaj üstler, şapka duvarı ve orta askıların yer aldığı yenilenmiş GREENHUNTERS mağaza içi',
        interiorRacksCaption: 'Giyim Galerisi & Başlık Duvarı',
      },
      visitLabel: 'GREENHUNTERS’ı Ziyaret Et ve Takip Et',
      mapsCta: 'Google Haritalar’da Yol Tarifi',
      mapsSub: 'Kuzey Kıbrıs Mağaza Konumu',
      igCta: 'Instagram',
      fbCta: 'Facebook',
    },
    card: {
      front: 'Ön',
      back: 'Arka',
      inStock: 'Stokta',
      limitedRun: 'Sınırlı Seri',
      viewDetails: 'Detayları Gör',
    },
    modal: {
      of: '/',
      closeLabel: 'Ürün detaylarını kapat',
      frontView: 'Ön Görünüm',
      backView: 'Arka Görünüm',
      specMaterial: 'Malzeme & Özellik',
      specProtection: 'Saha Koruması',
      specMill: 'Üretici / Menşei',
      specFit: 'Kalıp & Format',
      specSizing: 'Özellik / Ölçü',
      selectBootSize: 'EU Bot Numarası Seçin',
      selectKidsSize: 'Yaş Bedeni Seçin',
      selectSize: 'Ölçü Bilgisi İçin Beden Seçin',
      hideChart: 'Beden Tablosunu Gizle',
      bootChart: 'Bot Numara Tablosu',
      kidsChart: 'Çocuk Beden Tablosu',
      sizeChart: 'Tam Beden Tablosu',
      sizeCol: 'Beden',
      ageCol: 'Yaş',
      heightCol: 'Boy (cm)',
      euCol: 'EU',
      ukCol: 'UK',
      chestCol: 'Göğüs (cm)',
      waistCol: 'Bel (cm)',
      sleeveCol: 'Kol (cm)',
      insoleCol: 'İç Taban (cm)',
      footbedPrefix: 'İç Taban Uzunluğu',
      careTitle: 'Bakım & Kullanım:',
      prev: 'Önceki',
      next: 'Sonraki',
      done: 'Kapat',
    },
    catalog: {
      backHome: 'Ana Sayfaya Dön',
      eyebrow: 'GREENHUNTERS Koleksiyonu',
      kidsEyebrow: 'GREENHUNTERS Çocuk Serisi',
      allTitle: 'Av Giyimi, Bot & Saha Ekipmanı',
      piecesUnit: 'ürün',
      filtersButton: 'Filtreler',
      priceLabel: 'Fiyat',
      allPrices: 'Tüm Fiyatlar',
      under25: '€25 Altı',
      from25to40: '€25 – €40',
      from41to60: '€41 – €60',
      over60: '€60+',
      availabilityLabel: 'Stok',
      allAvailability: 'Tüm Durumlar',
      inStock: 'Stokta',
      limitedRun: 'Sınırlı Seri',
      sortLabel: 'Sırala',
      sortFeatured: 'Öne Çıkanlar',
      sortPriceAsc: 'Fiyat: Düşükten Yükseğe',
      sortPriceDesc: 'Fiyat: Yüksekten Düşüğe',
      sortNameAsc: 'İsim: A–Z',
      perPageLabel: 'Göster',
      perPage: 'ürün / sayfa',
      showAll: 'Tümünü Göster',
      showing: 'Gösterilen:',
      of: '/',
      clearFilters: 'Tüm filtreleri temizle',
      emptyFilterTitle: 'Bu filtrelere uygun ürün bulunamadı.',
      emptyFilterCopy: 'Koleksiyonu görmek için aktif filtreleri sıfırlayın.',
      resetFilters: 'Filtreleri Sıfırla',
      previous: 'Önceki',
      next: 'Sonraki',
    },
    footer: {
      brandDesc:
        'GREENHUNTERS; Kuzey Kıbrıs’ta su geçirmez kabuk ceketler, termal polarlar, dağ botları, şapka, eldiven ve saha bakım ekipmanları sunan av ve outdoor mağazasıdır.',
      collectionTitle: 'Koleksiyon',
      brandTitle: 'GREENHUNTERS',
      connectTitle: 'Kuzey Kıbrıs & Sosyal',
      mapsLink: 'Mağaza Konumu · Google Haritalar',
      copyright: 'GREENHUNTERS · Kuzey Kıbrıs. Tüm hakları saklıdır.',
      tagline: 'GREENHUNTERS · Kuzey Kıbrıs · Doğa İçin Tasarlandı',
      top: 'Yukarı',
    },
  },
} as const;

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  copy: (typeof UI_COPY)[Language];
  translateCategory: (cat: ApparelCategory) => string;
  translateWeather: (tag: WeatherTag) => string;
  translateAvailability: (av: 'In Stock' | 'Limited Run') => string;
  translateSize: (size: GarmentSize) => string;
  getLocalizedItem: (item: ApparelItem) => ApparelItem;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'tr' ? 'tr' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
    document.title = UI_COPY[lang].pageTitle;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'tr' : 'en'));

  const translateCategory = (cat: ApparelCategory) =>
    lang === 'tr' ? CATEGORY_LABELS_TR[cat] : cat;

  const translateWeather = (tag: WeatherTag) =>
    lang === 'tr' ? WEATHER_LABELS_TR[tag] : tag;

  const translateAvailability = (av: 'In Stock' | 'Limited Run') =>
    lang === 'tr' ? (av === 'In Stock' ? 'Stokta' : 'Sınırlı Seri') : av;

  const translateSize = (size: GarmentSize) =>
    lang === 'tr' ? (SIZE_LABELS_TR[size] ?? size) : size;

  const getLocalizedItem = (item: ApparelItem): ApparelItem => {
    if (lang === 'en') return item;
    const tr = PRODUCT_TRANSLATIONS_TR[item.id];
    if (!tr) return item;
    return {
      ...item,
      name: tr.name,
      origin: tr.origin,
      colorway: tr.colorway,
      fabricSummary: tr.fabricSummary,
      description: tr.description,
      specs: tr.specs,
      care: tr.care,
    };
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        copy: UI_COPY[lang],
        translateCategory,
        translateWeather,
        translateAvailability,
        translateSize,
        getLocalizedItem,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
