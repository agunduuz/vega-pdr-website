// lib/constants.ts
export const SITE_CONFIG = {
  name: "Vega",
  fullName: "Vega Boyasız Göçük Düzeltme",
  tagline: "40 Yılı Aşkın Meslek Tecrübesiyle Boyasız Göçük Düzeltme",
  description:
    "Samsun'da 40 yılı aşkın meslek tecrübesiyle boyasız göçük düzeltme (PDR) hizmeti. Dolu hasarı, kapı vuruğu, park hasarı onarımında uzman ekip. Boyasız onarımda orijinal boya korunur.",
  phone: "+90532 267 23 37", // Babanın gerçek numarasını buraya koy
  email: "info@samsunboyasizgocukduzeltme.com",
  address:
    "Çobanözü Mahallesi 9019. Cadde, Toybelen, Küçük Sanayi Sitesi Blok No: 4 D:10, Atakum/Samsun", // Gerçek adresi koy
  googleMapsLink:
    "https://www.google.com/maps/place/Vega+Boyas%C4%B1z+G%C3%B6%C3%A7%C3%BCk+D%C3%BCzeltme/@41.2722622,36.359198,17z/data=!3m1!4b1!4m6!3m5!1s0x4088778e3177bb79:0x8cac9494a70a9f7c!8m2!3d41.2722623!4d36.3640689!16s%2Fg%2F11vr1s48vm?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoKLDEwMDc5MjA3MUgBUAM%3D",
  workingHours: "Pzt-Cmt: 09:00 - 18:00",
  workingHoursFull: "Pazar: Kapalı",
  whatsappMessage: "Merhaba, aracımın hasarı için bilgi almak istiyorum.",
  social: {
    instagram: "https://instagram.com/vegagocukduzeltme",
  },
};

// Çalışma saatleri - Google İşletme Profili ile birebir uyumlu
// (Google Business Profile: Pazar Kapalı, Pzt-Cmt 09:00-18:00)
export const OPENING_HOURS = [
  { day: "Pazar", dayOfWeek: "Sunday", opens: null, closes: null },
  { day: "Pazartesi", dayOfWeek: "Monday", opens: "09:00", closes: "18:00" },
  { day: "Salı", dayOfWeek: "Tuesday", opens: "09:00", closes: "18:00" },
  { day: "Çarşamba", dayOfWeek: "Wednesday", opens: "09:00", closes: "18:00" },
  { day: "Perşembe", dayOfWeek: "Thursday", opens: "09:00", closes: "18:00" },
  { day: "Cuma", dayOfWeek: "Friday", opens: "09:00", closes: "18:00" },
  { day: "Cumartesi", dayOfWeek: "Saturday", opens: "09:00", closes: "18:00" },
] as const;

// Schema.org openingHoursSpecification (Google yapısal veri formatı)
// Kapalı günler Google'ın önerdiği şekilde opens/closes "00:00" ile belirtilir.
export const OPENING_HOURS_SCHEMA = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:00",
    closes: "18:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Sunday",
    opens: "00:00",
    closes: "00:00",
  },
];

export const SERVICES = [
  {
    id: "boyasiz-gocuk",
    title: "Boyasız Göçük Düzeltme (PDR)",
    description:
      "Orijinal boyayı koruyarak göçük onarımı.",
    icon: "wrench",
    image: "/images/pdr-1.webp",
    slug: "boyasiz-gocuk-duzeltme",
  },
  {
    id: "kaporta-boya-onarim",
    title: "Kaporta Onarım",
    description:
      "Ciddi hasarlar için profesyonel kaporta düzeltme ve onarım hizmetleri.",
    icon: "hammer",
    image: "/images/kaporta-1.webp",
    slug: "kaporta-boya-onarim",
  },
  {
    id: "lokal-boya",
    title: "Lokal Boya & Rötuş",
    description:
      "Derin çizikler ve boya hasarları için lokal boya uygulaması.",
    icon: "paintbrush",
    image: "/images/boya-1.webp",
    slug: "lokal-boya",
  },
];

