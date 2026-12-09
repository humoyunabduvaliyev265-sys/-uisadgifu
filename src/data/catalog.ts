import type { PortfolioItem, ReviewItem, ServiceCategory, ServiceItem } from '../types';

export const CATEGORY_LABELS: Record<ServiceCategory | 'all', string> = {
  all: 'Barcha xizmatlar',
  dasturlash: 'Dasturlash',
  dizayn: 'Dizayn va 3D',
  marketing: 'Marketing va SEO',
  media: 'Video va Media',
  avtomatlashtirish: 'Botlar va Tizimlar',
};

export const HERO_IMAGE = '/src/assets/images/hero_futuristic_tech_1796813424730.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_humoyun_studio_1796813427034.jpg';

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    orderIndex: 1,
    title: 'Veb-sayt yaratish',
    category: 'dasturlash',
    shortDescription:
      'Korporativ, biznes va xizmat ko‘rsatish kompaniyalari uchun tezkor hamda zamonaviy veb-saytlar.',
    fullDescription:
      'Biznesingiz nufuzini oshiradigan, barcha qurilmalarga moslashuvchan, yuqori tezlik va SEO talablariga javob beradigan professional veb-saytlar ishlab chiqamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '7–14 kun',
    benefits: [
      'Yuqori Google PageSpeed va tezkor yuklanish',
      'Mobil, planshet va desktop ekranlar uchun moslashuv',
      'Qulay boshqaruv paneli va xavfsiz arxitektura',
    ],
    included: [
      'Individual UI/UX dizayn va arxitektura',
      'Frontend va Backend dasturlash',
      'SSL sertifikat va asosiy SEO sozlash',
      '30 kunlik bepul texnik qo‘llab-quvvatlash',
    ],
    visualKey: 'website',
    isActive: true,
  },
  {
    id: 'online-stores',
    orderIndex: 2,
    title: 'Internet-do‘konlar yaratish',
    category: 'dasturlash',
    shortDescription:
      'Click, Payme va Uzum to‘lov tizimlariga ulangan to‘liq elektron tijorat platformalari.',
    fullDescription:
      'Mahsulotlarni qulay filtrlash, savatcha, onlayn to‘lovlar, kuryerlik integratsiyasi va ombor nazorati bilan jihozlangan zamonaviy internet-do‘kon yaratib beramiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '14–21 kun',
    benefits: [
      'Click, Payme va karta orqali avtomatik to‘lov',
      'Buyurtmalarni real vaqtda kuzatish va CRM bilan bog‘lash',
      'Konversiyani oshiruvchi tezkor xarid jarayoni',
    ],
    included: [
      'Mahsulot katalogi, filtrlar va qidiruv',
      'Savatcha va tezkor buyurtma sahifasi',
      'To‘lov tizimlari va Telegram bildirishnoma',
      'Sotuvchi va admin boshqaruv paneli',
    ],
    visualKey: 'ecommerce',
    isActive: true,
  },
  {
    id: 'telegram-bot-development',
    orderIndex: 3,
    title: 'Telegram bot yaratish',
    category: 'avtomatlashtirish',
    shortDescription:
      'Savdo, buyurtma qabul qilish, to‘lov va mijozlar bilan ishlash uchun aqlli Telegram botlar.',
    fullDescription:
      'Telegram ichida WebApp (Mini App), to‘lov tizimlari, katalog, avtomatik hisobot va admin paneli mavjud bo‘lgan yuqori yuklamaga chidamli botlar yaratamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '4–10 kun',
    benefits: [
      '24/7 uzluksiz avtomatik savdo va mijoz qabul qilish',
      'Telegram Mini App orqali zamonaviy do‘kon interfeysi',
      'Excel/CRM va Google Sheets bilan avtomatik sinxronizatsiya',
    ],
    included: [
      'Bot logikasi va ko‘p tilli menyu',
      'Admin panel va ommaviy xabar yuborish',
      'Click/Payme to‘lov integratsiyasi',
      'Serverga joylashtirish va 24/7 monitoring',
    ],
    visualKey: 'telegram-bot',
    isActive: true,
  },
  {
    id: 'ai-chatbot-development',
    orderIndex: 4,
    title: 'AI chatbot yaratish',
    category: 'avtomatlashtirish',
    shortDescription:
      'Mijozlar savollariga inson kabi aniq javob beruvchi sun’iy intellekt konsultant botlar.',
    fullDescription:
      'Kompaniyangiz ma’lumotlar bazasiga o‘qitilgan, o‘zbek, rus va ingliz tillarida 24/7 savdo va qo‘llab-quvvatlash xizmatini ko‘rsatadigan AI chatbotlar integratsiya qilamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '7–14 kun',
    benefits: [
      'Operator xarajatlarini 70% gacha qisqartirish',
      'Bir soniya ichida aniq va muloyim javoblar',
      'Veb-sayt, Telegram va Instagram Direct bilan integratsiya',
    ],
    included: [
      'Bilimlar bazasi (RAG) va prompt muhandisligi',
      'CRM tizimiga mijoz kontaktlarini uzatish',
      'Ovozli va matnli xabarlarni tushunish',
      'Analitika va suhbatlar nazorati',
    ],
    visualKey: 'ai-chatbot',
    isActive: true,
  },
  {
    id: 'mobile-app-development',
    orderIndex: 5,
    title: 'Mobil ilovalar yaratish',
    category: 'dasturlash',
    shortDescription:
      'iOS va Android platformalari uchun App Store hamda Google Play’ga tayyor mobil ilovalar.',
    fullDescription:
      'Startaplar va yirik bizneslar uchun yuqori unumdorlikka ega, push-bildirishnomali, geolokatsiya va onlayn to‘lovli mobil ilovalarni noldan ishlab chiqamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '21–45 kun',
    benefits: [
      'iOS va Android uchun yagona sifatli kod bazasi',
      'Silliq animatsiyalar va intuitiv foydalanuvchi tajribasi',
      'App Store va Google Play do‘konlariga joylash ko‘magi',
    ],
    included: [
      'Mobil UI/UX prototip va dizayn tizimi',
      'Backend API va ma’lumotlar bazasi',
      'Push-bildirishnoma va autentifikatsiya',
      'Do‘konlarga nashr qilish va testlash',
    ],
    visualKey: 'mobile-app',
    isActive: true,
  },
  {
    id: 'ui-ux-design',
    orderIndex: 6,
    title: 'UI/UX dizayn',
    category: 'dizayn',
    shortDescription:
      'Veb-sayt va mobil ilovalar uchun foydalanuvchini jalb qiluvchi zamonaviy Figma dizaynlar.',
    fullDescription:
      'Foydalanuvchi psixologiyasi va xalqaro dizayn standartlari asosida qulay, tushunarli va estetik jihatdan mukammal interfeys hamda interaktiv prototiplar yaratamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '5–12 kun',
    benefits: [
      'Foydalanuvchi yo‘lini soddalashtirish va konversiyani oshirish',
      'Dasturchilar uchun tayyor Design System va komponentlar',
      'Light/Dark rejim va barcha ekran o‘lchamlari',
    ],
    included: [
      'Raqobatchilar tahlili va Wireframe',
      'Figma’da to‘liq UI dizayn va komponentlar',
      'Interaktiv kliklanadigan prototip',
      'Mobil va desktop adaptiv maketlar',
    ],
    visualKey: 'ui-ux',
    isActive: true,
  },
  {
    id: 'logo-design',
    orderIndex: 7,
    title: 'Logotip yaratish',
    category: 'dizayn',
    shortDescription:
      'Brendingiz falsafasini aks ettiruvchi noyob, esda qolarli va vektor logotiplar.',
    fullDescription:
      'Raqobatchilardan ajralib turadigan, har qanday o‘lchamda — vizitkadan katta bannergacha tiniq ko‘rinadigan professional logotip konsepsiyalarini tayyorlaymiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '3–6 kun',
    benefits: [
      '100% original va mualliflik g‘oyasi',
      'Barcha bosma va raqamli formatlarda tiniq ko‘rinish',
      'Tez taniladigan zamonaviy geometrik shakl',
    ],
    included: [
      '3 ta turli kreativ konsepsiya',
      'Ranglar palitrasi va shrift tanlovi',
      'AI, SVG, EPS, PDF va PNG fayllar',
      '3D mokaplarda taqdimot',
    ],
    visualKey: 'logo',
    isActive: true,
  },
  {
    id: 'graphic-design',
    orderIndex: 8,
    title: 'Grafik dizayn',
    category: 'dizayn',
    shortDescription:
      'Reklama bannerlari, kataloglar, qadoqlash va ijtimoiy tarmoqlar uchun vizual materiallar.',
    fullDescription:
      'Brendingizning vizual tilini kuchaytiradigan, mijoz e’tiborini bir zumda tortadigan yuqori sifatli poligrafiya va raqamli grafik materiallar tayyorlaymiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '2–7 kun',
    benefits: [
      'Reklama kampaniyalarida yuqori CTR ko‘rsatkichi',
      'Bosmaxona standartlariga to‘liq mos fayllar',
      'Yagona uslub va vizual uyg‘unlik',
    ],
    included: [
      'SMM postlar, bannerlar va flayerlar',
      'Qadoq (packaging) va etiketka dizayni',
      'Taqdimot (Pitch Deck) slaydlari',
      'Tahrirlash uchun manba fayllar',
    ],
    visualKey: 'graphic-design',
    isActive: true,
  },
  {
    id: 'branding',
    orderIndex: 9,
    title: 'Brending xizmatlari',
    category: 'dizayn',
    shortDescription:
      'Kompaniyangiz uchun to‘liq Brandbook, firma uslubi va bozor pozitsiyasi yaratish.',
    fullDescription:
      'Logotipdan tortib korporativ hujjatlar, xodimlar kiyimi, tashqi reklama va ijtimoiy tarmoq uslubigacha bo‘lgan yaxlit brend tizimini shakllantiramiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '10–18 kun',
    benefits: [
      'Bozorda premium va ishonchli kompaniya imiji',
      'Barcha kanallarda bir xil va taniluvchan ko‘rinish',
      'Xodimlar va dizaynerlar uchun aniq qo‘llanma',
    ],
    included: [
      'Brend strategiyasi va neyming maslahati',
      'Logotip, rang tizimi va tipografika',
      'To‘liq Brandbook (PDF qo‘llanma)',
      'Korporativ tashrif qog‘ozlari va blankalar',
    ],
    visualKey: 'branding',
    isActive: true,
  },
  {
    id: 'smm-services',
    orderIndex: 10,
    title: 'SMM xizmatlari',
    category: 'marketing',
    shortDescription:
      'Instagram, Telegram va YouTube sahifalaringizni kompleks yuritish va mijoz oqimini oshirish.',
    fullDescription:
      'Kontent strategiya, professional vizual dizayn, Reels ssenariylari va maqsadli target reklamasi orqali brendingiz auditoriyasi va savdosini o‘stiramiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: 'Oylik xizmat',
    benefits: [
      'Maqsadli auditoriyadan barqaror lid va buyurtmalar',
      'Doimiy va sifatli kontent rejasi',
      'Har oylik batafsil KPI va ROI hisoboti',
    ],
    included: [
      'Kontent-reja va kopirayting',
      'Grafik dizayn va Reels montaj',
      'Meta Ads (Instagram/Facebook) target sozlash',
      'Auditoriya tahlili va oylik hisobot',
    ],
    visualKey: 'smm',
    isActive: true,
  },
  {
    id: 'seo-optimization',
    orderIndex: 11,
    title: 'SEO optimizatsiya',
    category: 'marketing',
    shortDescription:
      'Veb-saytingizni Google va Yandex qidiruv tizimlarida TOP o‘rinlarga olib chiqish.',
    fullDescription:
      'Texnik audit, kalit so‘zlar semantikasi, tezlik optimizatsiyasi va sifatli kontent strategiyasi yordamida saytingizga bepul organik trafik jalb qilamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '14–30 kun',
    benefits: [
      'Reklamasiz doimiy va sifatli mijozlar oqimi',
      'Core Web Vitals va sahifa tezligi oshishi',
      'Raqobatchilarga nisbatan kuchli qidiruv pozitsiyasi',
    ],
    included: [
      'To‘liq texnik SEO audit',
      'Semantik yadro va meta-teglar sozlash',
      'Schema.org mikro-razmetka va sitemap',
      'Google Search Console va Analytics ulash',
    ],
    visualKey: 'seo',
    isActive: true,
  },
  {
    id: 'video-editing',
    orderIndex: 12,
    title: 'Video montaj',
    category: 'media',
    shortDescription:
      'Reels, YouTube, reklama roliklari va taqdimotlar uchun dinamik hamda kinematografik montaj.',
    fullDescription:
      'Rang korreksiyasi, ovoz dizayni, dinamik o‘tishlar va zamonaviy subtitrlar bilan tomoshabinni oxirigacha ushlab turuvchi videolar tayyorlaymiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '2–5 kun',
    benefits: [
      'Tomosha davomiyligi va qamrovning keskin oshishi',
      'Kinoteatr darajasidagi rang va tovush sifati',
      '4K va vertikal (9:16) formatlarda tayyorlash',
    ],
    included: [
      'Kadrlar montaji va ritm sozlash',
      'Color Grading (rang korreksiyasi)',
      'Sound Design va fon musiqasi',
      'Animatsion subtitrlar va grafik elementlar',
    ],
    visualKey: 'video-editing',
    isActive: true,
  },
  {
    id: 'motion-graphics',
    orderIndex: 13,
    title: 'Motion grafika',
    category: 'media',
    shortDescription:
      'Mahsulot va xizmatlarni tushunarli hamda ta’sirli ko‘rsatuvchi 2D/3D animatsion roliklar.',
    fullDescription:
      'IT mahsulotlar, ilovalar, logotiplar va reklama kampaniyalari uchun After Effects va Cinema 4D’da zamonaviy motion-dizayn roliklar yaratamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '5–10 kun',
    benefits: [
      'Murakkab g‘oyalarni 30 soniyada tushunarli tushuntirish',
      'Brend uchun yuqori darajali reklama taassuroti',
      'Barcha ijtimoiy tarmoq va ekranlarga mos formatlar',
    ],
    included: [
      'Ssenariy va storyboard ishlab chiqish',
      'Vektor/3D elementlar va animatsiya',
      'Professional diktor ovozi va SFX',
      'Full HD / 4K natijaviy render',
    ],
    visualKey: 'motion-graphics',
    isActive: true,
  },
  {
    id: '3d-modeling',
    orderIndex: 14,
    title: '3D modellashtirish',
    category: 'dizayn',
    shortDescription:
      'Mahsulot vizualizatsiyasi, arxitektura va veb-ilovalar uchun fotorealistik 3D modellar.',
    fullDescription:
      'Blender, Cinema 4D va Three.js uchun optimallashtirilgan teksturali 3D obyektlar, interyer/eksteryer vizuallar hamda reklama renderlari tayyorlaymiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '5–14 kun',
    benefits: [
      'Mahsulotni ishlab chiqarishdan oldin real ko‘rinishda ko‘rish',
      'Veb-saytlar uchun yengil GLB/GLTF 3D modellar',
      'Yuqori aniqlikdagi studiya yoritilishi',
    ],
    included: [
      '3D geometriya va topologiya qurish',
      'PBR materiallar va teksturalash',
      'Studiya yoritish va fotorealistik render',
      'OBJ, FBX, GLTF/GLB formatlarda topshirish',
    ],
    visualKey: '3d-modeling',
    isActive: true,
  },
  {
    id: 'game-development',
    orderIndex: 15,
    title: 'O‘yin yaratish',
    category: 'dasturlash',
    shortDescription:
      'Mobil, Web va PC uchun qiziqarli 2D/3D o‘yinlar hamda interaktiv geymifikatsiya loyihalari.',
    fullDescription:
      'Unity, Unreal Engine va HTML5/WebGL texnologiyalarida o‘yin mexanikasi, fizika, ko‘p o‘yinchi tizimi va monetizatsiyaga ega o‘yinlar yaratamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '21–60 kun',
    benefits: [
      'Barqaror FPS va silliq o‘yin fizikasi',
      'Telegram Mini App va mobil do‘konlar uchun moslashuv',
      'Reklama va ichki xaridlar integratsiyasi',
    ],
    included: [
      'O‘yin dizayn hujjati (GDD) va prototip',
      '2D/3D aktivlar va animatsiyalar',
      'O‘yin mantiqi, reyting va saqlash tizimi',
      'Testlash va platformalarga tayyorlash',
    ],
    visualKey: 'game-dev',
    isActive: true,
  },
  {
    id: 'desktop-applications',
    orderIndex: 16,
    title: 'Desktop dasturlar',
    category: 'dasturlash',
    shortDescription:
      'Windows, macOS va Linux uchun tezkor hamda oflayn ishlaydigan korporativ dasturlar.',
    fullDescription:
      'Do‘konlar, klinikalar, omborlar va ishlab chiqarish korxonalari uchun skaner, printer va lokal bazalar bilan ishlaydigan desktop dasturlar yaratamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '14–30 kun',
    benefits: [
      'Internetsiz (oflayn) ham barqaror ishlash',
      'Kassa apparati, shtrix-kod skaneri va chek printeriga ulanish',
      'Yuqori xavfsizlik va tezkor interfeys',
    ],
    included: [
      'Cross-platform (Windows/macOS) dastur',
      'Lokal va bulutli ma’lumotlar sinxronizatsiyasi',
      'Rollar va xodimlar nazorati',
      'O‘rnatish paketi (.exe/.dmg) va qo‘llanma',
    ],
    visualKey: 'desktop-app',
    isActive: true,
  },
  {
    id: 'python-programming',
    orderIndex: 17,
    title: 'Python dasturlash',
    category: 'dasturlash',
    shortDescription:
      'Backend API, ma’lumotlar tahlili, parserlar va murakkab server yechimlari Python’da.',
    fullDescription:
      'Django, FastAPI va zamonaviy Python ekotizimi yordamida tezkor backend tizimlar, veb-skreyperlar, moliyaviy skriptlar va AI integratsiyalarini yozamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '5–15 kun',
    benefits: [
      'Toza, hujjatlashtirilgan va kengaytiriluvchi kod',
      'Yuqori tezlikdagi asinxron API arxitekturasi',
      'Avtomatlashtirilgan testlar va Docker konteyner',
    ],
    included: [
      'REST/GraphQL API (FastAPI/Django)',
      'Ma’lumotlarni yig‘ish va qayta ishlash skriptlari',
      'Swagger/OpenAPI hujjatlar',
      'Serverga Docker orqali joylashtirish',
    ],
    visualKey: 'python-dev',
    isActive: true,
  },
  {
    id: 'javascript-development',
    orderIndex: 18,
    title: 'JavaScript dasturlash',
    category: 'dasturlash',
    shortDescription:
      'React, Next.js, TypeScript va Node.js asosida zamonaviy interaktiv veb-ilovalar.',
    fullDescription:
      'Real vaqt rejimida ishlaydigan murakkab SaaS panellar, SPA/SSR ilovalar va yuqori yuklamali Node.js server tizimlarini TypeScript standartida yaratamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '7–20 kun',
    benefits: [
      'TypeScript bilan xatosiz va ishonchli arxitektura',
      'Bir zumda javob beruvchi interaktiv interfeys',
      'Modulli tuzilma va oson kengaytirish',
    ],
    included: [
      'React / Next.js frontend dasturlash',
      'Node.js / Express backend servislar',
      'WebSocket va real-time yangilanishlar',
      'Kod sifati va xavfsizlik auditi',
    ],
    visualKey: 'js-dev',
    isActive: true,
  },
  {
    id: 'wordpress-websites',
    orderIndex: 19,
    title: 'WordPress saytlar',
    category: 'dasturlash',
    shortDescription:
      'O‘zingiz mustaqil boshqara oladigan tezkor va xavfsiz WordPress hamda WooCommerce saytlar.',
    fullDescription:
      'Dasturchi yordamisiz matn va rasmlarni oson o‘zgartirish mumkin bo‘lgan, litsenziyalangan mavzu va xavfsizlik himoyasiga ega WordPress saytlar yaratamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '5–10 kun',
    benefits: [
      'Kontentni bir necha klikda mustaqil yangilash',
      'Kengaytirilgan kesh va tezkor yuklanish',
      'Spam va xakerlik hujumlaridan kuchli himoya',
    ],
    included: [
      'Individual dizayn va Elementor/Gutenberg',
      'WooCommerce va to‘lov plaginlari',
      'Tezlik va kesh optimizatsiyasi',
      'Admin paneldan foydalanish darsi',
    ],
    visualKey: 'wordpress',
    isActive: true,
  },
  {
    id: 'landing-pages',
    orderIndex: 20,
    title: 'Landing page yaratish',
    category: 'dasturlash',
    shortDescription:
      'Reklama trafikingizni haqiqiy mijoz va buyurtmalarga aylantiruvchi bir sahifali saytlar.',
    fullDescription:
      'Har bir bloki savdo psixologiyasi asosida qurilgan, Google/Meta reklamalari uchun yuqori konversiyali va tezkor Landing Page ishlab chiqamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '3–7 kun',
    benefits: [
      'Reklama byudjetidan maksimal samaradorlik',
      'Telegram va CRM’ga to‘g‘ridan-to‘g‘ri ariza tushishi',
      'Tez ishga tushirish va A/B test imkoniyati',
    ],
    included: [
      'Sotuvchi struktura va matnlar yordami',
      'Zamonaviy animatsiyali dizayn',
      'Ariza shakllari va Telegram bot integratsiyasi',
      'Meta Pixel va Google Analytics ulash',
    ],
    visualKey: 'landing-page',
    isActive: true,
  },
  {
    id: 'crm-systems',
    orderIndex: 21,
    title: 'CRM tizimlar',
    category: 'avtomatlashtirish',
    shortDescription:
      'Mijozlar, savdo voronkasi, xodimlar va moliyani yagona tizimda boshqarish.',
    fullDescription:
      'Biznesingiz jarayonlariga to‘liq moslashtirilgan maxsus CRM yaratamiz yoki AmoCRM/Bitrix24 tizimlarini IP-telefoniya va Telegram bilan bog‘lab beramiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '10–25 kun',
    benefits: [
      'Bitta ham mijoz arizasi yo‘qolmaydi',
      'Menejerlar samaradorligini aniq raqamlarda ko‘rish',
      'Avtomatik vazifalar va eslatmalar tizimi',
    ],
    included: [
      'Savdo voronkalari va mijoz kartochkalari',
      'Telegram, Instagram va sayt bilan integratsiya',
      'Rahbar uchun analitika va KPI dashboard',
      'Jamoani o‘qitish va joriy qilish',
    ],
    visualKey: 'crm',
    isActive: true,
  },
  {
    id: 'automation-systems',
    orderIndex: 22,
    title: 'Biznesni avtomatlashtirish',
    category: 'avtomatlashtirish',
    shortDescription:
      'Takrorlanuvchi kundalik ishlarni inson omilisiz avtomatik bajaruvchi aqlli tizimlar.',
    fullDescription:
      'Turli dasturlar, to‘lovlar, ombor hisobi, hisobotlar va xabarnomalarni API hamda webhooklar orqali o‘zaro bog‘lab, vaqt va xarajatlarni tejaymiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '5–15 kun',
    benefits: [
      'Xodimlarning qo‘l mehnatini 80% gacha kamaytirish',
      'Inson xatolarini bartaraf etish',
      'Jarayonlarning 24/7 aniqlikda ishlashi',
    ],
    included: [
      'Biznes jarayonlar auditi va sxemasi',
      'API / Webhook va n8n/Python integratsiyalari',
      'Avtomatik Telegram va PDF hisobotlar',
      'Xatoliklar monitoringi va loglash',
    ],
    visualKey: 'automation',
    isActive: true,
  },
  {
    id: 'database-development',
    orderIndex: 23,
    title: 'Ma’lumotlar bazasi yaratish',
    category: 'avtomatlashtirish',
    shortDescription:
      'PostgreSQL, MongoDB va Firebase asosida xavfsiz, tezkor va kengaytiriluvchi bazalar.',
    fullDescription:
      'Katta hajmdagi ma’lumotlarni soniyaning ulushida qayta ishlash, zaxira nusxalash va himoyalangan kirish huquqlariga ega ma’lumotlar bazasi arxitekturasini quramiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '4–10 kun',
    benefits: [
      'Millionlab yozuvlar bilan ham yuqori tezlik',
      'Avtomatik kunlik zaxira nusxa (Backup)',
      'Ma’lumotlar xavfsizligi va shifrlash',
    ],
    included: [
      'ER-diagramma va sxema loyihalash',
      'Indekslash va so‘rovlarni optimizatsiya qilish',
      'Xavfsizlik qoidalari va rol nazorati',
      'Migratsiya va backup sozlash',
    ],
    visualKey: 'database',
    isActive: true,
  },
  {
    id: 'hosting-domain-assistance',
    orderIndex: 24,
    title: 'Hosting va domen yordami',
    category: 'avtomatlashtirish',
    shortDescription:
      'Domen tanlash, VPS/Cloud server sozlash, SSL sertifikat va saytni xavfsiz ko‘chirish.',
    fullDescription:
      '.uz, .com yoki boshqa domenlarni ro‘yxatdan o‘tkazish, tezkor VPS serverlarni sozlash, Cloudflare himoyasi va korporativ pochta ochishda to‘liq yordam beramiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '1–2 kun',
    benefits: [
      'Saytning 99.9% barqaror ishlashi va DDoS himoya',
      'Tezkor SSD/NVMe server konfiguratsiyasi',
      'info@kompaniya.uz ko‘rinishidagi korporativ pochta',
    ],
    included: [
      'Domen va DNS yozuvlarini sozlash',
      'VPS/Cloud server (Nginx, SSL, Firewall)',
      'Sayt va bazani boshqa serverga ko‘chirish',
      'Avtomatik SSL yangilanishini yoqish',
    ],
    visualKey: 'hosting',
    isActive: true,
  },
  {
    id: 'it-consultation',
    orderIndex: 25,
    title: 'IT konsalting',
    category: 'marketing',
    shortDescription:
      'Startap va bizneslar uchun texnik strategiya, byudjet baholash va IT audit xizmati.',
    fullDescription:
      'Loyihani boshlashdan oldin to‘g‘ri texnologiya tanlash, mavjud tizimdagi muammolarni aniqlash va raqamli transformatsiya yo‘l xaritasini tuzishda ko‘maklashamiz.',
    priceText: 'Kelishilgan holda',
    priceType: 'negotiable',
    estimatedTime: '1–3 kun',
    benefits: [
      'Noto‘g‘ri texnologiya tanlashdan va ortiqcha xarajatdan saqlanish',
      'Aniq texnik topshiriq (TZ) va muddatlar rejasi',
      'Mavjud loyiha xavfsizligi va tezligi tahlili',
    ],
    included: [
      '1-ga-1 ekspert sessiyasi (Zoom/Telegram)',
      'Texnik topshiriq (TZ) va arxitektura tavsiyasi',
      'Byudjet va muddat smetasi',
      'Yozma xulosa va harakatlar rejasi',
    ],
    visualKey: 'consultation',
    isActive: true,
  },
];

