import type { ApparelItem } from '../data/collection';

export type ProductTranslationTr = Pick<
  ApparelItem,
  'name' | 'origin' | 'colorway' | 'fabricSummary' | 'description' | 'specs' | 'care'
>;

export const PRODUCT_TRANSLATIONS_TR: Record<string, ProductTranslationTr> = {
  'arcter-olive-hunting-fleece-jacket': {
    name: 'Arcter Tam Fermuarlı Avcı Polar Ceketi',
    origin: 'Teknik Mikro Polar',
    colorway: 'Taktik Haki',
    fabricSummary:
      'Dik yaka, çift açılı fermuarlı cep ve vücuda oturan dikişlere sahip 320 gsm tüylenmez mikro polar.',
    description:
      'Sessiz şafak yürüyüşleri ve serin orman beklemeleri için üretilmiştir. Ergonomik yüksek dik yaka, mat siyah tam ön fermuar, iki adet fermuarlı el ısıtıcı cep ve etek ucunda sade Arcter amblemi içerir.',
    specs: {
      weight: '320 gsm Sessiz Termal Polar',
      weatherProtection: 'Rüzgar Kesici Şardonlu İç Yüzey',
      mill: 'Arcter Saha Bölümü',
      fit: 'Ergonomik Saha Kesimi',
    },
    care: '30°C hassas programda yıkayın. Ütülemeyin ve kurutma makinesine atmayın.',
  },
  'fish-oin-waterproof-storm-jacket-charcoal': {
    name: 'Fish Oin Su Geçirmez Fırtına Yağmurluk',
    origin: 'Isıl Bantlı Fırtına Kabuğu',
    colorway: 'Antrasit Füme',
    fabricSummary:
      'Göğüs ve sırt reflektör şeritli, çift fermuarlı cepli ve elastik manşetli katlanabilir su geçirmez kapüşonlu yağmurluk.',
    description:
      'Yağışlı kıyı yürüyüşleri, göl geçişleri ve sağanak yağmurlar için tasarlanmıştır. Hafif dikiş bantlı su geçirmez naylon kumaş, ayarlanabilir kapüşon ve ikonik sırt damla logosuyla tam koruma sağlar.',
    specs: {
      weight: '165 gsm Dikiş Bantlı Ripstop',
      weatherProtection: '%100 Su ve Rüzgar Geçirmez Kabuk',
      mill: 'Saha İklim Bölümü',
      fit: 'Katlanabilir Dış Kabuk Kesimi',
    },
    care: 'Nemli bezle silin veya yumuşatıcısız 30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'arcter-blaze-orange-driven-fleece-jacket': {
    name: 'Arcter Sürek Avı Yüksek Görünürlüklü Polar Ceket',
    origin: 'Yüksek Görünürlüklü Polar',
    colorway: 'Fosforlu Turuncu',
    fabricSummary:
      'Kontrast siyah biye, fermuar donanımı ve şekillendirilmiş dikişlere sahip 320 gsm sürek avı turuncu polar.',
    description:
      'Yüksek görünürlük ve sessiz hareketin zorunlu olduğu sürek avları için geliştirilmiştir. Mat turuncu tüylenmez polar gövdeyi siyah elastik manşetler ve çift fermuarlı yan ceplerle birleştirir.',
    specs: {
      weight: '320 gsm Yüksek Görünürlüklü Polar',
      weatherProtection: 'Sürek Avı Görünürlüğü ve Isı Yalıtımı',
      mill: 'Arcter Saha Bölümü',
      fit: 'Aktif Sürek Avı Kesimi',
    },
    care: '30°C soğuk programda ayrı yıkayın. Isı kaynaklarından uzakta asarak kurutun.',
  },
  'packable-waterproof-shell-trousers-olive': {
    name: 'Su Geçirmez Saha Yağmurluk Pantolonu — Haki',
    origin: 'Su Geçirmez Fırtına Naylonu',
    colorway: 'Taktik Haki',
    fabricSummary:
      'Esnek lastikli bel ve paçalarda dikey fırtına fermuarı bulunan katlanabilir su geçirmez dış pantolon.',
    description:
      'Dağ havası bozduğunda arazi pantolonu ve bot üzerine hızla giyilmek üzere tasarlanmıştır. Elastik bel bandı ve botları çıkarmadan giymeyi kolaylaştıran yan paça fermuarlarına sahiptir.',
    specs: {
      weight: '160 gsm Su Geçirmez Kabuk Naylon',
      weatherProtection: 'Bantlı Su İtici Yağmur Bariyeri',
      mill: 'Saha İklim Bölümü',
      fit: 'Bot Üstü Rahat Kabuk Kesimi',
    },
    care: '30°C soğuk suda durulayın. Doğrudan ısıdan uzakta asarak kurutun.',
  },
  'packable-waterproof-shell-trousers-charcoal': {
    name: 'Su Geçirmez Saha Yağmurluk Pantolonu — Antrasit',
    origin: 'Su Geçirmez Fırtına Naylonu',
    colorway: 'Antrasit Füme',
    fabricSummary:
      'Lastikli bel bandı ve alt paça fermuar açıklıklarına sahip mat antrasit su geçirmez yağmurluk pantolonu.',
    description:
      'Antrasit fırtına ceketinin tamamlayıcı alt parçasıdır. Sırt çantası cebine sığacak kadar kompakt katlanır; dikey paça fermuarları sayesinde botları çözmeden rahatça giyilir.',
    specs: {
      weight: '160 gsm Su Geçirmez Kabuk Naylon',
      weatherProtection: 'Bantlı Su İtici Yağmur Bariyeri',
      mill: 'Saha İklim Bölümü',
      fit: 'Bot Üstü Rahat Kabuk Kesimi',
    },
    care: '30°C soğuk suda durulayın. Doğrudan ısıdan uzakta asarak kurutun.',
  },
  'beretta-trident-olive-field-tee': {
    name: 'Beretta Trident Saha Tişörtü — Haki',
    origin: 'Ring İplik Penye Pamuk',
    colorway: 'Adaçayı Hakisi',
    fabricSummary:
      'Göğüs ve sırtında mercan kırmızısı Beretta üç dişli zıpkın baskısı bulunan 210 gsm adaçayı haki penye tişört.',
    description:
      'Sıcak sezon poligon günleri ve avcı yelekleri altına konforlu katmanlama için üretilmiştir. Güçlendirilmiş ribana yaka ve net Beretta amblem baskısıyla uzun ömürlü kullanım sunar.',
    specs: {
      weight: '210 gsm Penye Pamuk Süprem',
      weatherProtection: 'Nefes Alan Gün Boyu Poligon Konforu',
      mill: 'Gardone Val Trompia / İtalya',
      fit: 'Klasik Bisiklet Yaka Kesim',
    },
    care: '30°C tersten yıkayın. Baskıyı korumak için asarak kurutun.',
  },
  'beretta-trident-black-field-tee': {
    name: 'Beretta Trident Saha Tişörtü — Siyah',
    origin: 'Ring İplik Penye Pamuk',
    colorway: 'Obsidyen Siyah',
    fabricSummary:
      'Ön ve arkada mercan kırmızısı Beretta trident baskılı 210 gsm mat siyah penye saha tişörtü.',
    description:
      'Çekme yapmayan 210 gsm ring iplik pamuktan üretilmiştir. Formunu koruyan ribana yakası ve yüksek çözünürlüklü Beretta logosuyla hem arazide hem günlük kullanımda idealdir.',
    specs: {
      weight: '210 gsm Penye Pamuk Süprem',
      weatherProtection: 'Nefes Alan Gün Boyu Konfor',
      mill: 'Gardone Val Trompia / İtalya',
      fit: 'Klasik Bisiklet Yaka Kesim',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'browning-buckmark-black-field-tee': {
    name: 'Browning Buckmark Saha Tişörtü — Siyah',
    origin: 'Ring İplik Penye Pamuk',
    colorway: 'Obsidyen Siyah',
    fabricSummary:
      'Göğsünde ikonik altın sarısı Buckmark logosu ve sırtında Browning yazısı taşıyan 210 gsm siyah pamuklu tişört.',
    description:
      'Dayanıklı 210 gsm pamuklu penye dokuyu sol göğüste klasik sarı Buckmark amblemi ve sırt omuz baskısıyla buluşturan poligon ve arazi klasiği.',
    specs: {
      weight: '210 gsm Penye Pamuk Süprem',
      weatherProtection: 'Nefes Alan Poligon & Saha Kumaşı',
      mill: 'Browning Heritage Field',
      fit: 'Klasik Bisiklet Yaka Kesim',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'browning-buckmark-olive-field-tee': {
    name: 'Browning Buckmark Saha Tişörtü — Haki',
    origin: 'Ring İplik Penye Pamuk',
    colorway: 'Taktik Haki',
    fabricSummary:
      'Mat siyah Buckmark göğüs ve sırt baskısına sahip 210 gsm taktik haki penye avcı tişörtü.',
    description:
      'Ormanlık arazide düşük görünürlüklü siyah Browning Buckmark baskısı sunan sade haki tişört. Sıcak dönem saha ve poligon çalışmaları için üretilmiştir.',
    specs: {
      weight: '210 gsm Penye Pamuk Süprem',
      weatherProtection: 'Nefes Alan Orman Konforu',
      mill: 'Browning Heritage Field',
      fit: 'Klasik Bisiklet Yaka Kesim',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'loc-olive-micro-mesh-hunting-polo': {
    name: 'Loç Mikro-File Avcı Polo Tişört — Haki',
    origin: 'Nefes Alan Delikli Pike',
    colorway: 'Taktik Haki',
    fabricSummary:
      'İki düğmeli patı ve etek ucunda dokuma Loç armasıyla öne çıkan 195 gsm havalandırmalı mikro-file avcı polo tişört.',
    description:
      'Sıcak orman yürüyüşleri ve aktif köpek eğitimi için tasarlanmıştır. Nem uzaklaştıran haki mikro-file pike kumaş ve tok ribana yakaya sahiptir.',
    specs: {
      weight: '195 gsm Havalandırmalı Mikro-File',
      weatherProtection: 'Hızlı Kuruyan Yüksek Hava Akışı',
      mill: 'Loç Outdoor Atölyesi',
      fit: 'Özel Spor Polo Kesimi',
    },
    care: '30°C hassas programda yıkayın. Asarak kurutun.',
  },
  'loc-blaze-orange-micro-mesh-polo': {
    name: 'Loç Mikro-File Yüksek Görünürlüklü Polo — Turuncu',
    origin: 'Yüksek Görünürlüklü Delikli Pike',
    colorway: 'Fosforlu Turuncu',
    fabricSummary:
      'İki düğmeli yakalı ve dokuma Loç armalı 195 gsm fosforlu turuncu nefes alabilen mikro-file polo.',
    description:
      'Sıcak havalarda hava akışından ödün vermeden sürek avı güvenliği sunar. Delikli pike kumaşı teri hızla dışarı atar.',
    specs: {
      weight: '195 gsm Yüksek Görünürlüklü Mikro-File',
      weatherProtection: 'Hızlı Kuruyan Yüksek Görünürlük Dokusu',
      mill: 'Loç Outdoor Atölyesi',
      fit: 'Özel Spor Polo Kesimi',
    },
    care: '30°C soğuk programda yıkayın. Asarak kurutun.',
  },
  'browning-buckmark-black-long-sleeve': {
    name: 'Browning Buckmark Uzun Kollu Tişört — Siyah',
    origin: 'Ağır Gramajlı Saha Penyesi',
    colorway: 'Obsidyen Siyah',
    fabricSummary:
      'Yüksek kontrastlı sarı Buckmark göğüs ve sırt baskılı 230 gsm düz manşetli siyah uzun kollu tişört.',
    description:
      'Serin sabahlar için tasarlanmış bu model, sol göğüste Buckmark amblemi ve omuz hattında tam boy Browning yazısı taşır. Yelek altı kullanım için açık manşetlidir.',
    specs: {
      weight: '230 gsm Ağır Gramajlı Penye',
      weatherProtection: 'Serin Sabah Katman Ağırlığı',
      mill: 'Browning Heritage Field',
      fit: 'Rahat Açık Manşet Kesim',
    },
    care: '30°C tersten yıkayın. Kurutma makinesi kullanmayın.',
  },
  'browning-buckmark-olive-long-sleeve': {
    name: 'Browning Buckmark Uzun Kollu Tişört — Haki',
    origin: 'Ribana Manşetli Saha Penyesi',
    colorway: 'Taktik Haki',
    fabricSummary:
      'Bilekleri kavrayan ribana manşetli ve mat siyah Browning göğüs/sırt baskılı 235 gsm haki uzun kollu.',
    description:
      'Ormanlık arazide temel katman olarak tasarlanmıştır. Sıkı ribana bilek manşetleri rüzgar ve esintiyi içeri almaz.',
    specs: {
      weight: '235 gsm Şardonlu Saha Penyesi',
      weatherProtection: 'Rüzgar Kesici Ribana Manşet Yapısı',
      mill: 'Browning Heritage Field',
      fit: 'Ribana Manşetli Saha Kesimi',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'beretta-trident-olive-long-sleeve': {
    name: 'Beretta Trident Uzun Kollu Tişört — Haki',
    origin: 'Ribana Manşetli Saha Penyesi',
    colorway: 'Adaçayı Hakisi',
    fabricSummary:
      'Esnek ribana bilek manşetli ve mercan kırmızısı Beretta trident baskılı 240 gsm adaçayı haki uzun kollu.',
    description:
      'Bilekte sabit duran çift dikişli manşetlerle donatılmış orta ağırlıkta atıcılık tişörtü. Ön ve arkada Beretta amblemi yer alır.',
    specs: {
      weight: '240 gsm Ring İplik Uzun Kollu',
      weatherProtection: 'Mevsim Geçişi Termal Katman',
      mill: 'Gardone Val Trompia / İtalya',
      fit: 'Ribana Manşetli Saha Kesimi',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'beretta-trident-black-long-sleeve': {
    name: 'Beretta Trident Uzun Kollu Tişört — Siyah',
    origin: 'Ribana Manşetli Saha Penyesi',
    colorway: 'Obsidyen Siyah',
    fabricSummary:
      'Net Beretta göğüs ve sırt baskısına sahip 240 gsm jet siyah ribana manşetli uzun kollu üst.',
    description:
      'Avcı yeleği veya polar ceket altında pürüzsüz duracak şekilde kesilmiştir. Yoğun 240 gsm pamuklu doku sıcaklık sağlarken bilek manşetleri toplanmayı önler.',
    specs: {
      weight: '240 gsm Ring İplik Uzun Kollu',
      weatherProtection: 'Mevsim Geçişi Termal Katman',
      mill: 'Gardone Val Trompia / İtalya',
      fit: 'Ribana Manşetli Saha Kesimi',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'loc-olive-long-sleeve-mesh-polo': {
    name: 'Loç Mikro-File Uzun Kollu Polo — Haki',
    origin: 'Nefes Alan Delikli Pike',
    colorway: 'Taktik Haki',
    fabricSummary:
      'İki düğmeli yaka patı ve düz manşetleriyle 205 gsm havalandırmalı uzun kollu haki avcı polo.',
    description:
      'Tam kol güneş ve çalı korumasını yüksek nefes alabilirlikle birleştirir. Tok yakası ve hızlı kuruyan pike örgüsüyle aktif saha günleri içindir.',
    specs: {
      weight: '205 gsm Havalandırmalı Mikro-File',
      weatherProtection: 'Nem Atıcı Tam Kol Koruması',
      mill: 'Loç Outdoor Atölyesi',
      fit: 'Özel Spor Kesim',
    },
    care: '30°C hassas programda yıkayın. Asarak kurutun.',
  },
  'archer-game-pouch-hunting-field-coat-olive': {
    name: 'Archer Camp Av Torbalı Saha Ceketi',
    origin: 'Ağır Kanvas & Kapitone Omuz',
    colorway: 'Saha Hakisi',
    fabricSummary:
      'Baklava kapitone omuzlu, çift göğüs D-halkalı, çıtçıtlı kargo cepli ve işlemeli arka av torbalı saha montu.',
    description:
      'Tüm gün süren arazi avları ve köpek eğitmenleri için geliştirilmiştir. Çalıya dayanıklı mat haki dokuma kumaş, fişek cepleri ve ferma köpeği nakışlı geniş arka av torbası sunar.',
    specs: {
      weight: '340 gsm Çalıya Dayanıklı Kanvas',
      weatherProtection: 'Su İtici Omuz & Arka Av Torbası',
      mill: 'Archer Camp Heritage',
      fit: 'Arazi & Köpek Eğitmeni Kesimi',
    },
    care: '30°C soğuk hassas programda yıkayın. Asarak kurutun.',
  },
  'archer-hybrid-puffer-knit-insulated-jacket': {
    name: 'Archer Camp Hibrit Kapitone-Örgü Yalıtımlı Ceket',
    origin: 'Şişme Panel & Waffle Örgü',
    colorway: 'Taş Vizon & Yosun Haki',
    fabricSummary:
      'Hafif kapitone gövde panellerini esnek haki waffle-örgü yan paneller ve kol altı ekleriyle birleştiren ceket.',
    description:
      'Hem gövde sıcaklığı hem sınırsız omuz hareketi gereken tırmanışlı avlar için üretilmiştir. Göğüs rüzgarı keserken yan örgü paneller fazla ısıyı tahliye eder.',
    specs: {
      weight: '280 gsm Hibrit Termal Dolgu',
      weatherProtection: 'Rüzgar Kesici Gövde & Esnek Örgü',
      mill: 'Archer Camp Teknik',
      fit: 'Atletik Dağcı Kesimi',
    },
    care: '30°C soğuk hassas programda yıkayın. Ütülemeyin.',
  },
  'archer-slate-hooded-softshell-jacket': {
    name: 'Archer Camp Antrasit Kapüşonlu Softshell',
    origin: '3 Katmanlı Esnek Softshell',
    colorway: 'Arduvaz Füme & Limon Detay',
    fabricSummary:
      'Yüksek kontrastlı arma, göğüs harita cebi ve şekillendirilmiş arka robaya sahip fırtına kapüşonlu esnek softshell.',
    description:
      'Rüzgarlı sırtlar ve açık bek noktaları için modern koruyucu kabuk. Aşınmaya dirençli mat arduvaz membran kumaş ve üç panelli fırtına kapüşonuna sahiptir.',
    specs: {
      weight: '310 gsm 3 Katmanlı Softshell',
      weatherProtection: 'Rüzgar Geçirmez & Su İtici DWR',
      mill: 'Archer Camp Teknik',
      fit: 'Eklem Hareketli Fırtına Kesimi',
    },
    care: 'Yumuşatıcısız 30°C yıkama yapın. Asarak kurutun.',
  },
  'archer-olive-quilted-yoke-fleece-jacket': {
    name: 'Archer Camp Kapitone Omuzlu Polar Ceket',
    origin: 'Kapitone Takviyeli Mikro Polar',
    colorway: 'Orman Hakisi',
    fabricSummary:
      'Baklava kapitone naylon omuz robası ve aşınmaya dirençli dirsek yamalarıyla güçlendirilmiş sessiz polar ceket.',
    description:
      'Tüfek askısı sürtünmesine ve dikenli çalılıklara dayanacak şekilde tasarlanmıştır. Kalın sessiz polar, takviyeli omuz ve dirsek panelleriyle birleşir.',
    specs: {
      weight: '340 gsm Takviyeli Polar',
      weatherProtection: 'Aşınma Korumalı Omuz & Dirsek',
      mill: 'Archer Camp Heritage',
      fit: 'Klasik Orman Kesimi',
    },
    care: '30°C hassas programda yıkayın. Asarak kurutun.',
  },
  'archer-coyote-tactical-multi-pocket-fleece': {
    name: 'Archer Camp Çöl Kahvesi Çok Cepli Taktik Polar',
    origin: 'Ağır Gramajlı Polar',
    colorway: 'Çöl Toprağı Kahverengi',
    fabricSummary:
      'Çift kol cırt paneli, önkol fermuar cebi ve ayarlanabilir manşetlere sahip çok cepli keşif poları.',
    description:
      'Soğuk yüksek kule beklemeleri ve bol ekipmanlı sabah avları için geliştirilmiştir. Kol cepleri, pusula cebi ve ısı tutan dik yaka detayı sunar.',
    specs: {
      weight: '360 gsm Ağır Polar Kumaş',
      weatherProtection: 'Yüksek Soğuk Hava Yalıtımı',
      mill: 'Archer Camp Teknik',
      fit: 'Fonksiyonel Katman Kesimi',
    },
    care: '30°C soğuk programda yıkayın. Düz zeminde kurutun.',
  },
  'arcter-charcoal-sculpted-fleece-jacket': {
    name: 'Arcter Tam Fermuarlı Avcı Poları — Antrasit',
    origin: 'Teknik Mikro Polar',
    colorway: 'Kömür Grisi',
    fabricSummary:
      'Dik yaka, tam kontrast fermuar ve açılı el ceplerine sahip 320 gsm antrasit mikro polar.',
    description:
      'Sevilen Arcter saha polarının koyu gri versiyonu. Dış kabukların altında veya kamp alanında sessiz, sıcak ve şık bir kullanım sunar.',
    specs: {
      weight: '320 gsm Sessiz Termal Polar',
      weatherProtection: 'Rüzgar Kesici Şardonlu İç Yüzey',
      mill: 'Arcter Saha Bölümü',
      fit: 'Ergonomik Saha Kesimi',
    },
    care: '30°C hassas programda yıkayın. Ütülemeyin.',
  },
  'autumn-oak-leaf-camo-pullover-hoodie': {
    name: 'Sonbahar Meşe Yaprağı Kamuflajlı Polar Kapüşonlu',
    origin: 'Şardonlu Kamuflaj Polar',
    colorway: 'Meşe Kabuğu & Kehribar',
    fabricSummary:
      'Geniş kanguru cepli ve astarlı kapüşonlu gerçekçi meşe kabuğu kamuflajlı sweatshirt.',
    description:
      'Geç sonbahar ağaçlık dokusuna kusursuz uyum sağlar. Yumuşak şardonlu iç yüzey vücut ısısını hapsederken 3D kabuk ve yaprak deseni silüeti gizler.',
    specs: {
      weight: '310 gsm Şardonlu Kamuflaj Polar',
      weatherProtection: 'Gizlilik Odaklı Sıcak Katman',
      mill: 'Woodland Camo Studio',
      fit: 'Rahat Kapüşonlu Kesim',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'archer-marsh-reed-quarter-zip-pullover': {
    name: 'Archer Camp Sazlık Desenli Yarım Fermuarlı Üst',
    origin: 'Performans Kamuflaj İnterlok',
    colorway: 'Sazlık Kahvesi',
    fabricSummary:
      'Göğsünde yeşil Archer Camp nakışı bulunan hafif sazlık desenli balıkçı yaka yarım fermuarlı üst.',
    description:
      'Ördek gümeleri ve şafak sazlık yürüyüşleri için üretilmiştir. Pürüzsüz esnek dokusu tulum ve yelek altına sürtünmeden oturur.',
    specs: {
      weight: '220 gsm Nem Atıcı İnterlok',
      weatherProtection: 'Sulak Alan Gizliliği & Hava Akışı',
      mill: 'Archer Camp Teknik',
      fit: 'Atletik Yarım Fermuarlı Kesim',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-blaze-honeycomb-waffle-quarter-zip': {
    name: 'Archer Camp Petek Örgü Yarım Fermuarlı — Turuncu',
    origin: 'Petek Dokulu Termal Örgü',
    colorway: 'Fosforlu Turuncu',
    fabricSummary:
      'Siyah fermuar detayı ve arka geyik boynuzu amblemi taşıyan yüksek görünürlüklü petek örgü termal üst.',
    description:
      'Sürek avı güvenlik turuncusunu, yürüyüş sırasında ısıyı dengede tutan hava kanallı petek termal örgü teknolojisiyle birleştirir.',
    specs: {
      weight: '260 gsm Petek Termal Örgü',
      weatherProtection: 'Nefes Alan Sürek Avı Yalıtımı',
      mill: 'Archer Camp Teknik',
      fit: 'Aktif Yarım Fermuarlı Kesim',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-olive-honeycomb-collared-quarter-zip': {
    name: 'Archer Camp Yakalı Petek Örgü Üst — Haki',
    origin: 'Petek Dokulu Termal Örgü',
    colorway: 'Yosun Haki',
    fabricSummary:
      'Göğsünde dokuma kare arma bulunan devrik yakalı, haki petek dokulu yarım fermuarlı triko üst.',
    description:
      'Kulübede şık, arazide teknik. Yapılandırılmış haki petek örgü ve şık fermuarlı yaka patı ile soğuk günlerde çok yönlü bir ara katmandır.',
    specs: {
      weight: '260 gsm Petek Termal Örgü',
      weatherProtection: 'Nefes Alan Ara Katman Sıcaklığı',
      mill: 'Archer Camp Heritage',
      fit: 'Klasik Saha Kesimi',
    },
    care: '30°C hassas programda yıkayın. Asarak kurutun.',
  },
  'woodland-oak-bark-camo-long-sleeve': {
    name: 'Orman Meşe Kabuğu Kamuflajlı Uzun Kollu',
    origin: 'Mikro İnterlok Kamuflaj Örgü',
    colorway: 'Huş, Çam & Kehribar Meşe',
    fabricSummary:
      'Erken sezon avları için ultra hafif ağaç gövdesi ve sonbahar yaprağı kamuflajlı uzun kollu baz katman.',
    description:
      'Sert ağaçlıklı ormanlarda silüeti kırar. Hızlı kuruyan sessiz kumaşı sırt çantası altında rahatsızlık vermez.',
    specs: {
      weight: '185 gsm Teknik Kamuflaj Örgü',
      weatherProtection: 'Hızlı Kuruyan Güneş & Gizlilik Katmanı',
      mill: 'Woodland Camo Studio',
      fit: 'Klasik Bisiklet Yaka Baz Kesim',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-snow-marsh-reed-pocket-long-sleeve': {
    name: 'Archer Camp Kış Sazlığı Cepli Uzun Kollu',
    origin: 'Performans Kamuflaj Örgü',
    colorway: 'Kırağı & Hardal Sazlık',
    fabricSummary:
      'Desen uyumlu sol göğüs cebine sahip açık renkli kış sazlığı kamuflajlı uzun kollu tişört.',
    description:
      'Kırağılı sazlıklar, kuru kış kamışları ve kireçtaşı kayalıklar için ayarlanmıştır. Takılmaya dirençli dikişler ve kullanışlı göğüs cebi içerir.',
    specs: {
      weight: '195 gsm Nem Atıcı Örgü',
      weatherProtection: 'Kırağılı Sulak Alan Kamuflajı',
      mill: 'Archer Camp Teknik',
      fit: 'Rahat Saha Bisiklet Yaka',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-golden-marsh-grass-pocket-long-sleeve': {
    name: 'Archer Camp Altın Sazlık Desenli Uzun Kollu',
    origin: 'Performans Kamuflaj Örgü',
    colorway: 'Altın Kamış Sarısı',
    fabricSummary:
      'Desen uyumlu göğüs cepli ve manşet etiketli sıcak sonbahar sazlığı kamuflajlı uzun kollu üst.',
    description:
      'Güneşten açılmış kuru sazlıklarda ve anız tarlalarında tam kamuflaj sağlar. İnce dokusu erken dönem bıldırcın ve ördek beklemelerinde serin tutar.',
    specs: {
      weight: '195 gsm Nem Atıcı Örgü',
      weatherProtection: 'Sonbahar Sazlık Kamuflajı',
      mill: 'Archer Camp Teknik',
      fit: 'Rahat Saha Bisiklet Yaka',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'winter-partridge-scenic-hunting-long-sleeve': {
    name: 'Kış Kekliği Panoramik Uzun Kollu',
    origin: '3D Botanik Baskılı Örgü',
    colorway: 'Orman Karı & Kızıl Kahve',
    fabricSummary:
      'Keklik, çam dalları ve kış doğası illüstrasyonlarıyla bezeli koleksiyonluk avcı uzun kollu üst.',
    description:
      'Kış orman dokusunu klasik küçük av motifiyle birleştiren, hem arazide hem av kulübesinde dikkat çeken özel seri model.',
    specs: {
      weight: '215 gsm Şardonlu Av Örgüsü',
      weatherProtection: 'Nefes Alan Kış Kulübe Katmanı',
      mill: 'European Sporting Archive',
      fit: 'Klasik Bisiklet Yaka',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'woodland-brown-hare-camo-long-sleeve': {
    name: 'Orman Yabani Tavşan Kamuflajlı Uzun Kollu',
    origin: '3D Orman Bitki Örgüsü',
    colorway: 'Çam İğnesi & Eğrelti Otu',
    fabricSummary:
      'Ön ve arkasında kamufle edilmiş yabani tavşan grafiklerini barındıran yeşil çam ormanı kamuflajlı üst.',
    description:
      'Küçük av geleneğini doğal yeşil kozalaklı kamuflaj ve göğüs/sırt tavşan figürleriyle buluşturan hafif çalılık katmanı.',
    specs: {
      weight: '205 gsm Avcı Kamuflaj Örgü',
      weatherProtection: 'Hafif Çalılık Katmanı',
      mill: 'European Sporting Archive',
      fit: 'Klasik Bisiklet Yaka',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'pine-autumn-oak-camo-long-sleeve': {
    name: 'Çam & Sonbahar Meşesi Uzun Kollu',
    origin: 'Performans Kamuflaj İnterlok',
    colorway: 'Koyu Orman & Kehribar',
    fabricSummary:
      'Zengin koyu çam gölgesi ve altın meşe yaprağı desenli sessiz orman takip gömleği.',
    description:
      'Koyu gölge kontrastları ladin ve çam gövdeleri önünde derinlik sağlarken altın yaprak vurguları düz hatları kırar.',
    specs: {
      weight: '190 gsm Performans Kamuflaj Örgü',
      weatherProtection: 'Yüksek Kontrastlı Orman Gizliliği',
      mill: 'Woodland Camo Studio',
      fit: 'Klasik Baz Katman Kesimi',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'high-vis-blaze-twig-camo-long-sleeve': {
    name: 'Yüksek Görünürlüklü Turuncu Dal Kamuflaj Uzun Kollu',
    origin: 'Sürek Avı Güvenlik Örgüsü',
    colorway: 'Fosforlu Turuncu & Füme Dal',
    fabricSummary:
      'Sürek avları için antrasit çam ve meşe dalı desenli yüksek görünürlüklü emniyet turuncusu uzun kollu.',
    description:
      'Diğer avcılar tarafından anında fark edilmeyi sağlarken orman içinde keskin renk bloklarını kırar.',
    specs: {
      weight: '190 gsm Sürek Avı Güvenlik Örgüsü',
      weatherProtection: 'Emniyet Turuncusu Dal Kırılımı',
      mill: 'Sürek Avı Güvenlik Bölümü',
      fit: 'Klasik Baz Katman Kesimi',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'blaze-orange-grass-camo-pocket-long-sleeve': {
    name: 'Turuncu Sazlık Desenli Cepli Uzun Kollu',
    origin: 'Sürek Avı Kamuflaj Örgü',
    colorway: 'Kor Turuncu & Koyu Kurum',
    fabricSummary:
      'Dikişsiz sol göğüs cebine sahip kor turuncu ve koyu füme sazlık kamuflajlı uzun kollu üst.',
    description:
      'Koyu gölge tonları bulutlu havalarda parlamayı azaltırken sıcak turuncu vurgular sürek hattında tam görünürlük sağlar.',
    specs: {
      weight: '195 gsm Nem Atıcı Örgü',
      weatherProtection: 'Düşük Parlamalı Emniyet Deseni',
      mill: 'Sürek Avı Güvenlik Bölümü',
      fit: 'Rahat Saha Bisiklet Yaka',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'sage-olive-raglan-performance-tee': {
    name: 'Adaçayı Haki Reglan Kol Performans Tişört',
    origin: 'Hızlı Kuruyan Reglan Örgü',
    colorway: 'Adaçayı Yosunu',
    fabricSummary:
      'Sırt çantası ve tüfek askısı konforu için düz dikişli ergonomik reglan kollu adaçayı haki tişört.',
    description:
      'Omuz üstü dikişini ortadan kaldıran kesimi sayesinde uzun yaz yürüyüşlerinde omuz askılarının tahriş etmesini önler.',
    specs: {
      weight: '175 gsm Nefes Alan Teknik Örgü',
      weatherProtection: 'Sürtünmesiz Reglan Askı Kesimi',
      mill: 'Saha İklim Bölümü',
      fit: 'Atletik Reglan Kesim',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'mastery-blaze-branch-camo-field-tee': {
    name: 'Mastery Turuncu Dal Kamuflajlı Tişört',
    origin: 'Sürek Avı Kamuflaj Örgü',
    colorway: 'Fosforlu Turuncu & Kabuk',
    fabricSummary:
      'Sol göğsünde Mastery amblemi taşıyan sıcak hava güvenlik turuncusu dal kamuflajlı kısa kollu tişört.',
    description:
      'Ilık sonbahar açılışlarında köpek eğitmenlerini ve sürek katılımcılarını serin ve görünür tutar.',
    specs: {
      weight: '180 gsm Hızlı Kuruyan Emniyet Örgüsü',
      weatherProtection: 'Sıcak Mevsim Emniyet Görünürlüğü',
      mill: 'Sürek Avı Güvenlik Bölümü',
      fit: 'Klasik Bisiklet Yaka',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'pine-autumn-oak-camo-short-sleeve-tee': {
    name: 'Çam & Sonbahar Meşesi Kısa Kollu Tişört',
    origin: 'Performans Kamuflaj İnterlok',
    colorway: 'Koyu Orman & Kehribar',
    fabricSummary:
      'Erken sezon keşifleri ve sıcak beklemeler için nefes alabilen çam ve meşe yaprağı desenli kısa kollu tişört.',
    description:
      'Yaz sonu sıcaklarında kolları serin tutarken gölgelik ağaçlık alanda güçlü gizlilik sunar.',
    specs: {
      weight: '180 gsm Nefes Alan Kamuflaj Örgü',
      weatherProtection: 'Erken Sezon Orman Gizliliği',
      mill: 'Woodland Camo Studio',
      fit: 'Klasik Bisiklet Yaka',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-olive-diamond-quilted-vest': {
    name: 'Archer Camp Baklava Kapitone Avcı Yeleği — Haki',
    origin: 'Yalıtımlı Saha Yelekleri',
    colorway: 'Orman Hakisi',
    fabricSummary:
      'Dik yakalı, fermuarlı el ısıtıcı cepli ve arka çift biyeli ceplere sahip baklava kapitone rüzgar kesici yelek.',
    description:
      'Kısıtsız tüfek omuzlama ve gövde ısısı için üretilmiştir. Pürüzsüz saten astarı gömlek veya polar üzerine rahatça kayar.',
    specs: {
      weight: '120 gsm Kapitone Termal Dolgu',
      weatherProtection: 'DWR Rüzgar Dirençli Dış Kabuk',
      mill: 'Dış Giyim Bölümü',
      fit: 'Düzenli Katman Yelek Kesimi',
    },
    care: '30°C hassas programda yıkayın. Asarak kurutun.',
  },
  'archer-khaki-diamond-quilted-vest': {
    name: 'Archer Camp Baklava Kapitone Avcı Yeleği — Haki Bej',
    origin: 'Yalıtımlı Saha Yelekleri',
    colorway: 'Saha Beji',
    fabricSummary:
      'Tam fermuarlı dik yaka ve arka biyeli ceplere sahip saha beji renginde mat baklava kapitone yelek.',
    description:
      'Omuz hareketini engellemeden oduncu gömleği veya polar üzerine temizce oturan hafif yalıtımlı yelek.',
    specs: {
      weight: '120 gsm Kapitone Termal Dolgu',
      weatherProtection: 'DWR Rüzgar Dirençli Dış Kabuk',
      mill: 'Dış Giyim Bölümü',
      fit: 'Düzenli Katman Yelek Kesimi',
    },
    care: '30°C hassas programda yıkayın. Asarak kurutun.',
  },
  'archer-slate-tartan-quilted-shooting-jacket': {
    name: 'Archer Camp Ekose Astarlı Kapitone Atıcı Ceketi — Arduvaz',
    origin: 'Klasik Kapitone Dış Giyim',
    colorway: 'Arduvaz Grisi',
    fabricSummary:
      'Çıtçıtlı fırtına patı, polar yakası ve şardonlu ekose astarıyla klasik baklava kapitone atıcı ceketi.',
    description:
      'Klasik arazi şıklığını gün boyu sıcaklıkla birleştirir. Eskitme pirinç çıtçıtlar ve geniş körüklü ceplerle donatılmıştır.',
    specs: {
      weight: '160 gsm Baklava Kapitone Kabuk',
      weatherProtection: 'Rüzgar Kesici & Hafif Yağmur İtici',
      mill: 'Heritage Shooting Atelier',
      fit: 'Klasik Atıcı Kesimi',
    },
    care: '30°C narin programda yıkayın. Kurutma makinesine atmayın.',
  },
  'archer-olive-tartan-quilted-shooting-jacket': {
    name: 'Archer Camp Ekose Astarlı Kapitone Atıcı Ceketi — Haki',
    origin: 'Klasik Kapitone Dış Giyim',
    colorway: 'Orman Hakisi',
    fabricSummary:
      'Çıtçıtlı rüzgar patı, sıcak ekose iç astar ve yan çıtçıt yırtmaçlı haki kapitone atıcı montu.',
    description:
      'Takılmaya dirençli mat naylon dış dokusuyla hem poligon hem serin sonbahar avları için zamansız kesim.',
    specs: {
      weight: '160 gsm Baklava Kapitone Kabuk',
      weatherProtection: 'Rüzgar Kesici & Hafif Yağmur İtici',
      mill: 'Heritage Shooting Atelier',
      fit: 'Klasik Atıcı Kesimi',
    },
    care: '30°C narin programda yıkayın. Kurutma makinesine atmayın.',
  },
  'archer-charcoal-tartan-quilted-shooting-jacket': {
    name: 'Archer Camp Ekose Astarlı Kapitone Atıcı Ceketi — Antrasit',
    origin: 'Klasik Kapitone Dış Giyim',
    colorway: 'Turba Antrasit',
    fabricSummary:
      'Dik yaka, şardonlu kareli astar ve derin alt kargo ceplerine sahip koyu antrasit kapitone ceket.',
    description:
      'Av sonrası akşam seyahatleri ve soğuk arazi günleri için sade, koyu tonlu koruyucu kapitone mont.',
    specs: {
      weight: '160 gsm Baklava Kapitone Kabuk',
      weatherProtection: 'Rüzgar Kesici & Hafif Yağmur İtici',
      mill: 'Heritage Shooting Atelier',
      fit: 'Klasik Atıcı Kesimi',
    },
    care: '30°C narin programda yıkayın. Kurutma makinesine atmayın.',
  },
  'archer-olive-insulated-hooded-parka': {
    name: 'Archer Camp Yalıtımlı Kapüşonlu Saha Parkası',
    origin: 'Soğuk Bekleme Dış Giyim',
    colorway: 'Koyu Haki & Arduvaz Detay',
    fabricSummary:
      'Çift telsiz göğüs cebi, dirsek yamaları ve arka fermuarlı av ceplerine sahip ağır hizmet yalıtımlı parka.',
    description:
      'Rüzgarlı tepeler ve dondurucu beklemeler için üretilmiştir. Takviyeli önkol panelleri ve fırtına manşetleriyle tam koruma sunar.',
    specs: {
      weight: '220 gsm Yüksek Dolgulu Yalıtım',
      weatherProtection: 'Termal Rüzgar Kesici & Fırtına DWR',
      mill: 'Alpin Takip Bölümü',
      fit: 'Keşif Katman Kesimi',
    },
    care: '30°C hassas programda yıkayın. Asarak kurutun.',
  },
  'archer-olive-orange-trim-softshell': {
    name: 'Archer Camp Kapüşonlu Softshell — Haki & Turuncu',
    origin: 'Teknik Esnek Membran',
    colorway: 'Haki & Turuncu Fermuar Detayı',
    fabricSummary:
      'Turuncu göğüs fermuar uçları ve eklemli kollara sahip sessiz esnek dokuma kapüşonlu softshell ceket.',
    description:
      'Islak çalılıklar ve engebeli açıklıklarda sessiz hareket için rüzgar koruması ile ter atıcı esnekliği dengeler.',
    specs: {
      weight: '310 gsm 3 Katmanlı Softshell',
      weatherProtection: '10.000 mm Rüzgar Geçirmez Membran',
      mill: 'Alpin Takip Bölümü',
      fit: 'Aktif Eklemli Kesim',
    },
    care: '30°C teknik deterjanla yıkayın. Yumuşatıcı kullanmayın.',
  },
  'archer-charcoal-storm-hooded-softshell': {
    name: 'Archer Camp Fırtına Kapüşonlu Softshell — Antrasit',
    origin: 'Teknik Esnek Membran',
    colorway: 'Mat Antrasit',
    fabricSummary:
      'Kaynaklı göğüs cebi, siperlikli ergonomik kapüşon ve ayarlanabilir manşetlere sahip düşük sesli antrasit softshell.',
    description:
      'Bulutlu arazi yürüyüşleri ve köpek eğitimi için nefes alabilen fırtına koruması sunan sade mat softshell.',
    specs: {
      weight: '305 gsm 3 Katmanlı Softshell',
      weatherProtection: 'Rüzgar Geçirmez & DWR Su İtici',
      mill: 'Alpin Takip Bölümü',
      fit: 'Aktif Eklemli Kesim',
    },
    care: '30°C teknik yıkama yapın. Asarak kurutun.',
  },
  'archer-olive-circle-crest-softshell': {
    name: 'Archer Camp Çıkarılabilir Kapüşonlu Softshell',
    origin: 'Teknik Esnek Membran',
    colorway: 'Haki & Turuncu Yuvarlak Arma',
    fabricSummary:
      'Çıkarılabilir kapüşon, çift dikey göğüs cebi ve yüksek görünürlüklü arma taşıyan ağır gramajlı haki softshell.',
    description:
      'Üç mevsim kullanıma uygun çok yönlü saha montu; dürbün bezi, düdük ve ruhsatlar için geniş göğüs cepleri sunar.',
    specs: {
      weight: '320 gsm 3 Katmanlı Softshell',
      weatherProtection: '10.000 mm Rüzgar Geçirmez Membran',
      mill: 'Alpin Takip Bölümü',
      fit: 'Düzenli Teknik Kesim',
    },
    care: '30°C sentetik programda yıkayın. Asarak kurutun.',
  },
  'archer-woodland-digi-camo-field-jacket': {
    name: 'Archer Camp Orman Piksel Kamuflaj Saha Ceketi',
    origin: 'Modüler Gizlilik Serisi',
    colorway: 'Orman Piksel & Turuncu İç Astar',
    fabricSummary:
      'Fermuarlı göğüs cepleri ve yüksek görünürlüklü iç astarıyla piksel orman kamuflajlı teknik ceket.',
    description:
      'Bireysel orman pusu avı ile organize sürek avı güvenliği arasında hızla geçiş yapacak şekilde dayanıklı kabuktan üretilmiştir.',
    specs: {
      weight: '290 gsm Piksel Kamuflaj Softshell',
      weatherProtection: 'Rüzgar Geçirmez & Su İtici',
      mill: 'Sürek Avı Güvenlik Bölümü',
      fit: 'Atletik Saha Kesimi',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'archer-blaze-digi-camo-driven-hunt-jacket': {
    name: 'Archer Camp Sürek Avı Turuncu Piksel Ceket',
    origin: 'Sürek Avı Güvenlik Serisi',
    colorway: 'Turuncu Piksel Kamuflaj',
    fabricSummary:
      'Telsiz göğüs fermuarları, şekilli kapüşon ve sessiz şardonlu yüzeye sahip fosforlu turuncu piksel ceket.',
    description:
      'Sık orman ve sisli sürek hatlarında av hayvanlarına karşı silüeti kırarken av arkadaşlarına maksimum görünürlük sunar.',
    specs: {
      weight: '290 gsm Şardonlu Emniyet Kabuğu',
      weatherProtection: 'Yüksek Görünürlüklü Sürek Membranı',
      mill: 'Sürek Avı Güvenlik Bölümü',
      fit: 'Atletik Saha Kesimi',
    },
    care: '30°C hafif deterjanla yıkayın. Asarak kurutun.',
  },
  'archer-olive-packable-ripstop-rain-shell': {
    name: 'Archer Camp Katlanabilir Ripstop Yağmurluk Kabuk',
    origin: 'Ultra Hafif Fırtına Kabukları',
    colorway: 'Bataklık Haki Ripstop',
    fabricSummary:
      'Çıtçıtlı fırtına patı, gizli kapüşon ve mikro bantlı dikişlerle tüy siklet su geçirmez ripstop kabuk ceket.',
    description:
      'Ani dağ sağanakları gelene kadar sırt çantasının kapağında zahmetsizce taşınır; minimum ağırlıkla tam su geçirmez koruma sunar.',
    specs: {
      weight: '145 gsm 2.5 Katmanlı Mikro Ripstop',
      weatherProtection: '15.000 mm Bantlı Su Geçirmezlik',
      mill: 'Yağış Kabuk Laboratuvarı',
      fit: 'Katlanabilir Kabuk Kesimi',
    },
    care: '30°C soğuk yıkama yapın. Gerektiğinde su itici sprey uygulayın.',
  },
  'fish-oin-waterproof-storm-rain-jacket': {
    name: 'Fish Oin Su Geçirmez Fırtına Yağmurluk — Haki',
    origin: 'Yağış & Fırtına Serisi',
    colorway: 'Tundra Haki',
    fabricSummary:
      'Su geçirmez ön fermuarlar, siperlikli kapüşon ve takviyeli omuz robasıyla tam dikiş bantlı fırtına kabuğu.',
    description:
      'Sulak alan beklemeleri ve yağmurlu dağ sırtlarında bitmeyen yağışlar için sağlam mat dış yüzeyi nefes alan laminasyonla birleştirir.',
    specs: {
      weight: '195 gsm 3L Su Geçirmez Hardshell',
      weatherProtection: '20.000 mm / 15.000 g/m² Fırtına Standardı',
      mill: 'Yağış Kabuk Laboratuvarı',
      fit: 'Yapılandırılmış Fırtına Kesimi',
    },
    care: '30°C teknik temizleyici ile yıkayın. Asarak kurutun.',
  },
  'archer-articulated-cargo-hunting-trousers': {
    name: 'Archer Camp Eklemli Kargo Avcı Pantolonu',
    origin: 'Saha Pantolon Bölümü',
    colorway: 'Toprak Haki',
    fabricSummary:
      'Körüklü uyluk kargo cepleri, eklemli diz yapısı ve bot kancalı paçalarıyla aşınmaya dirençli esnek pantolon.',
    description:
      'Böğürtlen, ıslak fundalık ve uzun dağ yürüyüşlerine kısıtlama olmadan dayanacak şekilde çift arka cep ve ağ ekli hareket kesimiyle dikilmiştir.',
    specs: {
      weight: '285 gsm Mumlu Esnek Kanvas',
      weatherProtection: 'Çalıya Dayanıklı & Su İtici',
      mill: 'Saha Pantolon Atölyesi',
      fit: 'Eklemli Standart Pantolon',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'archer-obsidian-halftone-camo-ls-polo': {
    name: 'Archer Camp Halftone Kamuflajlı Uzun Kollu Polo — Siyah',
    origin: 'Performans Halftone Örgü',
    colorway: 'Obsidyen & Taş Grisi',
    fabricSummary:
      'Tonal antrasit-taş geometrik kamuflaj panelli ve tok yakalı nefes alan uzun kollu saha polosu.',
    description:
      'Kulüp şıklığını hızlı kuruyan teknik örgü performansıyla buluşturan erken sonbahar ve poligon polosu.',
    specs: {
      weight: '205 gsm Nem Atıcı Örgü',
      weatherProtection: 'UPF 40+ & Hızlı Kuruma',
      mill: 'Teknik Triko Laboratuvarı',
      fit: 'Özel Polo Kesimi',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-navy-halftone-camo-ls-polo': {
    name: 'Archer Camp Halftone Kamuflajlı Uzun Kollu Polo — Lacivert',
    origin: 'Performans Halftone Örgü',
    colorway: 'Lacivert & Kum Beji',
    fabricSummary:
      'Gizli düğme patı ve koku önleyici esnek dokuya sahip koyu lacivert ve kum rengi uzun kollu polo.',
    description:
      'Seyahatler, poligon günleri ve hafif orman katmanlaması için tasarlanmış şık teknik uzun kollu polo.',
    specs: {
      weight: '205 gsm Nem Atıcı Örgü',
      weatherProtection: 'UPF 40+ & Hızlı Kuruma',
      mill: 'Teknik Triko Laboratuvarı',
      fit: 'Özel Polo Kesimi',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-navy-halftone-camo-ls-crew': {
    name: 'Archer Camp Halftone Kamuflajlı Uzun Kollu — Lacivert',
    origin: 'Performans Halftone Örgü',
    colorway: 'Lacivert & Kum Beji',
    fabricSummary:
      'Lacivert ve kum tonlarında dijital halftone desenli hafif bisiklet yaka aktif uzun kollu üst.',
    description:
      'Düz dikişleri sırt çantası askısı altında sürtünme yapmaz; tek başına ya da ceket altında baz katman olarak idealdir.',
    specs: {
      weight: '190 gsm Esnek Teknik Penye',
      weatherProtection: 'Nem Atıcı Baz Katman',
      mill: 'Teknik Triko Laboratuvarı',
      fit: 'Atletik Bisiklet Yaka',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-navy-halftone-camo-ss-polo': {
    name: 'Archer Camp Halftone Kamuflajlı Kısa Kollu Polo — Lacivert',
    origin: 'Performans Halftone Örgü',
    colorway: 'Lacivert & Kum Beji',
    fabricSummary:
      'Düz örme yaka ve düğmeli patı bulunan lacivert/kum desenli kısa kollu nefes alan polo.',
    description:
      'Poligon sahaları, yaz köpek eğitimleri ve akşam dinlenmeleri için serin tutan sıcak hava polosu.',
    specs: {
      weight: '185 gsm Hızlı Kuruyan Pike',
      weatherProtection: 'Nefes Alan Sıcak Mevsim Örgüsü',
      mill: 'Teknik Triko Laboratuvarı',
      fit: 'Klasik Polo Kesimi',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-obsidian-halftone-camo-ss-polo': {
    name: 'Archer Camp Halftone Kamuflajlı Kısa Kollu Polo — Siyah',
    origin: 'Performans Halftone Örgü',
    colorway: 'Obsidyen & Taş Grisi',
    fabricSummary:
      'Sürtünmesiz dikişli ve ribana yakalı koyu obsidyen/taş desenli kısa kollu performans polosu.',
    description:
      'Nem dağıtım performansını kil atışı ve ılık hava arazi kullanımına uygun modern geometrik kamuflajla birleştirir.',
    specs: {
      weight: '185 gsm Hızlı Kuruyan Pike',
      weatherProtection: 'Nefes Alan Sıcak Mevsim Örgüsü',
      mill: 'Teknik Triko Laboratuvarı',
      fit: 'Klasik Polo Kesimi',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-olive-elastic-cuff-cargo-joggers': {
    name: 'Archer Camp Lastik Paçalı Kargo Jogger Pantolon — Haki',
    origin: 'Teknik Saha Pantolonları',
    colorway: 'Mat Yosun Haki',
    fabricSummary:
      'Kapaklı uyluk cepleri, çift arka yama cebi ve lastikli bot paçalarıyla esnek dokuma bağcıklı jogger pantolon.',
    description:
      'Çalılara paça takılmadan aktif arazi yürüyüşü, kamp ve kulübe işleri için sessiz hareket özgürlüğü sunar.',
    specs: {
      weight: '245 gsm Esnek Gabardin',
      weatherProtection: 'Çiğ & Hafif Çalı Koruması',
      mill: 'Saha Pantolon Atölyesi',
      fit: 'Daralan Lastik Paçalı Jogger',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-twotone-zip-hem-field-trousers': {
    name: 'Archer Camp İki Renkli Fermuarlı Su Geçirmez Pantolon',
    origin: 'Çalı & Fırtına Alt Giyim',
    colorway: 'Koyu Haki & Meşe Kahve',
    fabricSummary:
      'Su geçirmez fermuarlı uyluk cepleri, takviyeli kahve diz panelleri ve uzun yan baldır bot fermuarlı pantolon.',
    description:
      'Çamurlu botlar üzerine kolayca giymek ve ıslak dikenliklerden ceplerdeki eşyaları kuru tutarak geçmek için üretilmiştir.',
    specs: {
      weight: '295 gsm Su Geçirmez Ripstop',
      weatherProtection: '15.000 mm Fırtına Membranı',
      mill: 'Alpin Takip Bölümü',
      fit: 'Bot Fermuarlı Standart Kesim',
    },
    care: '30°C teknik yıkama yapın. Asarak kurutun.',
  },
  'blaze-camo-driven-hunt-brush-trousers': {
    name: 'Sürek Avı Turuncu Dal Desenli Çalı Pantolonu',
    origin: 'Sürek Avı Güvenlik Serisi',
    colorway: 'Turba Kahve & Turuncu Dal Deseni',
    fabricSummary:
      'Aşınmaz kahverengi üst gövdeyi yüksek görünürlüklü turuncu orman paçaları ve arka bıçak cebiyle birleştiren pantolon.',
    description:
      'Sık kayın ormanları ve çalılıklarda bacak görünürlüğünü artırırken diken ve nemli alt örtüye karşı zırh görevi görür.',
    specs: {
      weight: '310 gsm Diken Geçirmez Kanvas',
      weatherProtection: 'Yüksek Görünürlük & Diken Koruması',
      mill: 'Sürek Avı Güvenlik Bölümü',
      fit: 'Klasik Saha Pantolon Kesimi',
    },
    care: '30°C tersten yıkayın. Asarak kurutun.',
  },
  'archer-onyx-black-technical-cargo-trousers': {
    name: 'Archer Camp Diz Takviyeli Teknik Kargo Pantolon',
    origin: 'Saha Pantolon Bölümü',
    colorway: 'Oniks Siyah',
    fabricSummary:
      'Çift fermuarlı ve kapaklı kargo cepleri, eğimli ön cepler ve takviyeli dizleriyle eklemli siyah pantolon.',
    description:
      'Sert orman rotaları, poligon eğitmenliği ve günlük arazi kullanımı için Earth Olive modelinin mat siyah versiyonu.',
    specs: {
      weight: '285 gsm Ripstop Esnek Kanvas',
      weatherProtection: 'Çalıya Dayanıklı & Su İtici',
      mill: 'Saha Pantolon Atölyesi',
      fit: 'Eklemli Standart Pantolon',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-slate-onyx-contrast-cargo-trousers': {
    name: 'Archer Camp Kontrast Panelli Teknik Kargo Pantolon',
    origin: 'Alpin Takip Bölümü',
    colorway: 'Arduvaz Haki & Oniks Siyah',
    fabricSummary:
      'Su geçirmez siyah oturma ve üst uyluk bölümü, arduvaz alt paça, baldır fermuarı ve siyah paça koruyuculu pantolon.',
    description:
      'Stratejik koyu esnek paneller, kayalık yamaçlarda otururken oluşan nemi ve iç bilek sürtünmelerini önler.',
    specs: {
      weight: '290 gsm Hibrit Esnek Softshell',
      weatherProtection: 'DWR Oturma & Paça Koruma Kalkanı',
      mill: 'Alpin Takip Bölümü',
      fit: 'Daralan Teknik Saha Kesimi',
    },
    care: '30°C sentetik programda yıkayın. Asarak kurutun.',
  },
  'archer-dark-slate-red-trim-softshell': {
    name: 'Archer Camp Kırmızı Detaylı Kapüşonlu Softshell',
    origin: 'Teknik Esnek Membran',
    colorway: 'Kömür Grisi & Kırmızı Biye',
    fabricSummary:
      'Kırmızı fermuar uçları, göğüs arması ve kol pusula amblemiyle sessiz mat kömür kapüşonlu softshell.',
    description:
      'Tepe tırmanışları ve üç mevsim yağışlı saha günleri için şık koyu silüet ve etkili rüzgar koruması sunar.',
    specs: {
      weight: '315 gsm 3 Katmanlı Softshell',
      weatherProtection: '10.000 mm Rüzgar Geçirmez Membran',
      mill: 'Alpin Takip Bölümü',
      fit: 'Aktif Eklemli Kesim',
    },
    care: '30°C teknik yıkama yapın. Asarak kurutun.',
  },
  'archer-onyx-black-cuff-cargo-joggers': {
    name: 'Archer Camp Yamalı Lastik Paça Kargo Jogger — Siyah',
    origin: 'Teknik Saha Pantolonları',
    colorway: 'Oniks Siyah',
    fabricSummary:
      'Körüklü kargo cepleri, dokuma Archer Camp etiketleri ve lastikli paçalarıyla ağır gramajlı esnek siyah jogger.',
    description:
      'Atletik hareket özgürlüğünü, poligon ve sabah arazi işleri için yapılandırılmış kargo cep hacmiyle birleştirir.',
    specs: {
      weight: '260 gsm Esnek Teknik Dokuma',
      weatherProtection: 'Rüzgar Kesici & Hızlı Kuruyan',
      mill: 'Saha Pantolon Atölyesi',
      fit: 'Daralan Lastik Paçalı Jogger',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-olive-cuff-patch-cargo-joggers': {
    name: 'Archer Camp Yamalı Lastik Paça Kargo Jogger — Haki',
    origin: 'Teknik Saha Pantolonları',
    colorway: 'Orman Hakisi',
    fabricSummary:
      'Kutu kesim kalça cepleri, turuncu/siyah armalı uyluk kargo kapakları ve lastikli paçalara sahip haki jogger.',
    description:
      'Orman içi sessiz çömelme ve çevik yürüyüş hareketleri için özel olarak kesilmiş haki kargo jogger.',
    specs: {
      weight: '260 gsm Esnek Teknik Dokuma',
      weatherProtection: 'Rüzgar Kesici & Hızlı Kuruyan',
      mill: 'Saha Pantolon Atölyesi',
      fit: 'Daralan Lastik Paçalı Jogger',
    },
    care: '30°C soğuk yıkama yapın. Asarak kurutun.',
  },
  'archer-reflective-gunmetal-down-puffer': {
    name: 'Archer Camp Yanardöner Kabuklu Kaz Tüyü Şişme Mont',
    origin: 'Kış Kamp & Bekleme Serisi',
    colorway: 'Metalik Kurşun & Mat Siyah',
    fabricSummary:
      'Işık yansıtıcı metalik kabuk, mat siyah omuz robası, kapüşon ve fermuarlı ceplerle yüksek dolgulu şişme mont.',
    description:
      'Sıfırın altındaki şafak yürüyüşlerinde kuru vücut ısısını içeride kilitler; düşük ışıkta fark edilen özel kabuğa sahiptir.',
    specs: {
      weight: '260 gsm Termal Kuş Tüyü Dolgu',
      weatherProtection: 'Sıfır Altı Rüzgar Kesici & DWR Kabuk',
      mill: 'Alpin Takip Bölümü',
      fit: 'Düzenli Kış Katman Kesimi',
    },
    care: '30°C hassas yıkayın. Düşük ısıda tenis topu ile kurutun.',
  },
  'spayko-khaki-olive-canvas-gamekeeper-vest': {
    name: 'Spayko Klasik Kanvas Sürek & Avcı Yeleği',
    origin: 'Sürek & Avcı Serisi',
    colorway: 'Saha Beji & Haki',
    fabricSummary:
      'Koyu haki omuz kolonları, çıtçıtlı ön fişek cepleri ve üç çıtçıtlı arka av çantasına sahip kalın ördek kanvası yelek.',
    description:
      'Klasik kuş ve arazi avı geleneğine uygun, pirinç çıtçıt donanımlı ve geniş elastik yan açıklıklı av torbalı yelek.',
    specs: {
      weight: '340 gsm Ağır Ördek Kanvası',
      weatherProtection: 'Diken & Aşınmaya Dayanıklı',
      mill: 'Spayko Av Atölyesi',
      fit: 'Açık Fonksiyonel Avcı Yeleği Kesimi',
    },
    care: 'Leke temizliği veya soğuk elde yıkama yapın. Düz kurutun.',
  },
  'spayko-brown-oak-camo-gamekeeper-vest': {
    name: 'Spayko Klasik Avcı Yeleği — Meşe Kamuflaj',
    origin: 'Sürek & Avcı Serisi',
    colorway: 'Kestane Kahve & Sonbahar Meşesi',
    fabricSummary:
      'Meşe yaprağı desenli ön cepler, haki omuz askıları ve geniş arka av torbasına sahip kestane kahvesi kanvas yelek.',
    description:
      'Diken geçirmez kalın pamuk kanvası, cepler ve arka taşıma bölümünde orman kamuflajıyla birleştirir.',
    specs: {
      weight: '340 gsm Ağır Ördek Kanvası',
      weatherProtection: 'Diken Kalkanı & Orman Kamuflajı',
      mill: 'Spayko Av Atölyesi',
      fit: 'Açık Fonksiyonel Avcı Yeleği Kesimi',
    },
    care: 'Leke temizliği veya soğuk elde yıkama yapın. Düz kurutun.',
  },
  'spayko-peat-brown-blaze-twig-vest': {
    name: 'Spayko Sürek Avı Avcı Yeleği — Fosforlu Turuncu',
    origin: 'Sürek Avı Güvenlik Serisi',
    colorway: 'Turba Kahve & Turuncu Dal Deseni',
    fabricSummary:
      'Turuncu omuz kolonları, turuncu dal kamuflajlı körüklü cepler ve geniş emniyet renkli arka av torbalı kanvas yelek.',
    description:
      'Yoğun orman sürek avlarında ekip arkadaşları tarafından kolayca seçilmek ve yüksek taşıma hacmi elde etmek için tasarlanmıştır.',
    specs: {
      weight: '340 gsm Ağır Ördek Kanvası',
      weatherProtection: 'Sürek Avı Güvenliği & Diken Koruması',
      mill: 'Spayko Av Atölyesi',
      fit: 'Açık Fonksiyonel Avcı Yeleği Kesimi',
    },
    care: 'Leke temizliği veya soğuk elde yıkama yapın. Düz kurutun.',
  },
  'archer-olive-blaze-shell-loop-shooting-vest': {
    name: 'Archer Camp Fişeklikli Atıcı Yeleği — Haki & Turuncu',
    origin: 'Skeet & Arazi Atıcılık Serisi',
    colorway: 'Haki & Turuncu Omuz Pedi',
    fabricSummary:
      'Turuncu kapitone geri tepme pedleri, ikili dış fişek halkaları, fermuarlı cepler ve arka av torbalı profesyonel yelek.',
    description:
      'Nefes alan file sırt kısmı ve yan D-halkalarıyla fişek ağırlığını omuzlara dengeli dağıtır.',
    specs: {
      weight: '230 gsm Ripstop & Havalandırmalı File',
      weatherProtection: 'Yüksek Görünürlüklü Omuz & DWR',
      mill: 'Heritage Shooting Atelier',
      fit: 'Yapılandırılmış Atıcılık Kalıbı',
    },
    care: '30°C soğuk hassas programda yıkayın. Asarak kurutun.',
  },
  'archer-olive-volt-shell-loop-shooting-vest': {
    name: 'Archer Camp Fişeklikli Atıcı Yeleği — Mat Haki',
    origin: 'Skeet & Arazi Atıcılık Serisi',
    colorway: 'Mat Haki & Fosforlu Sarı Detay',
    fabricSummary:
      'Tonal kapitone omuz pedleri, dış fişek yuvaları, sarı göğüs fermuarları ve arka av torbasına sahip tamamen haki atıcı yeleği.',
    description:
      'Üveyik tarlaları, orman yürüyüşleri ve poligon atışları için düşük profilli teknik atıcılık yeleği.',
    specs: {
      weight: '230 gsm Ripstop & Havalandırmalı File',
      weatherProtection: 'Nefes Alan File Sırt & DWR',
      mill: 'Heritage Shooting Atelier',
      fit: 'Yapılandırılmış Atıcılık Kalıbı',
    },
    care: '30°C soğuk hassas programda yıkayın. Asarak kurutun.',
  },
  'archer-oat-sand-high-pile-sherpa-jacket': {
    name: 'Archer Camp Yüksek Tüylü Sherpa Polar Ceket',
    origin: 'Yoğun Tüylü Termal Seri',
    colorway: 'Yulaf Beji & Turuncu Biye',
    fabricSummary:
      'Yüksek görünürlüklü turuncu elastik biye, koyu haki yaka ve fermuarlı göğüs cebine sahip yumuşak kalın sherpa polar.',
    description:
      'Soğuk gözetleme noktalarında yüksek hacimli ısı hapsi sağlarken koyu haki dokuma paneller sürtünme noktalarını korur.',
    specs: {
      weight: '420 gsm Yüksek Tüylü Sherpa Polar',
      weatherProtection: 'Soğuk Bekleme Yalıtımı',
      mill: 'Nordic Fleece Studio',
      fit: 'Rahat Katmanlı Polar Kesimi',
    },
    care: '30°C yün/polar programında yıkayın. Düz zeminde kurutun.',
  },
  'mastery-sand-quilted-trucker-cap': {
    name: 'MASTERY Kapitone Ön Panelli File Şapka',
    origin: 'Yalıtımlı Saha Başlıkları',
    colorway: 'Kum Haki',
    fabricSummary:
      'Dolgulu kapitone ön paneller, kalın siyah MASTERY nakışı ve nefes alan arka fileye sahip yapılandırılmış şapka.',
    description:
      'Serin sonbahar sabahları için rüzgar kesen dolgulu ön taç ile hava aldıran file arka kısmı birleştirir.',
    specs: {
      weight: '95 g Kapitone Naylon & File',
      weatherProtection: 'Rüzgar Kesen Ön & Havalandırmalı Arka',
      mill: 'GREENHUNTERS Başlık Bölümü',
      fit: 'Ayarlanabilir Çıtçıtlı (56–61 cm)',
    },
    care: 'Nemli bezle silin. Isıdan uzakta kurutun.',
  },
  'spayko-olive-insulated-earflap-cap': {
    name: 'Spayko Kulak Korumalı Yalıtımlı Saha Şapkası',
    origin: 'Soğuk Bekleme Başlık Serisi',
    colorway: 'Saha Hakisi',
    fabricSummary:
      'Aşağı katlanan polar astarlı kulak korumaları ve tonal Spayko nakışına sahip su itici fırçalı haki gabardin şapka.',
    description:
      'Ayazlı şafak beklemeleri ve sert rüzgarlı sırtlar için üretilmiştir. Hava ısındığında kulaklar temizce içeri katlanır.',
    specs: {
      weight: '125 g Su İtici Gabardin & Polar',
      weatherProtection: 'Soğuk Rüzgara Karşı Kulak Koruması',
      mill: 'Spayko Av Atölyesi',
      fit: 'Ayarlanabilir Derin Kalıp (56–61 cm)',
    },
    care: 'Ilık suyla bölgesel temizleyin. Düz kurutun.',
  },
  'spayko-forever-mesh-trucker-olive': {
    name: 'Spayko Forever Fileli Avcı Şapkası — Haki',
    origin: 'Nefes Alan Saha Şapkaları',
    colorway: 'Saha Hakisi',
    fabricSummary:
      'Tonal kabartma Spayko Forever nakışlı haki pamuk gabardin ön kısım ve antrasit-haki file arka paneller.',
    description:
      'Günlük arazi ve poligon kullanımında 3D nakış detayını açık file havalandırmasıyla birleştiren temel model.',
    specs: {
      weight: '90 g Fırçalı Pamuk & Trucker File',
      weatherProtection: 'Yüksek Hava Akışlı Güneş Koruması',
      mill: 'Spayko Av Atölyesi',
      fit: 'Ayarlanabilir Arka Kayış (56–61 cm)',
    },
    care: 'Sadece yüzey temizliği yapın. Düz kurutun.',
  },
  'spayko-forever-mesh-trucker-khaki': {
    name: 'Spayko Forever Fileli Avcı Şapkası — Bej',
    origin: 'Nefes Alan Saha Şapkaları',
    colorway: 'Kum Beji',
    fabricSummary:
      'Kabartma beyaz Spayko Forever dikişli hafif bej gabardin taç ve uyumlu kum rengi file arka paneller.',
    description:
      'Sıcak yaz ve erken sonbahar günlerinde ısıyı yansıtan açık tonlu, ter emici alın bantlı havadar saha şapkası.',
    specs: {
      weight: '90 g Fırçalı Pamuk & Trucker File',
      weatherProtection: 'Yüksek Hava Akışlı Güneş Koruması',
      mill: 'Spayko Av Atölyesi',
      fit: 'Ayarlanabilir Arka Kayış (56–61 cm)',
    },
    care: 'Sadece yüzey temizliği yapın. Düz kurutun.',
  },
  'spayko-blaze-twig-camo-trucker-cap': {
    name: 'Spayko Sürek Avı Turuncu Fileli Şapka',
    origin: 'Sürek Avı Güvenlik Serisi',
    colorway: 'Turuncu Dal Kamuflaj',
    fabricSummary:
      'Tonal Spayko nakışlı sürek avı turuncu dal desenli ön taç ve uyumlu turuncu arka file.',
    description:
      'Sürek avlarında zorunlu olan 360° yüksek görünürlüğü koyu dal grafikli kamuflaj dokusuyla sunar.',
    specs: {
      weight: '92 g Sürek Avı Gabardin & File',
      weatherProtection: '360° Emniyet Görünürlüğü & Hava Akışı',
      mill: 'Spayko Av Atölyesi',
      fit: 'Ayarlanabilir Arka Kayış (56–61 cm)',
    },
    care: 'Soğuk suda elde durulayın. Isıdan uzakta kurutun.',
  },
  'archer-camp-olive-twill-flat-cap': {
    name: 'Archer Camp Gabardin Avcı Kasketi — Haki',
    origin: 'Klasik Atıcılık Serisi',
    colorway: 'Saha Hakisi',
    fabricSummary:
      'Dikişli altı parçalı taç ve yan ARCHER Camp nakışına sahip pamuk-naylon haki ördek gaga avcı kasketi.',
    description:
      'Çalıya dirençli mat haki kumaştan üretilmiş, parlamayı kesen siperlikli klasik İngiliz/Avrupa kasket kesimi.',
    specs: {
      weight: '110 g Çalıya Dayanıklı Gabardin',
      weatherProtection: 'Parlama Önleyen Dikişli Siperlik',
      mill: 'Archer Camp Heritage',
      fit: 'Yapılandırılmış Klasik Kasket (57–60 cm)',
    },
    care: 'Fırçalayarak temizleyin veya nemli bezle silin.',
  },
  'archer-camp-charcoal-bark-knit-flat-cap': {
    name: 'Archer Camp Dokulu Örgü Avcı Kasketi',
    origin: 'Serin Hava Klasik Serisi',
    colorway: 'Antrasit & Toprak Dokulu',
    fabricSummary:
      'Yan şakak kısmında kontrast beyaz ARCHER Camp nakışlı, çok tonlu antrasit ve toprak örgülü kasket.',
    description:
      'Klasik tüvit estetiğini modern esnek örgü nefes alabilirliği ile birleştirerek serin poligon ve orman yürüyüşlerine uyum sağlar.',
    specs: {
      weight: '115 g Dokulu Klasik Örgü',
      weatherProtection: 'Mevsim Geçişi Termal Kasket',
      mill: 'Archer Camp Heritage',
      fit: 'Formlu Ördek Gaga Kalıp (57–60 cm)',
    },
    care: 'Yalnızca nazik yüzey temizliği yapın.',
  },
  'blaze-branch-camo-shooting-flat-cap': {
    name: 'Sürek Avı Turuncu Dal Desenli Atıcı Kasketi',
    origin: 'Sürek Avı Güvenlik Serisi',
    colorway: 'Fosforlu Turuncu & Siyah Dal',
    fabricSummary:
      'Siyah ağaç dalı silüetleriyle desenlendirilmiş yüksek görünürlüklü turuncu klasik atıcı kasketi.',
    description:
      'Görüş alanını kısıtlamayan ince kasket profilini sürek avı emniyet turuncusu ile buluşturur.',
    specs: {
      weight: '105 g Su İtici Poli-Gabardin',
      weatherProtection: 'Yüksek Görünürlüklü Sürek Deseni',
      mill: 'European Sporting Mill',
      fit: 'Düşük Taçlı Atıcı Kasketi (57–60 cm)',
    },
    care: '30°C elde nazikçe yıkayın. Düz kurutun.',
  },
  'archer-camp-moss-wool-newsboy-cap': {
    name: 'Archer Camp 8 Panelli Yün Kasket',
    origin: 'Klasik Miras Serisi',
    colorway: 'Yosun Haki Keçe Yün',
    fabricSummary:
      'Üst düğmeli ve yan Archer Camp yazılı sekiz panelli kalın haki keçe yün kasket.',
    description:
      'Doğal su itici fırçalanmış haki yünden dikilmiş klasik ülke malikanesi stili; yağmurlu sürgünler ve kulübe akşamları için idealdir.',
    specs: {
      weight: '140 g Keçeleşmiş Yün Karışımı',
      weatherProtection: 'Doğal Su İtici Yün Doku',
      mill: 'Archer Camp Heritage',
      fit: 'Klasik 8 Panelli Geniş Kalıp (57–60 cm)',
    },
    care: 'Kuru fırça ile temizleyin. Buharla şekillendirin.',
  },
  'oak-blaze-accent-baseball-field-cap': {
    name: 'Meşe Kabuğu & Turuncu Detaylı Saha Şapkası',
    origin: 'Orman Kamuflaj Serisi',
    colorway: 'Koyu Kabuk & Turuncu Yaprak',
    fabricSummary:
      'Yüksek kontrastlı emniyet turuncusu yaprak detaylarıyla zenginleştirilmiş 6 panelli meşe kabuğu kamuflajlı şapka.',
    description:
      'Doğal kamuflaj ile ekip arkadaşları için ince güvenlik turuncusu vurgularını aynı şapkada buluşturur.',
    specs: {
      weight: '98 g Fırçalı Kamuflaj Kanvas',
      weatherProtection: 'Parlama Azaltıcı Kavisli Siperlik',
      mill: 'Woodland Camo Studio',
      fit: 'Ayarlanabilir Saha Kayışı (56–61 cm)',
    },
    care: 'Soğuk suyla bölgesel temizleyin. Havada kurutun.',
  },
  'marsh-reed-camo-patrol-cap': {
    name: 'Sazlık Desenli Sulak Alan Devriye Şapkası',
    origin: 'Sulak Alan & Güme Serisi',
    colorway: 'Sazlık Kamuflajı',
    fabricSummary:
      'Çift dikişli güçlendirilmiş siperlikli ve düz tepeli sulak alan sazlık kamuflajlı askeri devriye kepi.',
    description:
      'Üst tepe düğmesi bulunmadığı için elektronik kulaklık ve kapüşonların altında başa baskı yapmadan oturur.',
    specs: {
      weight: '95 g Ripstop Kamuflaj Kanvas',
      weatherProtection: 'Kulaklık Dostu Düğmesiz Tepe',
      mill: 'Sulak Alan Saha Bölümü',
      fit: 'Yapılandırılmış Devriye Kesimi (56–61 cm)',
    },
    care: '30°C soğuk elde yıkayın. Düz kurutun.',
  },
  'spayko-autumn-oak-mesh-patrol-cap': {
    name: 'Spayko Sonbahar Meşesi Fileli Devriye Kepi',
    origin: 'Sıcak Sezon Orman Serisi',
    colorway: 'Sonbahar Meşesi & Antrasit File',
    fabricSummary:
      'Sonbahar meşe yaprağı siperliği ve 360 derece nefes alan yan file duvarlarıyla düğmesiz devriye şapkası.',
    description:
      'Erken sezon bıldırcın, üveyik ve yaz avlarında maksimum ter tahliyesi sağlar; tonal Spayko nakışı taşır.',
    specs: {
      weight: '85 g Kamuflaj Ripstop & Nefes Alan File',
      weatherProtection: '360° Çevresel Havalandırma',
      mill: 'Spayko Av Atölyesi',
      fit: 'Ayarlanabilir Perlon Kayış (56–61 cm)',
    },
    care: 'Soğuk suda durulayın. Düz kurutun.',
  },
  'expedition-stone-neckflap-boonie-hat': {
    name: 'Expedition Ense Korumalı Güneş Şapkası — Taş Rengi',
    origin: 'Tam Gün Güneş & Sıcak Serisi',
    colorway: 'Taş Haki & Siyah Biye',
    fabricSummary:
      'Çift siyah file tepe penceresi ve siyah biyeli tam ense güneş perdesine sahip geniş kenarlı hızlı kuruyan naylon şapka.',
    description:
      'Açık arazi ve tekne geçişlerinde kulakları, şakakları ve enseyi yakıcı güneşten korurken havalandırma sağlar.',
    specs: {
      weight: '105 g Hızlı Kuruyan Ripstop Naylon',
      weatherProtection: 'UPF Tam Ense & Kulak Gölgesi + File',
      mill: 'Alpin Keşif Stüdyosu',
      fit: 'Stoperli Ayarlanabilir Kalıp (56–61 cm)',
    },
    care: '30°C elde yıkayın. Asarak kurutun.',
  },
  'dayan-slate-mesh-neckshield-sunhat': {
    name: 'Dayan Nefes Alan Ense Perdeli Güneş Şapkası',
    origin: 'Tam Gün Güneş & Sıcak Serisi',
    colorway: 'Arduvaz Grisi & Bordo Arma',
    fabricSummary:
      'Mikro-file yan havalandırmalar, çıtçıtlı siper kenarı ve tamamen nefes alan file ense perdeli hafif şapka.',
    description:
      'Nemli sıcak havalarda bile esintiyi enseye geçirirken tam boy güneş koruması sunar.',
    specs: {
      weight: '110 g Hızlı Kuruyan Naylon & Yumuşak File',
      weatherProtection: 'UPF Gölge & Havalandırmalı Ense Perdesi',
      mill: 'Dayan Outdoor Equipment',
      fit: 'Arka Kordon Ayarlı (56–61 cm)',
    },
    care: 'Soğuk elde yıkayın. Asarak kurutun.',
  },
  'expedition-digicamo-neckflap-boonie-hat': {
    name: 'Expedition Ense Korumalı Şapka — Piksel Kamuflaj',
    origin: 'Dağ Güneşi & Kayalık Serisi',
    colorway: 'Mavi-Gri Piksel Kamuflaj',
    fabricSummary:
      'Siyah file tepe panelleri ve uzatılmış ense güneş perdesiyle yüksek irtifa piksel kamuflajlı ripstop şapka.',
    description:
      'Açık dağ sırtlarında ve uzun süreli dürbün gözetlemelerinde yakıcı öğle güneşine karşı üretilmiştir.',
    specs: {
      weight: '105 g Piksel Kamuflaj Ripstop Naylon',
      weatherProtection: 'Dağ UV Koruması & Çift Havalandırma',
      mill: 'Alpin Keşif Stüdyosu',
      fit: 'Standart Ayarlanabilir Kalıp (56–61 cm)',
    },
    care: '30°C elde yıkayın. Asarak kurutun.',
  },
  'yds-mid-cut-tactical-boots-black': {
    name: 'YDS Yarım Konç Dış İskelet Arazi Botu — Siyah',
    origin: 'Taktik Dağ Ayakkabısı',
    colorway: 'Oniks Siyah',
    fabricSummary:
      'Enjeksiyon dış iskelet orta taban ve takviyeli burun tamponuna sahip hidrofobik siyah nubuk ve Cordura arazi botu.',
    description:
      'Çevik kayalık tırmanışları, ıslak orman geçişleri ve tam gün bilek desteği için tasarlanmıştır. Kendi kendini temizleyen derin dişli tabanı dik çamurda güçlü tutuş sağlar.',
    specs: {
      weight: '640 g tek bot (42 Numara)',
      weatherProtection: 'Hidrofobik Nubuk & Cordura Konç',
      mill: 'YDS Taktik Ayakkabı',
      fit: 'Orta Bilek Atletik Destek',
    },
    care: 'Kurumuş çamuru yumuşak fırça ile temizleyin; nubuk koruyucu sprey uygulayın.',
  },
  'yds-high-cut-tactical-boots-black': {
    name: 'YDS Yüksek Konç Dış İskelet Arazi Botu — Siyah',
    origin: 'Ağır Dağ Ayakkabısı',
    colorway: 'Oniks Siyah',
    fabricSummary:
      'Dört üst kilitleme kancası, nervürlü burun koruması ve sağlam dış iskelet çerçevesiyle 8 inç siyah nubuk & Cordura bot.',
    description:
      'Ağır yük taşımaları ve taşlı dere yataklarında maksimum bilek kilidi ve kaval kemiği koruması sunar.',
    specs: {
      weight: '720 g tek bot (42 Numara)',
      weatherProtection: '8 İnç Yüksek Çalı & Su Bariyeri',
      mill: 'YDS Taktik Ayakkabı',
      fit: 'Yüksek Bilek Keşif Desteği',
    },
    care: 'Kuru fırçalayın ve düzenli nubuk bakımı uygulayın.',
  },
  'yds-kestrel-high-cut-boots-coyote': {
    name: 'YDS Yüksek Konç Dış İskelet Arazi Botu — Çöl Beji',
    origin: 'Ağır Dağ Ayakkabısı',
    colorway: 'Çöl Beji & Taş Grisi',
    fabricSummary:
      'Darbe emici taş grisi dış iskelet taban üzerinde nefes alabilen Cordura ve çöl beji nubuk yüksek dağ botu.',
    description:
      'Kireçtaşı kayalıklar, kuru Akdeniz makilikleri ve çok günlük dağ yürüyüşleri için sıcak toprak tonlu yüksek konç YDS modeli.',
    specs: {
      weight: '715 g tek bot (42 Numara)',
      weatherProtection: 'Aşınmaya Dirençli Nubuk & Cordura',
      mill: 'YDS Taktik Ayakkabı',
      fit: 'Yüksek Bilek Keşif Desteği',
    },
    care: 'Süet fırçası ile temizleyip hidrofobik sprey sıkın.',
  },
  'chiruca-hunter-dark-brown-nubuck-boots': {
    name: 'Chiruca Hunter Klasik Nubuk Avcı Botu',
    origin: 'La Rioja / İspanya',
    colorway: 'Koyu Çikolata Kahve & Haki',
    fabricSummary:
      'Dolgulu haki Cordura bilek yakası, pirinç kancalar ve derin dişli siyah tabana sahip İspanyol yapımı tam nubuk bot.',
    description:
      'Yıllarca ıslak fundalık ve çamurlu patikalara dayanacak klasik İspanyol avcı botu. Yumuşak koyu kahve nubuk ayağı sıkmadan hızlıca şekil alır.',
    specs: {
      weight: '690 g tek bot (42 Numara)',
      weatherProtection: 'Su İtici İşlemli İspanyol Nubuk Deri',
      mill: 'Chiruca / La Rioja, İspanya',
      fit: 'Klasik Avrupa Avcı Kalıbı',
    },
    care: 'Yumuşak fırçayla temizleyip ıslak avlar sonrası Chiruca Hidrofugante uygulayın.',
  },
  'chiruca-chestnut-suede-olive-collar-boots': {
    name: 'Chiruca Kestane Süet Yürüyüş & Av Botu',
    origin: 'La Rioja / İspanya',
    colorway: 'Kestane Süet & Orman Haki',
    fabricSummary:
      'Orman hakisi Cordura bilek dolgusu, çelik D-halkalar ve arazi dişli tabanla kestane kahvesi süet bot.',
    description:
      'Takviyeli topuk yapısı ve darbe emici ergonomik orta tabanıyla hem hafif hem şaşırtıcı derecede sağlam süet takip botu.',
    specs: {
      weight: '615 g tek bot (42 Numara)',
      weatherProtection: 'Su İtici Süet & Cordura',
      mill: 'Chiruca / La Rioja, İspanya',
      fit: 'Çevik Orta Kesim Arazi Kalıbı',
    },
    care: 'Kuru kirleri fırçalayıp süet su yalıtım spreyi ile koruyun.',
  },
  'yds-lace-shroud-field-boots-coyote': {
    name: 'YDS Bağcık Korumalı Taktik Arazi Botu — Çöl Beji',
    origin: 'Takılma Önleyici Arazi Botu',
    colorway: 'Çöl Beji & Gri',
    fabricSummary:
      'Özel ön bağcık koruma kapağı, delikli nefes alan astar ve dış iskelet tabanlı yüksek konç çöl beji nubuk bot.',
    description:
      'Sık çalılık ve dikenliklerde bağcık ilmeklerinin takılmasını önlemek için geliştirilmiştir. Ön kapak toz ve çamuru dışarıda tutar.',
    specs: {
      weight: '710 g tek bot (42 Numara)',
      weatherProtection: 'Takılma Önleyici Kapak & Hidrofobik Nubuk',
      mill: 'YDS Taktik Ayakkabı',
      fit: 'Yüksek Destekli Anatomik Kalıp',
    },
    care: 'Nemli bezle silip oda sıcaklığında kendi halinde kurutun.',
  },
  'miltec-einsatzhandschuh-touch-gloves-olive': {
    name: 'Mil-Tec Taktik "Touch" Dokunmatik Avcı Eldiveni',
    origin: 'Hassas Tetik Hissi Serisi',
    colorway: 'Taktik Haki',
    fabricSummary:
      'Kaymaz sentetik deri avuç içi, cırtlı bilek bandı ve dokunmatik başparmak & işaret parmağı uçlu dar kesim haki eldiven.',
    description:
      'Soğuk havada eldiveni çıkarmadan GPS, termal optik ve akıllı telefon kullanmanızı sağlar. İnce kesim parmak yapısı net tetik kontrolü sunar.',
    specs: {
      weight: '82 g çift',
      weatherProtection: 'İletken Dokunmatik Parmak Uçları',
      mill: 'Mil-Tec Outdoor Equipment',
      fit: 'İkinci Ten Hassas Tetik Kesimi',
    },
    care: '30°C soğuk suda elde yıkayın. Düz kurutun.',
  },
  'blackhawk-solag-half-finger-tactical-gloves': {
    name: 'Blackhawk! S.O.L.A.G. Yarım Parmak Atıcı Eldiveni',
    origin: 'Yüksek El Becerisi Serisi',
    colorway: 'Askeri Haki & Mat Siyah',
    fabricSummary:
      'Kalıplı eklem koruması, dolgulu sentetik deri avuç içi ve çift bilek kayışına sahip ağır hizmet yarım parmak eldiven.',
    description:
      'Parmak uçlarını serbest bırakarak hızlı fişek dolumu ve dürbün ayarı sağlarken el üstü ve avuç içini darbeden korur.',
    specs: {
      weight: '115 g çift',
      weatherProtection: 'Kalıplı Eklem Koruması & Kaymaz Avuç',
      mill: 'Blackhawk! Taktik Serisi',
      fit: 'Çift Kayışlı Yarım Parmak Kesim',
    },
    care: 'Nemli bezle temizleyip doğrudan ısıdan uzakta kurutun.',
  },
  'chiruca-heavy-duty-braided-boot-laces-240': {
    name: 'Chiruca Ağır Hizmet Örgü Bot Bağcığı (240 cm)',
    origin: 'La Rioja / İspanya',
    colorway: 'Benekli Haki-Kahve',
    fabricSummary:
      'Sızdırmaz metalik gri uçlu, 240 cm ekspedisyon uzunluğunda orijinal Chiruca yüksek çekme dayanımlı hidrofobik örgü bağcık.',
    description:
      'Yüksek konçlu dağ ve avcı botları için özel 240 cm boyunda; ıslanınca şişmeyen ve düğümü kendiliğinden çözülmeyen örgü ip.',
    specs: {
      weight: '42 g Hidrofobik Örgülü Çekirdek',
      weatherProtection: 'Yüksek Çekme, Aşınma & Çürüme Direnci',
      mill: 'Chiruca / La Rioja, İspanya',
      fit: '240 cm (8–10 Kapsüllü Yüksek Botlar İçin)',
    },
    care: 'Çamurlanırsa soğuk suda durulayın.',
  },
  'chiruca-hidrofugante-waterproof-boot-spray': {
    name: 'Chiruca Hidrofugante Su Geçirmez Bot Spreyi',
    origin: 'La Rioja / İspanya',
    colorway: 'Şeffaf Koruyucu Sprey (150 ml)',
    fabricSummary:
      'Nubuk, süet, tam sırçalı deri ve Cordura membranlı botlar için aerosol içermeyen nefes alabilir su yalıtım spreyi.',
    description:
      'Gore-Tex gibi nefes alabilen gözenekleri tıkamadan bot yüzeyinde su damlacığı iticiliği kazandırır; çamur ve yağ lekelerini önler.',
    specs: {
      weight: '150 ml Pompalı Püskürtücü',
      weatherProtection: 'Nefes Alabilen Hidrofobik Bariyer',
      mill: 'Chiruca / La Rioja, İspanya',
      fit: 'Nubuk, Süet, Deri & Cordura',
    },
    care: 'Temiz ve kuru bota 20 cm mesafeden eşit sıkın; kurumaya bırakın.',
  },
  'roebuck-505-step1-ultra-rust-cleaner': {
    name: 'Roebuck 505 Step 1 Ultra Pas & Bakım Temizleyici',
    origin: 'Silah & Metal Bakımı',
    colorway: 'Kırmızı & Siyah Basınçlı Kutu',
    fabricSummary:
      'Çelik namlular, şoklar ve metal ekipmanlar için hızlı etkili Step 1 yüzey pası, barut kalıntısı ve nem çözücü sprey.',
    description:
      'Yağışlı saha avları sonrasında koruyucu yağ sürmeden önce yüzeydeki hafif oksidasyonu, barut artığını ve hapsolmuş nemi çözer.',
    specs: {
      weight: '200 ml Basınçlı Sprey Kutu',
      weatherProtection: 'Hızlı Nem & Pas Uzaklaştırma',
      mill: 'Roebuck 505 Bakım Laboratuvarı',
      fit: 'Namlular, Şoklar, Mekanizma & Aletler',
    },
    care: 'Havalandırılan ortamda uygulayın; yağlama öncesi temiz bezle silin.',
  },
  'kids-hare-camo-ls-tee': {
    name: 'Çocuk Orman Tavşanı Kamuflaj Uzun Kollu Tişört',
    origin: 'Çocuk Saha Kamuflajı',
    colorway: 'Meşe & Yaban Tavşanı Baskılı',
    fabricSummary:
      'Göğsünde gerçekçi yaban tavşanı baskısı bulunan hafif, nefes alabilen çocuk kamuflaj uzun kollu tişört.',
    description:
      'Genç doğa tutkunları için dört mevsim kullanıma uygun, yumuşak iç yüzeyli ve ribana manşetli nefes alabilen saha tişörtü.',
    specs: {
      weight: '185 gsm Nefes Alabilen Penye',
      weatherProtection: 'Dört Mevsim Orman Kamuflajı',
      mill: 'GREENHUNTERS Çocuk Serisi',
      fit: 'Çocuk Aktif Kalıp',
    },
    care: '30°C soğuk suda ters çevirerek yıkayın. Asarak kurutun.',
  },
  'kids-archer-olive-camo-raglan-tee': {
    name: 'Archer Camp Çocuk Kamuflaj Kollu Tişört — Haki',
    origin: 'Çocuk Saha Giyimi',
    colorway: 'Haki / Orman Kamuflaj',
    fabricSummary:
      'Haki penye pamuk gövde ile orman kamuflaj kısa kolları ve güçlendirilmiş bisiklet yakayı birleştiren çocuk tişört.',
    description:
      'Sıcak havalarda rahat hareket için nefes alabilen haki pamuk gövde ve kamuflaj kollu hafif çocuk tişörtü.',
    specs: {
      weight: '190 gsm Penye Pamuk',
      weatherProtection: 'Nefes Alabilen Yazlık Örgü',
      mill: 'Archer Camp Çocuk',
      fit: 'Çocuk Klasik Kalıp',
    },
    care: 'Benzer renklerle 30°C’de yıkayın. Ağartıcı kullanmayın.',
  },
  'kids-archer-olive-hooded-softshell': {
    name: 'Archer Camp Çocuk Kapüşonlu Softshell Mont — Haki',
    origin: 'Çocuk Rüzgar Geçirmez Dış Giyim',
    colorway: 'Taktik Haki / Turuncu Detay',
    fabricSummary:
      'İçi polarlı, turuncu fermuar elcikli ve elastik manşetli rüzgar geçirmez çocuk kapüşonlu softshell mont.',
    description:
      'Şekillendirilmiş kapüşonu, fermuarlı yan cepleri ve yüksek görünürlüklü turuncu elcikleriyle her hava koşuluna dayanıklı çocuk montu.',
    specs: {
      weight: '310 gsm Lamine Softshell',
      weatherProtection: 'Rüzgar Geçirmez & Su İtici',
      mill: 'Archer Camp Çocuk',
      fit: 'Çocuk Koruyucu Kesim',
    },
    care: 'Fermuarı kapatıp 30°C soğuk programda yıkayın. Asarak kurutun.',
  },
  'kids-archer-black-hooded-softshell': {
    name: 'Archer Camp Çocuk Kapüşonlu Softshell Mont — Siyah',
    origin: 'Çocuk Rüzgar Geçirmez Dış Giyim',
    colorway: 'Mat Siyah / Kırmızı Detay',
    fabricSummary:
      'Kapüşonlu, kırmızı fermuar detaylı, kol armalı ve sıcak mikro polar iç astarlı mat siyah çocuk softshell mont.',
    description:
      'Rüzgara ve hafif yağmura karşı koruma sağlayan fermuarlı cepli, büzgülü kapüşonlu ve elastik manşetli çocuk outdoor mont.',
    specs: {
      weight: '310 gsm Lamine Softshell',
      weatherProtection: 'Rüzgar Geçirmez & Su İtici',
      mill: 'Archer Camp Çocuk',
      fit: 'Çocuk Koruyucu Kesim',
    },
    care: 'Fermuarı kapatıp 30°C soğuk programda yıkayın. Asarak kurutun.',
  },
  'kids-archer-black-cargo-trousers': {
    name: 'Archer Camp Çocuk Paçası Lastikli Kargo Pantolon — Siyah',
    origin: 'Çocuk Saha Pantolonu',
    colorway: 'Mat Siyah',
    fabricSummary:
      'Esnek lastikli beli, çift kapaklı kargo cebi ve daralan elastik paçalarıyla çocuk saha kargo pantolonu.',
    description:
      'Hareket özgürlüğü sunan derin ön cepler, çift kapaklı yan kargo cepleri ve lastikli paçalarıyla dayanıklı çocuk pantolonu.',
    specs: {
      weight: '245 gsm Esnek Saha Dokuma',
      weatherProtection: 'Aşınmaya Dayanıklı Dokuma',
      mill: 'Archer Camp Çocuk',
      fit: 'Çocuk Lastikli Paça Kargo',
    },
    care: '30°C soğuk programda yıkayın. Asarak kurutun.',
  },
  'kids-archer-olive-cargo-trousers': {
    name: 'Archer Camp Çocuk Paçası Lastikli Kargo Pantolon — Haki',
    origin: 'Çocuk Saha Pantolonu',
    colorway: 'Taktik Haki',
    fabricSummary:
      'Rahat lastikli bel bandı, yan kargo cepleri ve elastik paça manşetleriyle haki çocuk kargo pantolonu.',
    description:
      'Güçlendirilmiş dikişleri, rahat lastikli beli ve güvenli yan kargo cepleriyle günlük arazi kullanımına uygun çocuk pantolonu.',
    specs: {
      weight: '245 gsm Esnek Saha Dokuma',
      weatherProtection: 'Aşınmaya Dayanıklı Dokuma',
      mill: 'Archer Camp Çocuk',
      fit: 'Çocuk Lastikli Paça Kargo',
    },
    care: '30°C soğuk programda yıkayın. Asarak kurutun.',
  },
};