export const FEATURES = [
  {
    id: "experience",
    title: "40 Yılı Aşkın Tecrübe",
    description: "Genç yaşta sanayide başlayan meslek, bugün kendi dükkânımızda sürüyor.",
    icon: "award",
  },
  {
    id: "paint-protection",
    title: "Orijinal Boya Koruması",
    description: "Aracınızın orijinal boyası bozulmadan işlem yapılır.",
    icon: "shield-check",
  },
  {
    id: "customer-satisfaction",
    title: "Yaptığımız İşler Ortada",
    description: "Onarımlarımızın öncesini ve sonrasını galeride görebilirsiniz.",
    icon: "thumbs-up",
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/galeri", label: "Galeri" },
  { href: "/blog", label: "Blog" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export const GALLERY_ITEMS = [
  // Skoda
  {
    id: "skoda-1",
    before: "/images/gallery/skoda-before-1.webp",
    after: "/images/gallery/skoda-after-1.webp",
    alt: "Skoda araç göçük onarımı",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  // Audi
  {
    id: "audi-1",
    before: "/images/gallery/audi-before-1.webp",
    after: "/images/gallery/audi-after-2.webp",
    alt: "Audi kapı hasarı onarımı",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  // Honda
  {
    id: "honda-1",
    before: "/images/gallery/honda-before-1.webp",
    after: "/images/gallery/honda-after-1.webp",
    alt: "Honda kapı göçük düzeltme",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  // Toyota
  {
    id: "toyota-1",
    before: "/images/gallery/toyota-before-1.webp",
    after: "/images/gallery/toyota-after-1.webp",
    alt: "Toyota çamurluk göçük onarımı",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  {
    id: "audi-2",
    before: "/images/gallery/audi-before-2.webp",
    after: "/images/gallery/audi-after-1.webp",
    alt: "Audi çamurluk onarımı",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },

  {
    id: "honda-2",
    before: "/images/gallery/honda-before-2.webp",
    after: "/images/gallery/honda-after-2.webp",
    alt: "Honda çamurluk onarımı",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  // Nissan
  {
    id: "nissan-1",
    before: "/images/gallery/nissan-before-1.webp",
    after: "/images/gallery/nissan-after-1.webp",
    alt: "Nissan kapı hasarı düzeltme",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },

  // VW (Volkswagen)
  {
    id: "wv-1",
    before: "/images/gallery/wv-1-before-1.webp",
    after: "/images/gallery/wv-1-after-1.webp",
    alt: "Volkswagen kapı onarımı",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  {
    id: "wv-2",
    before: "/images/gallery/wv-1-before-2.webp",
    after: "/images/gallery/wv-1-after-2.webp",
    alt: "Volkswagen çamurluk düzeltme",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  {
    id: "wv-3",
    before: "/images/gallery/wv-before-1.webp",
    after: "/images/gallery/wv-after-1.webp",
    alt: "Volkswagen göçük onarımı",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  {
    id: "wv-4",
    before: "/images/gallery/wv-before-2.webp",
    after: "/images/gallery/wv-after-2.webp",
    alt: "Volkswagen kapı düzeltme",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
  {
    id: "wv-5",
    before: "/images/gallery/wv-before-3.webp",
    after: "/images/gallery/wv-after-3.webp",
    alt: "Volkswagen çamurluk onarımı",
    category: "boyasiz-gocuk",
    categoryName: "Boyasız Göçük Düzeltme",
  },
];

export const SERVICES_PAGE_DATA = [
  {
    id: "pdr",
    title: "Boyasız Göçük Düzeltme (PDR)",
    description:
      "Orijinal boyayı koruyarak, aracınızda oluşan göçükleri onarıyoruz. Dolu hasarı ve park kazaları için uygun bir çözüm.",
    icon: "Wrench",
    image: "/images/services/boyasiz-gocuk-duzeltme.webp",
    slug: "boyasiz-gocuk-duzeltme",
  },
  {
    id: "lokal-boya",
    title: "Lokal Boya ve Rötuş",
    description:
      "Sadece hasarlı bölgeye uygulanan, rengi çevresine uydurulan mikro onarım tekniği. Çizikler ve küçük sürtmeler için ekonomik.",
    icon: "Droplet",
    image: "/images/services/boya.webp",
    slug: "lokal-boya",
  },
  {
    id: "dolu-hasari",
    title: "Dolu Hasarı Onarımı",
    description:
      "Yoğun dolu yağışı sonrası oluşan yüzlerce göçüğü, özel masaj tekniği ile boyaya zarar vermeden tek tek düzeltiyoruz.",
    icon: "Cloud",
    image: "/images/services/dolu-onarim.webp",
    slug: "dolu-hasari",
  },
  {
    id: "kaporta-boya-onarim",
    title: "Kaporta & Boya Onarımı",
    description:
      "Çarpma ve kaza sonucu oluşan kaporta hasarlarını onarıyoruz. Parça değişimi gerekiyorsa sigortadan gelen parçaları kullanıyoruz.",
    icon: "Car",
    image: "/images/kaporta-1.webp",
    slug: "kaporta-boya-onarim",
  },
] as const;

export const FAQ_DATA = [
  {
    id: "faq-1",
    question: "Onarım süresi ne kadar sürüyor?",
    answer:
      "Onarım süresi; hasarın boyutuna, yerine ve derinliğine göre değişir. Aynı gün biten işler de, 1 haftayı bulan işler de olur. Hasar ve işlem süresi hakkında detaylı bilgi almak için WhatsApp üzerinden bizimle iletişime geçebilirsiniz.",
  },
  {
    id: "faq-2",
    question: "Boyasız göçük düzeltme değer kaybını önler mi?",
    answer:
      "Boya yapılmadığı için orijinal boya korunur ve boya kalınlığı değişmez. Bu, değer kaybını azaltmaya yardımcı olur.",
  },
  {
    id: "faq-3",
    question: "Garanti veriyor musunuz?",
    answer:
      "Yazılı bir garanti vermiyoruz. Sonuç içinize sinmezse aracınıza yeniden bakar, işlemi tekrar yapabiliriz.",
  },
] as const;