export const DEFAULT_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'proj-fintech-analytics',
    orderIndex: 1,
    title: 'Quantum Capital — Moliyaviy Analitika Platformasi',
    category: 'Veb-platforma',
    shortDescription:
      'Investitsiya portfelini real vaqtda kuzatish, avtomatik hisobotlar va xavfsiz foydalanuvchi kabinetiga ega enterprise veb-tizim.',
    clientOrImpact: '+165% tezkor hisobot tayyorlash',
    imageUrl: '/src/assets/images/portfolio_fintech_platform_1796813425094.jpg',
    tags: ['React', 'TypeScript', 'Analitika'],
  },
  {
    id: 'proj-aurora-ecommerce',
    orderIndex: 2,
    title: 'Aurora Luxury — Premium Internet-Do‘kon',
    category: 'Internet-do‘kon',
    shortDescription:
      'Katalog, tezkor qidiruv, Click/Payme onlayn to‘lovlari va mobil moslashuvchan buyurtma savatchasiga ega e-commerce ekotizimi.',
    clientOrImpact: '3.2x onlayn savdo o‘sishi',
    imageUrl: '/src/assets/images/portfolio_ecommerce_store_1796813425579.jpg',
    tags: ['E-Commerce', 'Click/Payme', 'UI/UX'],
  },
  {
    id: 'proj-storebot-telegram',
    orderIndex: 3,
    title: 'StoreBot AI — Savdo va Kuzatuv Telegram Boti',
    category: 'Telegram Bot & AI',
    shortDescription:
      'Buyurtma holatini kuzatish, AI konsultatsiya va bir klikda xarid qilish imkonini beruvchi aqlli Telegram bot tizimi.',
    clientOrImpact: '12 000+ faol foydalanuvchi',
    imageUrl: '/src/assets/images/portfolio_ai_telegram_1796813426467.jpg',
    tags: ['Telegram Bot', 'AI Chatbot', 'Mini App'],
  },
  {
    id: 'proj-enterprise-crm',
    orderIndex: 4,
    title: 'NexusFlow — Korporativ CRM va Avtomatlashtirish',
    category: 'CRM & Avtomatika',
    shortDescription:
      'Savdo voronkasi, menejerlar KPI nazorati va avtomatik webhook integratsiyalarini birlashtirgan boshqaruv tizimi.',
    clientOrImpact: '42% tezroq bitim yopish',
    imageUrl: '/src/assets/images/portfolio_crm_enterprise_1796813426738.jpg',
    tags: ['CRM', 'Avtomatlashtirish', 'Dashboard'],
  },
];

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    orderIndex: 1,
    authorName: 'Jasur Abdullayev',
    authorRole: 'Asoschi va Direktor',
    company: 'Toshkent MedTech',
    rating: 5,
    quote:
      'HUMOYUN SHOP jamoasi klinikamiz uchun zamonaviy veb-sayt va Telegram navbat botini belgilangan muddatdan ham ertaroq topshirdi. Mijozlar oqimi sezilarli darajada oshdi.',
    outcomeMetric: '3 oyda +140% onlayn murojaat',
  },
  {
    id: 'rev-2',
    orderIndex: 2,
    authorName: 'Madina Rustamova',
    authorRole: 'E-commerce Rahbari',
    company: 'Velvet Boutique UZ',
    rating: 5,
    quote:
      'Internet-do‘konimiz dizayni hamda Click va Payme to‘lov tizimlari juda silliq ishlayapti. Eng yoqqani — har bir detalga e’tibor va doimiy aloqa.',
    outcomeMetric: '2.8x savdo konversiyasi',
  },
  {
    id: 'rev-3',
    orderIndex: 3,
    authorName: 'Bekzod Mirzayev',
    authorRole: 'Operatsion Menejer',
    company: 'SilkRoad Logistics',
    rating: 5,
    quote:
      'CRM va avtomatlashtirish tizimi joriy qilingach, menejerlarimizning qo‘l mehnati keskin kamaydi. Barcha buyurtmalar endi Telegram va boshqaruv panelida real vaqtda ko‘rinadi.',
    outcomeMetric: 'Haftasiga 18 soat tejalgan vaqt',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Tahlil va Texnik Topshiriq',
    description:
      'Biznes maqsadingizni o‘rganamiz, raqobatchilarni tahlil qilamiz va aniq muddat hamda byudjet rejasini tuzamiz.',
  },
  {
    number: '02',
    title: 'UI/UX Dizayn va Prototip',
    description:
      'Figma’da zamonaviy interfeys va foydalanuvchi oqimini chizamiz, har bir sahifani siz bilan kelishamiz.',
  },
  {
    number: '03',
    title: 'Dasturlash va Integratsiya',
    description:
      'Toza kod, tezkor ma’lumotlar bazasi, to‘lov tizimlari, Telegram botlar va xavfsizlik mexanizmlarini quramiz.',
  },
  {
    number: '04',
    title: 'Testlash va Ishga Tushirish',
    description:
      'Yuklama va xavfsizlik testlaridan so‘ng loyihani serverga joylaymiz hamda 30 kunlik texnik ko‘mak beramiz.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Loyiha narxi va muddati qanday aniqlanadi?',
    answer:
      'Har bir xizmat katalogda boshlang‘ich narx yoki “Kelishilgan holda” belgisi bilan ko‘rsatilgan. Aniq narx va muddat texnik talablaringizni o‘rganganimizdan so‘ng 2 soat ichida taqdim etiladi.',
  },
  {
    question: 'To‘lov jarayoni qanday amalga oshiriladi?',
    answer:
      'Ish boshlanishida 50% oldindan to‘lov va loyiha to‘liq tayyor bo‘lib, siz tasdiqlaganingizdan so‘ng qolgan 50% qismi to‘lanadi. Naqd, karta (Click/Payme) va korporativ hisob-raqam orqali to‘lov qabul qilamiz.',
  },
  {
    question: 'Loyiha topshirilgandan keyin texnik yordam berasizlarmi?',
    answer:
      'Ha, barcha ishlab chiqilgan veb-sayt, bot va tizimlar uchun 30 kunlik bepul kafolatli texnik qo‘llab-quvvatlash taqdim etiladi. Shuningdek, uzoq muddatli oylik xizmat ko‘rsatish shartnomasi ham mavjud.',
  },
  {
    question: 'Barcha manba kodlar va dizayn fayllari menga beriladimi?',
    answer:
      'Albatta. Loyiha yakunlangach barcha kodlar, server kirish huquqlari, domen va Figma/vektor dizayn fayllari to‘liq mijoz tasarrufiga o‘tkaziladi.',
  },
  {
    question: 'O‘zbekistondan tashqari xalqaro mijozlar bilan ham ishlaysizlarmi?',
    answer:
      'Ha, biz O‘zbekiston, MDH, Yevropa va AQSh bozorlari uchun ko‘p tilli (O‘zbek, Rus, Ingliz) IT loyihalarni masofadan turib professional darajada amalga oshiramiz.',
  },
];
