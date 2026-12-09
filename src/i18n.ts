import type {
  Language,
  PortfolioItem,
  ReviewItem,
  ServiceCategory,
  ServiceItem,
} from './types';

export interface UiTranslations {
  langLabel: string;
  theme: {
    light: string;
    dark: string;
    toggleAria: string;
  };
  loader: {
    subtitle: string;
  };
  auth: {
    eyebrow: string;
    title: string;
    subtitle: string;
    googleBtn: string;
    loggingIn: string;
    contactBtn: string;
    telegramBtn: string;
    securityNote: string;
    errClosed: string;
    errCancelled: string;
    errGeneric: string;
  };
  nav: {
    services: string;
    portfolio: string;
    about: string;
    contact: string;
    orderCta: string;
    signOut: string;
    signOutFull: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    orderCta: string;
    exploreCta: string;
    visualCaption: string;
    visualBadge: string;
    visualAlt: string;
    metrics: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
  };
  categories: Record<ServiceCategory | 'all', string>;
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    emptyTitle: string;
    resetBtn: string;
    priceLabel: string;
    negotiablePrice: string;
    detailBtn: string;
    orderBtn: string;
  };
  detailModal: {
    closeAria: string;
    benefitsTitle: string;
    includedTitle: string;
    priceTimeLabel: string;
    orderBtn: string;
  };
  orderModal: {
    title: string;
    subtitle: string;
    closeAria: string;
  };
  orderForm: {
    successTitle: string;
    orderIdLabel: string;
    tgNoteTitle: string;
    tgNoteBodyPrefix: string;
    tgNoteBodyMiddle: string;
    tgNoteBodySuffix: string;
    tgErrTitle: string;
    tgErrHint: string;
    orderAnother: string;
    closeBtn: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    telegramLabel: string;
    budgetLabel: string;
    serviceLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    extraLabel: string;
    extraPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    submitError: string;
    negotiableOption: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    imgAlt: string;
    stats: Array<{ value: string; label: string }>;
  };
  whyUs: {
    eyebrow: string;
    title: string;
    items: Array<{ num: string; title: string; desc: string }>;
  };
  portfolioSection: {
    eyebrow: string;
    title: string;
    cta: string;
    viewLabel: string;
    modalCloseAria: string;
    modalOrderCta: string;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: Array<{ number: string; title: string; description: string }>;
  };
  reviewsSection: {
    eyebrow: string;
    title: string;
    starsSuffix: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ question: string; answer: string }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    telegramLabel: string;
    phoneLabel: string;
    telegramCta: string;
    callCta: string;
    formTitle: string;
    formSubtitle: string;
  };
  footer: {
    motto: string;
    telegramPrefix: string;
    phonePrefix: string;
    rights: string;
    region: string;
    floatingCall: string;
    floatingTelegram: string;
  };
}

export const TRANSLATIONS: Record<Language, UiTranslations> = {
  uz: {
    langLabel: 'UZ',
    theme: {
      light: 'Oq',
      dark: 'Qora',
      toggleAria: 'Oq yoki qora mavzuni almashtirish',
    },
    loader: {
      subtitle: 'Raqamli ekotizim yuklanmoqda...',
    },
    auth: {
      eyebrow: 'HUMOYUN SHOP · Xalqaro Shop',
      title: 'Platformaga xush kelibsiz',
      subtitle:
        '25+ IT xizmatlar katalogi va tezkor buyurtma tizimidan foydalanish uchun Google hisobingiz orqali tizimga kiring.',
      googleBtn: 'Google bilan kirish',
      loggingIn: 'Kirilmoqda...',
      contactBtn: 'Bog‘lanish',
      telegramBtn: 'Telegram',
      securityNote: 'Xavfsiz Google avtorizatsiya · HUMOYUN SHOP',
      errClosed: 'Kirish oynasi yopildi. Davom etish uchun Google hisobingizni tanlang.',
      errCancelled: 'Avvalgi kirish oynasi bekor qilindi. Qaytadan urinib ko‘ring.',
      errGeneric: 'Google orqali kirishda xatolik yuz berdi. Qaytadan urinib ko‘ring.',
    },
    nav: {
      services: 'Xizmatlar',
      portfolio: 'Portfolio',
      about: 'Biz haqimizda',
      contact: 'Aloqa',
      orderCta: 'Buyurtma berish',
      signOut: 'Chiqish',
      signOutFull: 'Tizimdan chiqish',
      menuOpen: 'Menyuni ochish',
      menuClose: 'Menyuni yopish',
    },
    hero: {
      eyebrow: 'HUMOYUN SHOP · Xalqaro Shop',
      headline: 'RAQAMLI KELAJAGINGIZNI BIZ BILAN YARATING!',
      subtitle:
        'IT olamidagi barcha xizmatlar bir joyda. G‘oyangizni zamonaviy texnologiyalar yordamida haqiqiy loyihaga aylantiramiz.',
      orderCta: 'Buyurtma berish',
      exploreCta: 'Xizmatlarni ko‘rish',
      visualCaption: 'Full-Stack Web · Telegram Botlar · AI · Dizayn',
      visualBadge: '25+ IT Yo‘nalishlar',
      visualAlt: 'HUMOYUN SHOP zamonaviy 3D raqamli texnologiyalar studiyasi',
      metrics: [
        { value: '180+', label: 'Muvaffaqiyatli loyihalar' },
        { value: '25', label: 'Professional IT xizmatlar' },
        { value: '99%', label: 'Mijozlar mamnuniyati' },
        { value: '24/7', label: 'Texnik qo‘llab-quvvatlash' },
      ],
    },
    categories: {
      all: 'Barcha xizmatlar',
      dasturlash: 'Dasturlash',
      dizayn: 'Dizayn va 3D',
      avtomatlashtirish: 'Botlar va Tizimlar',
      marketing: 'Marketing va SEO',
      media: 'Video va Media',
    },
    servicesSection: {
      eyebrow: 'Bizning xizmatlarimiz',
      title: 'Har bir biznes bosqichi uchun mukammal IT yechimlar',
      subtitle:
        'G‘oyadan tayyor mahsulotgacha — veb-saytlar, Telegram botlar, mobil ilovalar, dizayn va avtomatlashtirish bo‘yicha 25 ta ixtisoslashtirilgan xizmat.',
      searchLabel: 'Xizmatlarni qidirish',
      searchPlaceholder: 'Xizmat nomini qidiring...',
      emptyTitle: 'Qidiruvingiz bo‘yicha xizmat topilmadi.',
      resetBtn: 'Barcha xizmatlarni ko‘rsatish',
      priceLabel: 'Narx',
      negotiablePrice: 'Kelishilgan holda',
      detailBtn: 'Batafsil',
      orderBtn: 'Buyurtma',
    },
    detailModal: {
      closeAria: 'Xizmat oynasini yopish',
      benefitsTitle: 'Biznesingiz uchun afzalliklar',
      includedTitle: 'Xizmat tarkibiga nimalar kiradi',
      priceTimeLabel: 'Narx va taxminiy muddat',
      orderBtn: 'Buyurtma berish',
    },
    orderModal: {
      title: 'Loyiha buyurtma qilish',
      subtitle: 'Ma’lumotlaringizni qoldiring — mutaxassisimiz tez orada bog‘lanadi.',
      closeAria: 'Buyurtma oynasini yopish',
    },
    orderForm: {
      successTitle: 'Buyurtmangiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog‘lanamiz.',
      orderIdLabel: 'Buyurtma raqami:',
      tgNoteTitle: 'Sayt egasi uchun eslatma: Telegram bot ulanmagan',
      tgNoteBodyPrefix:
        'Buyurtma ma’lumotlar bazasiga saqlandi, lekin Telegram bot bildirishnomalarini yoqish uchun server muhitida',
      tgNoteBodyMiddle: 'va',
      tgNoteBodySuffix: 'o‘zgaruvchilarini kiriting.',
      tgErrTitle: 'Telegram botga xabar yuborishda xatolik yuz berdi',
      tgErrHint:
        'Buyurtma bazaga saqlandi. Telegramda botingizga /start bosilganini, BOT_TOKEN/CHAT_ID to‘g‘riligini va o‘zgaruvchi qo‘shilgach loyiha qayta deploy qilinganini tekshiring.',
      orderAnother: 'Yana buyurtma berish',
      closeBtn: 'Yopish',
      nameLabel: 'Ismingiz *',
      namePlaceholder: 'Masalan: Azizbek Rahimov',
      phoneLabel: 'Telefon raqamingiz *',
      telegramLabel: 'Telegram username',
      budgetLabel: 'Taxminiy byudjet *',
      serviceLabel: 'Xizmat turini tanlang *',
      descriptionLabel: 'Loyiha tavsifi *',
      descriptionPlaceholder:
        'Loyihangiz maqsadi, asosiy funksiyalari va muddati haqida qisqacha yozing...',
      extraLabel: 'Qo‘shimcha ma’lumot (ixtiyoriy)',
      extraPlaceholder: 'Namuna sayt havolasi yoki maxsus talablar',
      submitBtn: 'Buyurtmani yuborish',
      submittingBtn: 'Yuborilmoqda...',
      submitError:
        'Buyurtmani saqlashda xatolik yuz berdi. Iltimos, qayta urinib ko‘ring yoki Telegram orqali bog‘laning.',
      negotiableOption: 'Kelishilgan holda',
    },
    about: {
      eyebrow: 'Biz haqimizda',
      title: 'G‘oyalarni barqaror raqamli biznesga aylantiruvchi xalqaro IT studiya',
      p1: 'HUMOYUN SHOP — veb-dasturlash, mobil ilovalar, sun’iy intellekt, Telegram ekotizimlari, brending va biznes avtomatlashtirish yo‘nalishlarida faoliyat yurituvchi to‘liq siklli texnologik kompaniya.',
      p2: 'Biz shunchaki sayt yoki dizayn yaratmaymiz — har bir mijoz uchun o‘lchanadigan savdo o‘sishi, avtomatlashgan jarayonlar va kuchli bozor ustunligini quramiz.',
      imgAlt: 'HUMOYUN SHOP muhandislik jamoasi va zamonaviy IT studiyasi',
      stats: [
        { value: '5+ yil', label: 'Bozor tajribasi' },
        { value: '18+', label: 'Senior mutaxassislar' },
        { value: '98%', label: 'O‘z vaqtida topshirish' },
      ],
    },
    whyUs: {
      eyebrow: 'Nega aynan biz?',
      title: 'Har bir loyihaga muhandislik aniqligi va biznes mas’uliyati bilan yondashamiz',
      items: [
        {
          num: '01',
          title: 'Bitta jamoa — barcha IT yechimlar',
          desc: 'Dizayner, dasturchi, SMM va avtomatlashtirish mutaxassislarini alohida izlash shart emas. Barcha jarayon yagona standartda boshqariladi.',
        },
        {
          num: '02',
          title: 'Aniq muddat va shaffof narx',
          desc: 'Ish boshlashdan oldin aniq texnik topshiriq, bosqichma-bosqich muddat va o‘zaro kelishilgan shaffof shartlar belgilanadi.',
        },
        {
          num: '03',
          title: 'Xalqaro sifat va zamonaviy stek',
          desc: 'React, TypeScript, Python, AI, Telegram Mini App va bulutli arxitekturadan foydalanib, uzoq yillar barqaror ishlaydigan tizimlar quramiz.',
        },
        {
          num: '04',
          title: 'Topshirilgandan keyin ham hamrohlik',
          desc: 'Har bir loyiha 30 kunlik bepul texnik kafolat, o‘qitish qo‘llanmasi va tezkor Telegram ko‘magi bilan topshiriladi.',
        },
      ],
    },
    portfolioSection: {
      eyebrow: 'Ishlarimiz portfolio',
      title: 'Amalga oshirilgan texnologik loyihalarimiz',
      cta: 'Shunga o‘xshash loyiha buyurtma qilish',
      viewLabel: 'Ko‘rish',
      modalCloseAria: 'Loyiha oynasini yopish',
      modalOrderCta: 'Shunga o‘xshash loyiha buyurtma berish',
    },
    process: {
      eyebrow: 'Ish jarayoni',
      title: 'G‘oyadan tayyor ishga tushirishgacha 4 aniq bosqich',
      steps: [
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
      ],
    },
    reviewsSection: {
      eyebrow: 'Mijozlar fikrlari',
      title: 'Hamkorlarimiz erishgan real natijalar',
      starsSuffix: 'yulduz',
    },
    faq: {
      eyebrow: 'Ko‘p so‘raladigan savollar',
      title: 'Mijozlarimiz eng ko‘p beradigan savollar',
      items: [
        {
          question: 'Loyiha narxi va muddati qanday aniqlanadi?',
          answer:
            'Barcha xizmatlarimiz narxi loyiha hajmi va funksiyalariga qarab kelishilgan holda belgilanadi. Aniq narx va muddat texnik talablaringizni o‘rganganimizdan so‘ng 2 soat ichida taqdim etiladi.',
        },
        {
          question: 'To‘lov jarayoni qanday amalga oshiriladi?',
          answer:
            'Ish boshlanishida 50% oldindan to‘lov va loyiha to‘liq tayyor bo‘lib, siz tasdiqlaganingizdan so‘ng qolgan 50% qismi to‘lanadi. Click, Payme, naqd va korporativ o‘tkazmalar qabul qilinadi.',
        },
        {
          question: 'Loyiha topshirilgandan keyin texnik yordam berasizlarmi?',
          answer:
            'Ha, barcha ishlab chiqilgan veb-sayt, bot va tizimlar uchun 30 kunlik bepul kafolatli texnik qo‘llab-quvvatlash taqdim etiladi.',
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
      ],
    },
    contact: {
      eyebrow: 'Aloqa',
      title: 'Loyihangizni bugun boshlaylik',
      subtitle:
        'Savollaringiz bormi yoki aniq taklif kerakmi? Biz bilan to‘g‘ridan-to‘g‘ri Telegram orqali bog‘laning, qo‘ng‘iroq qiling yoki yonidagi buyurtma shaklini to‘ldiring.',
      telegramLabel: 'Telegram',
      phoneLabel: 'Telefon',
      telegramCta: 'Telegram orqali bog‘lanish',
      callCta: 'Qo‘ng‘iroq qilish',
      formTitle: 'Tezkor buyurtma qoldirish',
      formSubtitle: 'Buyurtma yuborilgandan so‘ng menejerimiz siz bilan tez orada bog‘lanadi.',
    },
    footer: {
      motto: '“Texnologiyalar orqali kelajakni yarating.”',
      telegramPrefix: 'Telegram: @humoyun_me1',
      phonePrefix: 'Telefon: +998 50 034 09 18',
      rights: 'HUMOYUN SHOP. Barcha huquqlar himoyalangan.',
      region: 'Xalqaro Shop · O‘zbekiston',
      floatingCall: 'Bog‘lanish',
      floatingTelegram: 'Telegram',
    },
  },
  ru: {
    langLabel: 'RU',
    theme: {
      light: 'Светлая',
      dark: 'Тёмная',
      toggleAria: 'Переключить светлую или тёмную тему',
    },
    loader: {
      subtitle: 'Загрузка цифровой экосистемы...',
    },
    auth: {
      eyebrow: 'HUMOYUN SHOP · Международный Shop',
      title: 'Добро пожаловать на платформу',
      subtitle:
        'Войдите через аккаунт Google, чтобы открыть каталог из 25+ IT-услуг и оформить заказ.',
      googleBtn: 'Войти через Google',
      loggingIn: 'Вход...',
      contactBtn: 'Связаться',
      telegramBtn: 'Telegram',
      securityNote: 'Безопасная авторизация Google · HUMOYUN SHOP',
      errClosed: 'Окно входа закрыто. Выберите аккаунт Google для продолжения.',
      errCancelled: 'Предыдущий запрос входа отменён. Попробуйте ещё раз.',
      errGeneric: 'Ошибка входа через Google. Пожалуйста, повторите попытку.',
    },
    nav: {
      services: 'Услуги',
      portfolio: 'Портфолио',
      about: 'О нас',
      contact: 'Контакты',
      orderCta: 'Заказать',
      signOut: 'Выйти',
      signOutFull: 'Выйти из аккаунта',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    hero: {
      eyebrow: 'HUMOYUN SHOP · Международный Shop',
      headline: 'СОЗДАЙТЕ СВОЁ ЦИФРОВОЕ БУДУЩЕЕ С НАМИ!',
      subtitle:
        'Все услуги IT-мира в одном месте. Превращаем вашу идею в реальный цифровой проект с помощью современных технологий.',
      orderCta: 'Оформить заказ',
      exploreCta: 'Смотреть услуги',
      visualCaption: 'Full-Stack Web · Telegram-боты · AI · Дизайн',
      visualBadge: '25+ IT-направлений',
      visualAlt: 'Современная 3D цифровая студия HUMOYUN SHOP',
      metrics: [
        { value: '180+', label: 'Успешных проектов' },
        { value: '25', label: 'Профессиональных IT-услуг' },
        { value: '99%', label: 'Довольных клиентов' },
        { value: '24/7', label: 'Техническая поддержка' },
      ],
    },
    categories: {
      all: 'Все услуги',
      dasturlash: 'Разработка',
      dizayn: 'Дизайн и 3D',
      avtomatlashtirish: 'Боты и Системы',
      marketing: 'Маркетинг и SEO',
      media: 'Видео и Медиа',
    },
    servicesSection: {
      eyebrow: 'Наши услуги',
      title: 'Комплексные IT-решения для каждого этапа вашего бизнеса',
      subtitle:
        'От идеи до готового продукта — 25 специализированных услуг по разработке сайтов, Telegram-ботов, мобильных приложений, дизайна и автоматизации.',
      searchLabel: 'Поиск услуг',
      searchPlaceholder: 'Найти услугу...',
      emptyTitle: 'По вашему запросу ничего не найдено.',
      resetBtn: 'Показать все услуги',
      priceLabel: 'Цена',
      negotiablePrice: 'По договорённости',
      detailBtn: 'Подробнее',
      orderBtn: 'Заказать',
    },
    detailModal: {
      closeAria: 'Закрыть окно услуги',
      benefitsTitle: 'Преимущества для вашего бизнеса',
      includedTitle: 'Что входит в услугу',
      priceTimeLabel: 'Стоимость и ориентировочные сроки',
      orderBtn: 'Оформить заказ',
    },
    orderModal: {
      title: 'Заказать проект',
      subtitle: 'Оставьте ваши данные — наш специалист свяжется с вами в ближайшее время.',
      closeAria: 'Закрыть окно заказа',
    },
    orderForm: {
      successTitle: 'Ваш заказ успешно отправлен! Мы свяжемся с вами в ближайшее время.',
      orderIdLabel: 'Номер заказа:',
      tgNoteTitle: 'Примечание для владельца: Telegram-бот не подключён',
      tgNoteBodyPrefix:
        'Заказ сохранён в базе данных, но для уведомлений в Telegram задайте переменные окружения',
      tgNoteBodyMiddle: 'и',
      tgNoteBodySuffix: 'на сервере.',
      tgErrTitle: 'Ошибка при отправке уведомления в Telegram',
      tgErrHint:
        'Заказ сохранён в базе. Проверьте, что вы нажали /start в боте, указали верные BOT_TOKEN/CHAT_ID и сделали повторный деплой после добавления переменных.',
      orderAnother: 'Отправить ещё заказ',
      closeBtn: 'Закрыть',
      nameLabel: 'Ваше имя *',
      namePlaceholder: 'Например: Азизбек Рахимов',
      phoneLabel: 'Номер телефона *',
      telegramLabel: 'Имя пользователя Telegram',
      budgetLabel: 'Ориентировочный бюджет *',
      serviceLabel: 'Выберите услугу *',
      descriptionLabel: 'Описание проекта *',
      descriptionPlaceholder:
        'Кратко опишите цель проекта, основные функции и желаемые сроки...',
      extraLabel: 'Дополнительная информация (необязательно)',
      extraPlaceholder: 'Ссылка на пример или особые требования',
      submitBtn: 'Отправить заказ',
      submittingBtn: 'Отправка...',
      submitError:
        'Не удалось сохранить заказ. Попробуйте снова или свяжитесь с нами в Telegram.',
      negotiableOption: 'По договорённости',
    },
    about: {
      eyebrow: 'О нас',
      title: 'Международная IT-студия, превращающая идеи в устойчивый цифровой бизнес',
      p1: 'HUMOYUN SHOP — технологическая компания полного цикла, работающая в направлениях веб-разработки, мобильных приложений, ИИ, Telegram-экосистем, брендинга и автоматизации бизнеса.',
      p2: 'Мы создаём не просто сайты или дизайн — мы строим измеримый рост продаж, автоматизированные процессы и сильное преимущество на рынке.',
      imgAlt: 'Команда инженеров и современная IT-студия HUMOYUN SHOP',
      stats: [
        { value: '5+ лет', label: 'Опыта на рынке' },
        { value: '18+', label: 'Senior-специалистов' },
        { value: '98%', label: 'Сдача в срок' },
      ],
    },
    whyUs: {
      eyebrow: 'Почему именно мы?',
      title: 'Инженерная точность и ответственность за бизнес-результат в каждом проекте',
      items: [
        {
          num: '01',
          title: 'Одна команда — все IT-решения',
          desc: 'Не нужно искать дизайнера, разработчика, SMM и автоматизатора по отдельности. Все процессы управляются по единому стандарту.',
        },
        {
          num: '02',
          title: 'Чёткие сроки и прозрачные условия',
          desc: 'До старта работы согласуются техническое задание, этапы реализации и взаимно согласованная стоимость.',
        },
        {
          num: '03',
          title: 'Международное качество и современный стек',
          desc: 'Используем React, TypeScript, Python, AI, Telegram Mini App и облачную архитектуру для стабильной работы систем долгие годы.',
        },
        {
          num: '04',
          title: 'Поддержка после запуска',
          desc: 'Каждый проект передаётся с 30-дневной бесплатной технической гарантией, инструкцией и оперативной поддержкой в Telegram.',
        },
      ],
    },
    portfolioSection: {
      eyebrow: 'Портфолио работ',
      title: 'Реализованные технологические проекты',
      cta: 'Заказать похожий проект',
      viewLabel: 'Открыть',
      modalCloseAria: 'Закрыть окно проекта',
      modalOrderCta: 'Заказать похожий проект',
    },
    process: {
      eyebrow: 'Этапы работы',
      title: '4 чётких шага от идеи до запуска проекта',
      steps: [
        {
          number: '01',
          title: 'Анализ и Техническое Задание',
          description:
            'Изучаем цели бизнеса, анализируем конкурентов и формируем план по срокам и бюджету.',
        },
        {
          number: '02',
          title: 'UI/UX Дизайн и Прототип',
          description:
            'Проектируем современный интерфейс и пользовательские сценарии в Figma, согласуя каждый экран.',
        },
        {
          number: '03',
          title: 'Разработка и Интеграции',
          description:
            'Пишем чистый код, настраиваем базы данных, платёжные системы, Telegram-ботов и защиту.',
        },
        {
          number: '04',
          title: 'Тестирование и Запуск',
          description:
            'Проводим нагрузочное тестирование, деплоим на сервер и обеспечиваем 30 дней техподдержки.',
        },
      ],
    },
    reviewsSection: {
      eyebrow: 'Отзывы клиентов',
      title: 'Реальные результаты наших партнёров',
      starsSuffix: 'звёзд',
    },
    faq: {
      eyebrow: 'Частые вопросы',
      title: 'Ответы на популярные вопросы клиентов',
      items: [
        {
          question: 'Как определяются стоимость и сроки проекта?',
          answer:
            'Стоимость всех наших услуг определяется по договорённости в зависимости от объёма и функционала проекта. Точную оценку и сроки предоставляем в течение 2 часов после изучения ваших требований.',
        },
        {
          question: 'Как происходит оплата?',
          answer:
            '50% предоплата перед началом работ и оставшиеся 50% после полной готовности и вашего подтверждения. Принимаем Click, Payme, наличные и корпоративные переводы.',
        },
        {
          question: 'Предоставляете ли вы поддержку после запуска?',
          answer:
            'Да, на все разработанные сайты, боты и системы действует 30 дней бесплатной гарантийной технической поддержки.',
        },
        {
          question: 'Передаются ли все исходные коды и файлы дизайна?',
          answer:
            'Конечно. После завершения проекта весь исходный код, доступы к серверу, домен и макеты Figma/векторные файлы полностью передаются заказчику.',
        },
        {
          question: 'Работаете ли вы с международными клиентами?',
          answer:
            'Да, мы профессионально реализуем многоязычные IT-проекты (Узбекский, Русский, Английский) для клиентов из Узбекистана, СНГ, Европы и США.',
        },
      ],
    },
    contact: {
      eyebrow: 'Контакты',
      title: 'Начнём ваш проект уже сегодня',
      subtitle:
        'Есть вопросы или нужно коммерческое предложение? Напишите нам в Telegram, позвоните или заполните форму заказа рядом.',
      telegramLabel: 'Telegram',
      phoneLabel: 'Телефон',
      telegramCta: 'Написать в Telegram',
      callCta: 'Позвонить',
      formTitle: 'Быстрый заказ',
      formSubtitle: 'После отправки заказа наш менеджер свяжется с вами в ближайшее время.',
    },
    footer: {
      motto: '«Создавайте будущее с помощью технологий.»',
      telegramPrefix: 'Telegram: @humoyun_me1',
      phonePrefix: 'Телефон: +998 50 034 09 18',
      rights: 'HUMOYUN SHOP. Все права защищены.',
      region: 'Международный Shop · Узбекистан',
      floatingCall: 'Связаться',
      floatingTelegram: 'Telegram',
    },
  },
  en: {
    langLabel: 'EN',
    theme: {
      light: 'Light',
      dark: 'Dark',
      toggleAria: 'Switch between light and dark theme',
    },
    loader: {
      subtitle: 'Loading digital ecosystem...',
    },
    auth: {
      eyebrow: 'HUMOYUN SHOP · International Shop',
      title: 'Welcome to the platform',
      subtitle:
        'Sign in with your Google account to explore our 25+ IT services catalog and place orders.',
      googleBtn: 'Sign in with Google',
      loggingIn: 'Signing in...',
      contactBtn: 'Contact',
      telegramBtn: 'Telegram',
      securityNote: 'Secure Google Authentication · HUMOYUN SHOP',
      errClosed: 'Sign-in popup was closed. Please select your Google account to continue.',
      errCancelled: 'Previous sign-in request was cancelled. Please try again.',
      errGeneric: 'Failed to sign in with Google. Please try again.',
    },
    nav: {
      services: 'Services',
      portfolio: 'Portfolio',
      about: 'About Us',
      contact: 'Contact',
      orderCta: 'Place Order',
      signOut: 'Sign Out',
      signOutFull: 'Sign out',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      eyebrow: 'HUMOYUN SHOP · International Shop',
      headline: 'CREATE YOUR DIGITAL FUTURE WITH US!',
      subtitle:
        'Every IT service in one place. We turn your vision into a real, high-performing digital product with modern engineering.',
      orderCta: 'Place Order',
      exploreCta: 'Explore Services',
      visualCaption: 'Full-Stack Web · Telegram Bots · AI · Design',
      visualBadge: '25+ IT Disciplines',
      visualAlt: 'HUMOYUN SHOP modern 3D digital engineering studio',
      metrics: [
        { value: '180+', label: 'Delivered projects' },
        { value: '25', label: 'Specialized IT services' },
        { value: '99%', label: 'Client satisfaction' },
        { value: '24/7', label: 'Technical support' },
      ],
    },
    categories: {
      all: 'All Services',
      dasturlash: 'Engineering',
      dizayn: 'Design & 3D',
      avtomatlashtirish: 'Bots & Systems',
      marketing: 'Marketing & SEO',
      media: 'Video & Media',
    },
    servicesSection: {
      eyebrow: 'Our Services',
      title: 'Complete IT solutions for every stage of your business',
      subtitle:
        'From concept to launch — 25 specialized services across web engineering, Telegram bots, mobile apps, UI/UX design, and business automation.',
      searchLabel: 'Search services',
      searchPlaceholder: 'Search service name...',
      emptyTitle: 'No services matched your search.',
      resetBtn: 'Show all services',
      priceLabel: 'Pricing',
      negotiablePrice: 'Negotiable',
      detailBtn: 'Details',
      orderBtn: 'Order',
    },
    detailModal: {
      closeAria: 'Close service modal',
      benefitsTitle: 'Business benefits',
      includedTitle: 'What is included',
      priceTimeLabel: 'Pricing & estimated timeline',
      orderBtn: 'Place Order',
    },
    orderModal: {
      title: 'Order a Project',
      subtitle: 'Leave your details — our specialist will get back to you shortly.',
      closeAria: 'Close order modal',
    },
    orderForm: {
      successTitle: 'Your order has been sent successfully! We will contact you shortly.',
      orderIdLabel: 'Order ID:',
      tgNoteTitle: 'Owner notice: Telegram bot is not configured',
      tgNoteBodyPrefix:
        'The order was saved to the database, but to enable Telegram notifications, configure',
      tgNoteBodyMiddle: 'and',
      tgNoteBodySuffix: 'in your server environment.',
      tgErrTitle: 'Could not deliver notification to Telegram',
      tgErrHint:
        'Your order was saved. Make sure you pressed /start in your Telegram bot, verified BOT_TOKEN and CHAT_ID, and redeployed after setting environment variables.',
      orderAnother: 'Submit another order',
      closeBtn: 'Close',
      nameLabel: 'Your name *',
      namePlaceholder: 'e.g. Azizbek Rahimov',
      phoneLabel: 'Phone number *',
      telegramLabel: 'Telegram username',
      budgetLabel: 'Estimated budget *',
      serviceLabel: 'Select service *',
      descriptionLabel: 'Project description *',
      descriptionPlaceholder:
        'Briefly describe your project goals, core features, and target deadline...',
      extraLabel: 'Additional information (optional)',
      extraPlaceholder: 'Reference website link or custom requirements',
      submitBtn: 'Submit Order',
      submittingBtn: 'Submitting...',
      submitError:
        'Failed to submit your order. Please try again or reach out directly via Telegram.',
      negotiableOption: 'Negotiable',
    },
    about: {
      eyebrow: 'About Us',
      title: 'An international IT studio turning bold ideas into scalable digital businesses',
      p1: 'HUMOYUN SHOP is a full-cycle technology partner specializing in web engineering, mobile apps, artificial intelligence, Telegram ecosystems, branding, and business automation.',
      p2: 'We do not just build websites or graphics — we engineer measurable sales growth, streamlined operations, and lasting competitive edge.',
      imgAlt: 'HUMOYUN SHOP engineering team and modern IT studio',
      stats: [
        { value: '5+ yrs', label: 'Industry experience' },
        { value: '18+', label: 'Senior specialists' },
        { value: '98%', label: 'On-time delivery' },
      ],
    },
    whyUs: {
      eyebrow: 'Why Choose Us?',
      title: 'Engineering precision and business accountability in every single delivery',
      items: [
        {
          num: '01',
          title: 'One team — all IT solutions',
          desc: 'No need to coordinate separate freelancers for design, backend, SMM, and automation. Everything runs under one unified standard.',
        },
        {
          num: '02',
          title: 'Clear timeline and transparent terms',
          desc: 'Before kickoff, we align on a crisp technical scope, milestone schedule, and mutually agreed pricing.',
        },
        {
          num: '03',
          title: 'International quality & modern stack',
          desc: 'Built with React, TypeScript, Python, AI, Telegram Mini Apps, and cloud architecture engineered for long-term reliability.',
        },
        {
          num: '04',
          title: 'Dedicated post-launch support',
          desc: 'Every delivery includes a 30-day technical warranty, onboarding guide, and responsive Telegram support.',
        },
      ],
    },
    portfolioSection: {
      eyebrow: 'Our Portfolio',
      title: 'Selected technology projects we have delivered',
      cta: 'Order a similar project',
      viewLabel: 'Preview',
      modalCloseAria: 'Close project preview',
      modalOrderCta: 'Order a similar project',
    },
    process: {
      eyebrow: 'Our Process',
      title: '4 structured stages from idea to production launch',
      steps: [
        {
          number: '01',
          title: 'Discovery & Technical Scope',
          description:
            'We study your business goals, analyze competitors, and define a clear milestone and budget roadmap.',
        },
        {
          number: '02',
          title: 'UI/UX Design & Prototype',
          description:
            'We craft clean interfaces and user flows in Figma, reviewing every screen with your team.',
        },
        {
          number: '03',
          title: 'Engineering & Integrations',
          description:
            'We build clean code, scalable databases, payment gateways, Telegram bots, and security layers.',
        },
        {
          number: '04',
          title: 'QA Testing & Launch',
          description:
            'After performance and security checks, we deploy to production and provide 30-day technical care.',
        },
      ],
    },
    reviewsSection: {
      eyebrow: 'Client Testimonials',
      title: 'Real outcomes achieved by our partners',
      starsSuffix: 'stars',
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Common questions from our clients',
      items: [
        {
          question: 'How are project pricing and timelines determined?',
          answer:
            'All our services are priced on a negotiable basis tailored to your exact scope and features. A detailed quote and timeline are delivered within 2 hours after reviewing your requirements.',
        },
        {
          question: 'How does the payment process work?',
          answer:
            'We start with a 50% upfront milestone and collect the remaining 50% upon full completion and your approval. Cards (Click/Payme), cash, and corporate transfers are accepted.',
        },
        {
          question: 'Do you provide technical support after handover?',
          answer:
            'Yes, every website, bot, and software system comes with a 30-day complimentary technical warranty.',
        },
        {
          question: 'Will I receive all source code and design files?',
          answer:
            'Absolutely. Upon completion, all source repositories, server credentials, domains, and Figma/vector assets are handed over in full.',
        },
        {
          question: 'Do you work with international clients outside Uzbekistan?',
          answer:
            'Yes, we deliver multilingual IT projects (Uzbek, Russian, English) remotely for companies across Uzbekistan, CIS, Europe, and the US.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s start your project today',
      subtitle:
        'Have questions or need a custom proposal? Reach us directly on Telegram, give us a call, or complete the order form beside this card.',
      telegramLabel: 'Telegram',
      phoneLabel: 'Phone',
      telegramCta: 'Message on Telegram',
      callCta: 'Call Now',
      formTitle: 'Quick Project Order',
      formSubtitle: 'Our manager will reach out shortly after you submit your order.',
    },
    footer: {
      motto: '“Build the future through technology.”',
      telegramPrefix: 'Telegram: @humoyun_me1',
      phonePrefix: 'Phone: +998 50 034 09 18',
      rights: 'HUMOYUN SHOP. All rights reserved.',
      region: 'International Shop · Uzbekistan',
      floatingCall: 'Contact',
      floatingTelegram: 'Telegram',
    },
  },
};

type LocalizedServicePatch = {
  title: string;
  shortDescription: string;
  fullDescription: string;
  estimatedTime: string;
  benefits: string[];
  included: string[];
};

const SERVICE_TRANSLATIONS: Record<'ru' | 'en', Record<string, LocalizedServicePatch>> = {
  ru: {
    'website-development': {
      title: 'Создание веб-сайтов',
      shortDescription: 'Быстрые и современные корпоративные и бизнес-сайты под ключ.',
      fullDescription:
        'Разрабатываем профессиональные веб-сайты, адаптированные под все устройства, с высокой скоростью загрузки и базовой SEO-оптимизацией.',
      estimatedTime: '7–14 дней',
      benefits: [
        'Высокие показатели Google PageSpeed и мгновенная загрузка',
        'Идеальная адаптация под смартфоны, планшеты и ПК',
        'Удобное управление контентом и надёжная архитектура',
      ],
      included: [
        'Индивидуальный UI/UX дизайн и архитектура',
        'Frontend и Backend разработка',
        'SSL-сертификат и базовая SEO-настройка',
        '30 дней бесплатной технической поддержки',
      ],
    },
    'online-stores': {
      title: 'Интернет-магазины',
      shortDescription: 'Полноценные e-commerce платформы с интеграцией Click, Payme и Uzum.',
      fullDescription:
        'Создаём современные интернет-магазины с каталогом, фильтрами, корзиной, онлайн-оплатой, доставкой и учётом склада.',
      estimatedTime: '14–21 день',
      benefits: [
        'Автоматическая оплата через Click, Payme и карты',
        'Отслеживание заказов в реальном времени и связь с CRM',
        'Быстрое оформление заказа для высокой конверсии',
      ],
      included: [
        'Каталог товаров, фильтры и умный поиск',
        'Корзина и быстрая страница оформления',
        'Платёжные шлюзы и уведомления в Telegram',
        'Кабинет продавца и управление заказами',
      ],
    },
    'telegram-bot-development': {
      title: 'Разработка Telegram-ботов',
      shortDescription: 'Умные боты для продаж, приёма заказов, оплаты и работы с клиентами.',
      fullDescription:
        'Создаём высоконагруженные боты с Telegram Mini App, каталогом, онлайн-оплатой и автоматическими отчётами.',
      estimatedTime: '4–10 дней',
      benefits: [
        'Автоматические продажи и приём заявок 24/7',
        'Удобный интерфейс магазина внутри Telegram Mini App',
        'Синхронизация с Excel/CRM и Google Sheets',
      ],
      included: [
        'Логика бота и мультиязычное меню',
        'Рассылки и панель управления в боте',
        'Интеграция оплаты Click / Payme',
        'Размещение на сервере и мониторинг 24/7',
      ],
    },
    'ai-chatbot-development': {
      title: 'Разработка AI-чатботов',
      shortDescription: 'ИИ-консультанты, точно отвечающие на вопросы клиентов 24/7.',
      fullDescription:
        'Внедряем AI-ботов, обученных на базе знаний вашей компании, для общения на узбекском, русском и английском языках.',
      estimatedTime: '7–14 дней',
      benefits: [
        'Снижение нагрузки на операторов до 70%',
        'Мгновенные и вежливые ответы за секунду',
        'Интеграция с сайтом, Telegram и Instagram Direct',
      ],
      included: [
        'База знаний (RAG) и промпт-инжиниринг',
        'Передача лидов напрямую в CRM',
        'Понимание текстовых и голосовых сообщений',
        'Аналитика и контроль диалогов',
      ],
    },
    'mobile-app-development': {
      title: 'Мобильные приложения',
      shortDescription: 'Нативные и кроссплатформенные приложения для App Store и Google Play.',
      fullDescription:
        'Разрабатываем производительные мобильные приложения для стартапов и бизнеса с push-уведомлениями, картами и онлайн-оплатой.',
      estimatedTime: '21–45 дней',
      benefits: [
        'Единая качественная кодовая база для iOS и Android',
        'Плавные анимации и интуитивный интерфейс',
        'Помощь с публикацией в App Store и Google Play',
      ],
      included: [
        'Мобильный UI/UX прототип и дизайн-система',
        'Backend API и облачная база данных',
        'Push-уведомления и авторизация',
        'Тестирование и релиз в сторах',
      ],
    },
    'ui-ux-design': {
      title: 'UI/UX дизайн',
      shortDescription: 'Современные интерфейсы и прототипы в Figma для сайтов и приложений.',
      fullDescription:
        'Проектируем удобные и эстетичные интерфейсы на основе поведенческой психологии и мировых стандартов.',
      estimatedTime: '5–12 дней',
      benefits: [
        'Рост конверсии и понятный путь пользователя',
        'Готовая Design System и UI-компоненты для разработки',
        'Светлая/тёмная тема и адаптивность под все экраны',
      ],
      included: [
        'Анализ конкурентов и Wireframe',
        'Полный UI-дизайн в Figma',
        'Кликабельный интерактивный прототип',
        'Адаптивные макеты для мобильных и десктопов',
      ],
    },
    'logo-design': {
      title: 'Создание логотипа',
      shortDescription: 'Уникальные и запоминающиеся векторные логотипы для вашего бренда.',
      fullDescription:
        'Разрабатываем оригинальные концепции логотипов, которые чётко смотрятся от визитки до наружного билборда.',
      estimatedTime: '3–6 дней',
      benefits: [
        '100% авторская и оригинальная идея',
        'Безупречная чёткость в печати и на экранах',
        'Узнаваемая современная геометрия',
      ],
      included: [
        '3 креативные концепции логотипа',
        'Палитра цветов и подбор шрифтов',
        'Исходники в AI, SVG, EPS, PDF и PNG',
        'Презентация на 3D-мокапах',
      ],
    },
    'graphic-design': {
      title: 'Графический дизайн',
      shortDescription: 'Рекламные баннеры, каталоги, упаковка и визуалы для соцсетей.',
      fullDescription:
        'Создаём полиграфические и цифровые материалы, которые усиливают образ бренда и привлекают внимание аудитории.',
      estimatedTime: '2–7 дней',
      benefits: [
        'Высокий CTR в рекламных кампаниях',
        'Полная готовность файлов к типографии',
        'Единый визуальный стиль компании',
      ],
      included: [
        'SMM-посты, баннеры и флаеры',
        'Дизайн упаковки и этикеток',
        'Слайды для презентаций (Pitch Deck)',
        'Редактируемые исходные файлы',
      ],
    },
    branding: {
      title: 'Брендинг под ключ',
      shortDescription: 'Полный Brandbook, фирменный стиль и позиционирование компании.',
      fullDescription:
        'Формируем целостную систему бренда: от логотипа и деловой документации до оформления соцсетей и наружной рекламы.',
      estimatedTime: '10–18 дней',
      benefits: [
        'Премиальный и надёжный имидж на рынке',
        'Единая узнаваемость во всех каналах',
        'Чёткие гайдлайны для команды и подрядчиков',
      ],
      included: [
        'Стратегия бренда и консультация по неймингу',
        'Логотип, цвета и типографика',
        'Полный Brandbook в формате PDF',
        'Визитки, бланки и фирменные носители',
      ],
    },
    'smm-services': {
      title: 'SMM-продвижение',
      shortDescription: 'Комплексное ведение Instagram, Telegram и YouTube для роста заявок.',
      fullDescription:
        'Разрабатываем контент-стратегию, сценарии Reels, визуальное оформление и таргетированную рекламу для стабильного потока клиентов.',
      estimatedTime: 'Ежемесячно',
      benefits: [
        'Целевые лиды и продажи из соцсетей',
        'Регулярный и вовлекающий контент-план',
        'Прозрачная ежемесячная отчётность по KPI и ROI',
      ],
      included: [
        'Контент-план и продающий копирайтинг',
        'Графический дизайн и монтаж Reels',
        'Настройка рекламы в Meta Ads',
        'Аналитика аудитории и ежемесячный отчёт',
      ],
    },
    'seo-optimization': {
      title: 'SEO-оптимизация',
      shortDescription: 'Вывод вашего сайта в ТОП поиска Google и Яндекс.',
      fullDescription:
        'Технический аудит, семантика, ускорение загрузки и контентная стратегия для привлечения органического трафика.',
      estimatedTime: '14–30 дней',
      benefits: [
        'Стабильный органический трафик без затрат на клики',
        'Рост скорости Core Web Vitals',
        'Сильные позиции выше конкурентов в поиске',
      ],
      included: [
        'Полный технический SEO-аудит',
        'Семантическое ядро и мета-теги',
        'Микроразметка Schema.org и sitemap',
        'Подключение Google Search Console и Analytics',
      ],
    },
    'video-editing': {
      title: 'Видеомонтаж',
      shortDescription: 'Динамичный и кинематографичный монтаж для Reels, YouTube и рекламы.',
      fullDescription:
        'Цветокоррекция, саунд-дизайн, плавные переходы и современные субтитры, удерживающие внимание зрителя до конца.',
      estimatedTime: '2–5 дней',
      benefits: [
        'Рост досматриваемости и охватов роликов',
        'Кинематографическое качество звука и цвета',
        'Форматы 4K и вертикальный 9:16',
      ],
      included: [
        'Монтаж и выстраивание динамики',
        'Профессиональный Color Grading',
        'Sound Design и подбор музыки',
        'Анимированные субтитры и титры',
      ],
    },
    'motion-graphics': {
      title: 'Motion-графика',
      shortDescription: '2D/3D анимационные ролики для наглядной презентации продукта.',
      fullDescription:
        'Создаём рекламные и продуктовые анимации в After Effects и Cinema 4D для IT-сервисов, приложений и брендов.',
      estimatedTime: '5–10 дней',
      benefits: [
        'Объяснение сложного продукта за 30 секунд',
        'Премиальное впечатление о бренде',
        'Готовые форматы для всех соцсетей и экранов',
      ],
      included: [
        'Разработка сценария и раскадровки',
        'Векторная и 3D-анимация',
        'Дикторская озвучка и звуковые эффекты',
        'Финальный рендер в Full HD / 4K',
      ],
    },
    '3d-modeling': {
      title: '3D-моделирование',
      shortDescription: 'Фотореалистичные 3D-модели и визуализации для продуктов и веба.',
      fullDescription:
        'Создаём 3D-объекты с PBR-материалами, рендеры для рекламы и оптимизированные GLB/GLTF модели для Three.js.',
      estimatedTime: '5–14 дней',
      benefits: [
        'Реалистичная демонстрация продукта до производства',
        'Лёгкие 3D-модели для интерактивных сайтов',
        'Студийное освещение и высокая детализация',
      ],
      included: [
        'Построение 3D-геометрии и топологии',
        'PBR-текстурирование и материалы',
        'Студийный рендеринг',
        'Передача в OBJ, FBX, GLTF/GLB',
      ],
    },
    'game-development': {
      title: 'Разработка игр',
      shortDescription: '2D/3D игры и интерактивная геймификация для Mobile, Web и ПК.',
      fullDescription:
        'Разрабатываем игры на Unity, Unreal Engine и HTML5/WebGL с продуманной механикой, физикой и монетизацией.',
      estimatedTime: '21–60 дней',
      benefits: [
        'Стабильный FPS и отзывчивая физика',
        'Поддержка Telegram Mini App и мобильных сторов',
        'Интеграция рейтингов, рекламы и покупок',
      ],
      included: [
        'Геймдизайн-документ (GDD) и прототип',
        '2D/3D ассеты и анимации',
        'Игровая логика и система сохранений',
        'Тестирование и подготовка билдов',
      ],
    },
    'desktop-applications': {
      title: 'Desktop-программы',
      shortDescription: 'Быстрые корпоративные программы для Windows, macOS и Linux.',
      fullDescription:
        'Создаём надёжное ПО для магазинов, клиник, складов и производств с поддержкой оффлайн-работы, сканеров и принтеров.',
      estimatedTime: '14–30 дней',
      benefits: [
        'Стабильная работа даже без интернета',
        'Подключение сканеров штрих-кодов и чековых принтеров',
        'Высокая скорость и защита локальных данных',
      ],
      included: [
        'Кроссплатформенное приложение (Windows/macOS)',
        'Локальная и облачная синхронизация',
        'Разграничение ролей сотрудников',
        'Установочный пакет (.exe / .dmg) и инструкция',
      ],
    },
    'python-programming': {
      title: 'Разработка на Python',
      shortDescription: 'Backend API, парсеры, аналитика данных и серверная логика на Python.',
      fullDescription:
        'Пишем быстрые серверные системы на FastAPI и Django, скраперы, финансовые скрипты и AI-интеграции.',
      estimatedTime: '5–15 дней',
      benefits: [
        'Чистый, документированный и масштабируемый код',
        'Асинхронная высокопроизводительная архитектура',
        'Автотесты и контейнеризация в Docker',
      ],
      included: [
        'REST/GraphQL API (FastAPI / Django)',
        'Скрипты сбора и обработки данных',
        'Документация Swagger / OpenAPI',
        'Деплой на сервер через Docker',
      ],
    },
    'javascript-development': {
      title: 'Разработка на JavaScript',
      shortDescription: 'Интерактивные веб-приложения на React, Next.js, TypeScript и Node.js.',
      fullDescription:
        'Создаём SaaS-панели, SPA/SSR приложения и нагруженные Node.js-сервисы с полной типизацией на TypeScript.',
      estimatedTime: '7–20 дней',
      benefits: [
        'Надёжная архитектура на TypeScript',
        'Мгновенно реагирующий современный интерфейс',
        'Модульная структура для лёгкого роста проекта',
      ],
      included: [
        'Frontend-разработка на React / Next.js',
        'Backend-сервисы на Node.js / Express',
        'WebSocket и обновления в реальном времени',
        'Аудит безопасности и производительности',
      ],
    },
    'wordpress-websites': {
      title: 'Сайты на WordPress',
      shortDescription: 'Удобные в управлении и быстрые сайты на WordPress и WooCommerce.',
      fullDescription:
        'Разрабатываем сайты на WordPress, где вы сможете самостоятельно обновлять тексты, фото и товары без помощи программиста.',
      estimatedTime: '5–10 дней',
      benefits: [
        'Обновление контента в пару кликов',
        'Высокая скорость за счёт кэширования',
        'Надёжная защита от спама и взломов',
      ],
      included: [
        'Индивидуальный дизайн и Elementor / Gutenberg',
        'WooCommerce и платёжные модули',
        'Оптимизация скорости и кэша',
        'Обучение работе с системой',
      ],
    },
    'landing-pages': {
      title: 'Создание Landing Page',
      shortDescription: 'Одностраничные сайты с высокой конверсией для рекламного трафика.',
      fullDescription:
        'Разрабатываем продающие лендинги под рекламу в Google и Instagram с мгновенной отправкой заявок в Telegram и CRM.',
      estimatedTime: '3–7 дней',
      benefits: [
        'Максимальная отдача от рекламного бюджета',
        'Моментальная передача лидов в Telegram и CRM',
        'Быстрый запуск и поддержка A/B-тестов',
      ],
      included: [
        'Продающая структура и помощь с текстами',
        'Современный дизайн с плавными анимациями',
        'Формы заявок и интеграция с Telegram',
        'Подключение Meta Pixel и Google Analytics',
      ],
    },
    'crm-systems': {
      title: 'CRM-системы',
      shortDescription: 'Управление клиентами, воронкой продаж, командой и финансами в одной системе.',
      fullDescription:
        'Создаём кастомные CRM или внедряем и связываем системы продаж с IP-телефонией, сайтом и Telegram.',
      estimatedTime: '10–25 дней',
      benefits: [
        'Ни одна заявка клиента не теряется',
        'Прозрачная статистика работы каждого менеджера',
        'Автоматические задачи и напоминания',
      ],
      included: [
        'Воронки продаж и карточки клиентов',
        'Интеграция с Telegram, Instagram и сайтом',
        'Аналитический KPI-дашборд руководителя',
        'Внедрение и обучение команды',
      ],
    },
    'automation-systems': {
      title: 'Автоматизация бизнеса',
      shortDescription: 'Умные системы, выполняющие рутинные процессы без ручного труда.',
      fullDescription:
        'Связываем платежи, склад, отчёты, CRM и уведомления через API и вебхуки, экономя время и бюджет компании.',
      estimatedTime: '5–15 дней',
      benefits: [
        'Сокращение ручной рутины до 80%',
        'Исключение человеческих ошибок',
        'Точная работа бизнес-процессов 24/7',
      ],
      included: [
        'Аудит процессов и схема автоматизации',
        'Интеграции через API / Webhook и Python / n8n',
        'Автоматические Telegram и PDF-отчёты',
        'Мониторинг и логирование ошибок',
      ],
    },
    'database-development': {
      title: 'Базы данных',
      shortDescription: 'Надёжные и быстрые базы данных на PostgreSQL, MongoDB и Firebase.',
      fullDescription:
        'Проектируем масштабируемые базы данных с индексацией, высокой скоростью запросов, шифрованием и резервным копированием.',
      estimatedTime: '4–10 дней',
      benefits: [
        'Высокая скорость даже при миллионах записей',
        'Автоматическое ежедневное резервное копирование',
        'Строгая защита и разграничение доступа',
      ],
      included: [
        'ER-диаграмма и проектирование схемы',
        'Индексация и оптимизация запросов',
        'Правила безопасности и контроль ролей',
        'Настройка миграций и бэкапов',
      ],
    },
    'hosting-domain-assistance': {
      title: 'Хостинг и домены',
      shortDescription: 'Подбор домена, настройка VPS/Cloud, SSL-сертификата и перенос сайта.',
      fullDescription:
        'Помогаем зарегистрировать домены .uz / .com, настроить быстрые VPS-серверы, защиту Cloudflare и корпоративную почту.',
      estimatedTime: '1–2 дня',
      benefits: [
        'Стабильность 99.9% и защита от DDoS-атак',
        'Быстрая конфигурация SSD/NVMe серверов',
        'Корпоративная почта вида info@company.uz',
      ],
      included: [
        'Регистрация домена и настройка DNS',
        'Конфигурация VPS / Cloud (Nginx, SSL, Firewall)',
        'Безопасный перенос сайта и базы данных',
        'Автопродление SSL-сертификата',
      ],
    },
    'it-consultation': {
      title: 'IT-консалтинг',
      shortDescription: 'Техническая стратегия, оценка бюджета и IT-аудит для стартапов и бизнеса.',
      fullDescription:
        'Помогаем выбрать правильный стек технологий, выявить узкие места в текущем проекте и составить дорожную карту развития.',
      estimatedTime: '1–3 дня',
      benefits: [
        'Защита от лишних расходов и неверного стека',
        'Готовое техническое задание и план сроков',
        'Аудит безопасности и производительности',
      ],
      included: [
        'Персональная экспертная сессия 1-на-1',
        'Рекомендации по ТЗ и архитектуре',
        'Оценка бюджета и сроков реализации',
        'Письменный отчёт и план действий',
      ],
    },
  },
  en: {
    'website-development': {
      title: 'Website Development',
      shortDescription: 'Fast, modern corporate and business websites built to convert.',
      fullDescription:
        'We build responsive, SEO-ready, high-speed websites tailored to elevate your brand credibility across desktop, tablet, and mobile.',
      estimatedTime: '7–14 days',
      benefits: [
        'High Google PageSpeed scores and instant load times',
        'Seamless adaptation on mobile, tablet, and desktop',
        'Clean content architecture and rock-solid security',
      ],
      included: [
        'Custom UI/UX design & information architecture',
        'Full Frontend & Backend engineering',
        'SSL certificate & foundational SEO setup',
        '30-day complimentary technical support',
      ],
    },
    'online-stores': {
      title: 'Online Stores',
      shortDescription: 'Complete e-commerce platforms integrated with Click, Payme, and Uzum.',
      fullDescription:
        'Launch a modern e-commerce store featuring smart filters, cart checkout, online payments, courier tracking, and inventory sync.',
      estimatedTime: '14–21 days',
      benefits: [
        'Automated checkout via Click, Payme, and bank cards',
        'Real-time order tracking and CRM synchronization',
        'Conversion-focused fast shopping experience',
      ],
      included: [
        'Product catalog, smart filters & search',
        'Shopping cart & streamlined checkout flow',
        'Payment gateways & Telegram order alerts',
        'Merchant order management workflow',
      ],
    },
    'telegram-bot-development': {
      title: 'Telegram Bot Development',
      shortDescription: 'Smart bots for sales, order intake, payments, and customer support.',
      fullDescription:
        'High-load Telegram bots with WebApp (Mini App) storefronts, payment gateways, catalogs, and automated reporting.',
      estimatedTime: '4–10 days',
      benefits: [
        '24/7 automated sales and lead collection',
        'Rich storefront UI inside Telegram Mini App',
        'Real-time sync with Excel, CRM, and Google Sheets',
      ],
      included: [
        'Bot workflow & multilingual menu navigation',
        'Broadcast messaging & management tools',
        'Click / Payme payment integration',
        'Cloud deployment & 24/7 uptime monitoring',
      ],
    },
    'ai-chatbot-development': {
      title: 'AI Chatbot Development',
      shortDescription: 'Intelligent AI consultants that answer customer questions accurately 24/7.',
      fullDescription:
        'Custom AI assistants trained on your company knowledge base to support Uzbek, Russian, and English customers effortlessly.',
      estimatedTime: '7–14 days',
      benefits: [
        'Reduce operator support workload by up to 70%',
        'Instant, polite, accurate responses in one second',
        'Seamless connection to Web, Telegram & Instagram Direct',
      ],
      included: [
        'Knowledge base (RAG) & prompt engineering',
        'Automated lead capture into CRM',
        'Voice and text message understanding',
        'Conversation analytics & quality controls',
      ],
    },
    'mobile-app-development': {
      title: 'Mobile App Development',
      shortDescription: 'iOS and Android mobile apps ready for App Store and Google Play.',
      fullDescription:
        'End-to-end mobile applications for startups and enterprises featuring push notifications, geolocation, and in-app payments.',
      estimatedTime: '21–45 days',
      benefits: [
        'Unified high-performance codebase for iOS & Android',
        'Fluid motion and intuitive user experience',
        'Full assistance publishing to App Store & Google Play',
      ],
      included: [
        'Mobile UI/UX prototypes & design system',
        'Scalable Backend API & database',
        'Push notifications & secure authentication',
        'Store submission & QA testing',
      ],
    },
    'ui-ux-design': {
      title: 'UI/UX Design',
      shortDescription: 'High-converting Figma interfaces and prototypes for web and mobile apps.',
      fullDescription:
        'User-centered interfaces built on behavioral psychology and international design systems ready for engineering handoff.',
      estimatedTime: '5–12 days',
      benefits: [
        'Frictionless user journeys that lift conversion rates',
        'Developer-ready Design System & reusable components',
        'Light & Dark mode support across viewports',
      ],
      included: [
        'Competitor research & wireframing',
        'Complete Figma UI design & component library',
        'Clickable interactive prototype',
        'Responsive desktop & mobile layouts',
      ],
    },
    'logo-design': {
      title: 'Logo Design',
      shortDescription: 'Unique, memorable vector logos tailored to reflect your brand identity.',
      fullDescription:
        'Distinctive logo concepts engineered to stay razor-sharp from business cards and app icons to large-scale billboards.',
      estimatedTime: '3–6 days',
      benefits: [
        '100% original bespoke brand mark',
        'Crisp scalability across print and digital formats',
        'Timeless, recognizable geometric precision',
      ],
      included: [
        '3 distinct creative concepts',
        'Color palette & typography pairing',
        'AI, SVG, EPS, PDF & PNG deliverables',
        '3D mockup presentation',
      ],
    },
    'graphic-design': {
      title: 'Graphic Design',
      shortDescription: 'Ad banners, catalogs, packaging, and social media visual assets.',
      fullDescription:
        'High-impact digital and print visuals engineered to strengthen your visual language and capture immediate attention.',
      estimatedTime: '2–7 days',
      benefits: [
        'Higher CTR across paid ad campaigns',
        'Print-ready CMYK & digital-ready RGB deliverables',
        'Cohesive brand consistency across all media',
      ],
      included: [
        'Social media creatives, banners & flyers',
        'Product packaging & label design',
        'Investor pitch deck slides',
        'Editable source design files',
      ],
    },
    branding: {
      title: 'Branding Services',
      shortDescription: 'Complete Brandbook, visual identity system, and market positioning.',
      fullDescription:
        'We build a unified brand ecosystem spanning your logo, corporate stationery, apparel, signage, and digital guidelines.',
      estimatedTime: '10–18 days',
      benefits: [
        'Premium, trustworthy market presence',
        'Consistent recognition across every touchpoint',
        'Clear guidelines for internal teams & vendors',
      ],
      included: [
        'Brand strategy & naming consultation',
        'Logo, color system & typography rules',
        'Comprehensive PDF Brandbook',
        'Business cards, letterheads & brand assets',
      ],
    },
    'smm-services': {
      title: 'SMM Services',
      shortDescription: 'Full-service Instagram, Telegram & YouTube growth and lead generation.',
      fullDescription:
        'Content strategy, Reels scripting, visual production, and targeted Meta Ads campaigns designed to drive real leads.',
      estimatedTime: 'Monthly service',
      benefits: [
        'Predictable inflow of qualified leads from social channels',
        'Consistent, engaging editorial calendar',
        'Detailed monthly KPI and ROI reporting',
      ],
      included: [
        'Content calendar & persuasive copywriting',
        'Visual creatives & Reels editing',
        'Meta Ads (Instagram/Facebook) targeting',
        'Audience analytics & monthly performance report',
      ],
    },
    'seo-optimization': {
      title: 'SEO Optimization',
      shortDescription: 'Rank your website in top positions on Google and Yandex search.',
      fullDescription:
        'Technical SEO audits, keyword clustering, Core Web Vitals optimization, and structured data to grow organic traffic.',
      estimatedTime: '14–30 days',
      benefits: [
        'Compounding free organic traffic without ad spend',
        'Faster Core Web Vitals and crawl efficiency',
        'Stronger search rankings ahead of competitors',
      ],
      included: [
        'Full technical SEO audit',
        'Semantic keyword mapping & meta tags',
        'Schema.org structured data & XML sitemap',
        'Google Search Console & Analytics setup',
      ],
    },
    'video-editing': {
      title: 'Video Editing',
      shortDescription: 'Dynamic, cinematic editing for Reels, YouTube, commercials, and promos.',
      fullDescription:
        'Color grading, crisp sound design, rhythmic pacing, and animated captions built to maximize viewer retention.',
      estimatedTime: '2–5 days',
      benefits: [
        'Higher watch time and organic social reach',
        'Cinema-grade color & audio polish',
        'Delivered in 4K and vertical (9:16) formats',
      ],
      included: [
        'Narrative cut & rhythm pacing',
        'Color grading & visual polish',
        'Sound design & licensed music',
        'Animated captions & lower-thirds',
      ],
    },
    'motion-graphics': {
      title: 'Motion Graphics',
      shortDescription: '2D/3D animated explainers showcasing products and apps with impact.',
      fullDescription:
        'High-craft product animations, logo reveals, and commercial promos built in After Effects and Cinema 4D.',
      estimatedTime: '5–10 days',
      benefits: [
        'Explain complex digital products clearly in 30 seconds',
        'Elevated brand perception across campaigns',
        'Formatted for web, mobile, and digital screens',
      ],
      included: [
        'Scriptwriting & storyboard',
        'Vector / 3D assets & keyframe animation',
        'Professional voiceover & SFX',
        'Full HD / 4K final render',
      ],
    },
    '3d-modeling': {
      title: '3D Modeling',
      shortDescription: 'Photorealistic 3D product renders, architecture, and web-ready assets.',
      fullDescription:
        'Optimized PBR-textured 3D models, commercial studio renders, and lightweight GLB/GLTF assets for Three.js web experiences.',
      estimatedTime: '5–14 days',
      benefits: [
        'Showcase products realistically prior to manufacturing',
        'Lightweight GLB/GLTF models for interactive websites',
        'Studio lighting and crisp photorealistic renders',
      ],
      included: [
        '3D geometry & clean topology',
        'PBR materials & custom textures',
        'Studio lighting & high-res renders',
        'Delivery in OBJ, FBX, GLTF/GLB formats',
      ],
    },
    'game-development': {
      title: 'Game Development',
      shortDescription: 'Engaging 2D/3D games and gamification for Mobile, Web, and PC.',
      fullDescription:
        'Built with Unity, Unreal Engine, and HTML5/WebGL featuring responsive physics, leaderboards, and monetization systems.',
      estimatedTime: '21–60 days',
      benefits: [
        'Smooth frame rates and polished gameplay physics',
        'Ready for Telegram Mini Apps & mobile app stores',
        'In-app purchases, ads & leaderboard integration',
      ],
      included: [
        'Game Design Document (GDD) & playable prototype',
        '2D/3D assets & character animations',
        'Core gameplay logic, scoring & cloud saves',
        'QA testing & platform build packaging',
      ],
    },
    'desktop-applications': {
      title: 'Desktop Applications',
      shortDescription: 'Fast, offline-capable enterprise software for Windows, macOS & Linux.',
      fullDescription:
        'Tailored desktop systems for retail, clinics, warehouses, and factories with barcode scanner and thermal printer integration.',
      estimatedTime: '14–30 days',
      benefits: [
        'Reliable operation even without internet access',
        'Direct integration with POS hardware, scanners & printers',
        'High performance and local data security',
      ],
      included: [
        'Cross-platform desktop app (Windows / macOS)',
        'Local + cloud data synchronization',
        'Role-based staff access controls',
        'Signed installer (.exe / .dmg) & user guide',
      ],
    },
    'python-programming': {
      title: 'Python Development',
      shortDescription: 'Backend APIs, data pipelines, scrapers, and server automation in Python.',
      fullDescription:
        'High-speed FastAPI & Django backends, automated scrapers, financial scripts, and AI integrations engineered cleanly.',
      estimatedTime: '5–15 days',
      benefits: [
        'Clean, well-documented, extensible Python codebase',
        'High-throughput asynchronous API architecture',
        'Automated test suites & Docker containers',
      ],
      included: [
        'REST/GraphQL API (FastAPI / Django)',
        'Data extraction & processing pipelines',
        'Swagger / OpenAPI documentation',
        'Dockerized server deployment',
      ],
    },
    'javascript-development': {
      title: 'JavaScript Development',
      shortDescription: 'Modern interactive web apps powered by React, Next.js, TypeScript & Node.js.',
      fullDescription:
        'Type-safe SaaS dashboards, real-time collaborative web apps, and high-concurrency Node.js services built in TypeScript.',
      estimatedTime: '7–20 days',
      benefits: [
        'Strict TypeScript reliability with fewer runtime bugs',
        'Snappy, responsive interactive UI state',
        'Modular architecture designed for rapid iteration',
      ],
      included: [
        'React / Next.js frontend engineering',
        'Node.js / Express backend APIs',
        'WebSocket real-time event streaming',
        'Code quality & security audit',
      ],
    },
    'wordpress-websites': {
      title: 'WordPress Websites',
      shortDescription: 'Fast, secure WordPress & WooCommerce websites you can edit yourself.',
      fullDescription:
        'Easy-to-manage WordPress websites with custom layouts, speed caching, and security hardening so your team stays independent.',
      estimatedTime: '5–10 days',
      benefits: [
        'Update pages, blogs & products in just a few clicks',
        'Optimized caching for fast page loads',
        'Hardened protection against spam & exploits',
      ],
      included: [
        'Custom layout with Elementor / Gutenberg',
        'WooCommerce & payment plugin setup',
        'Caching & performance tuning',
        'Walkthrough training session',
      ],
    },
    'landing-pages': {
      title: 'Landing Pages',
      shortDescription: 'High-converting single-page websites engineered for paid ad traffic.',
      fullDescription:
        'Persuasive landing pages structured around buyer psychology for Google & Meta Ads with instant Telegram & CRM lead routing.',
      estimatedTime: '3–7 days',
      benefits: [
        'Maximize ROI from every ad click',
        'Instant lead notifications to Telegram & CRM',
        'Fast launch & A/B testing readiness',
      ],
      included: [
        'Conversion-driven layout & copy structure',
        'Modern animated UI sections',
        'Validated forms & Telegram bot integration',
        'Meta Pixel & Google Analytics tracking',
      ],
    },
    'crm-systems': {
      title: 'CRM Systems',
      shortDescription: 'Unify customer pipelines, sales reps, tasks, and revenue in one system.',
      fullDescription:
        'Custom-built CRM platforms or end-to-end integration connecting your website, Telegram, Instagram, and IP telephony.',
      estimatedTime: '10–25 days',
      benefits: [
        'Zero lost customer inquiries or leads',
        'Clear visibility into sales rep performance',
        'Automated follow-up tasks & reminders',
      ],
      included: [
        'Custom sales pipelines & client profiles',
        'Telegram, Instagram & website integrations',
        'Executive KPI & revenue dashboard',
        'Team onboarding & rollout',
      ],
    },
    'automation-systems': {
      title: 'Business Automation',
      shortDescription: 'Intelligent workflows automating repetitive daily tasks end-to-end.',
      fullDescription:
        'Connect payments, inventory, reporting, and notifications via APIs, webhooks, and Python/n8n pipelines.',
      estimatedTime: '5–15 days',
      benefits: [
        'Cut manual repetitive work by up to 80%',
        'Eliminate costly human data-entry errors',
        '24/7 reliable background execution',
      ],
      included: [
        'Workflow audit & automation blueprint',
        'API / Webhook & n8n / Python integrations',
        'Automated Telegram & PDF reporting',
        'Error alerting & execution logging',
      ],
    },
    'database-development': {
      title: 'Database Engineering',
      shortDescription: 'Secure, scalable databases built on PostgreSQL, MongoDB & Firebase.',
      fullDescription:
        'High-throughput schema architecture with proper indexing, automated backups, encryption, and strict access control.',
      estimatedTime: '4–10 days',
      benefits: [
        'Sub-second queries even across millions of records',
        'Automated daily encrypted backups',
        'Role-based data security & compliance',
      ],
      included: [
        'ER diagram & schema modeling',
        'Query indexing & performance tuning',
        'Security rules & access policies',
        'Data migration & backup automation',
      ],
    },
    'hosting-domain-assistance': {
      title: 'Hosting & Domain Setup',
      shortDescription: 'Domain registration, VPS/Cloud server config, SSL & zero-downtime migration.',
      fullDescription:
        'Register .uz or .com domains, configure fast NVMe VPS servers, Cloudflare DDoS shield, and corporate email.',
      estimatedTime: '1–2 days',
      benefits: [
        '99.9% uptime with Cloudflare DDoS protection',
        'High-speed SSD/NVMe server tuning',
        'Branded corporate email (info@company.uz)',
      ],
      included: [
        'Domain registration & DNS configuration',
        'VPS/Cloud setup (Nginx, SSL, Firewall)',
        'Safe website & database migration',
        'Automated SSL certificate renewal',
      ],
    },
    'it-consultation': {
      title: 'IT Consulting',
      shortDescription: 'Technical roadmap, budget estimation & architecture audit for businesses.',
      fullDescription:
        'Make confident technology decisions before writing code—identify bottlenecks and map your digital transformation.',
      estimatedTime: '1–3 days',
      benefits: [
        'Avoid costly technical debt and wrong tech choices',
        'Actionable technical specification & timeline plan',
        'Security & performance bottleneck audit',
      ],
      included: [
        '1-on-1 expert strategy session',
        'Technical specification & architecture advice',
        'Timeline & budget estimate breakdown',
        'Written action plan & summary report',
      ],
    },
  },
};

const PORTFOLIO_TRANSLATIONS: Record<
  'ru' | 'en',
  Record<string, Pick<PortfolioItem, 'title' | 'category' | 'shortDescription' | 'clientOrImpact' | 'tags'>>
> = {
  ru: {
    'proj-fintech-analytics': {
      title: 'Quantum Capital — Платформа финансовой аналитики',
      category: 'Веб-платформа',
      shortDescription:
        'Корпоративная система с мониторингом инвестиционного портфеля в реальном времени, автоотчётами и защищённым кабинетом.',
      clientOrImpact: '+165% скорость отчётности',
      tags: ['React', 'TypeScript', 'Аналитика'],
    },
    'proj-aurora-ecommerce': {
      title: 'Aurora Luxury — Премиум интернет-магазин',
      category: 'Интернет-магазин',
      shortDescription:
        'E-commerce экосистема с каталогом, быстрым поиском, онлайн-оплатой Click/Payme и адаптивной корзиной.',
      clientOrImpact: '3.2x рост онлайн-продаж',
      tags: ['E-Commerce', 'Click/Payme', 'UI/UX'],
    },
    'proj-storebot-telegram': {
      title: 'StoreBot AI — Торговый Telegram-бот и трекинг',
      category: 'Telegram Bot & AI',
      shortDescription:
        'Умный Telegram-бот с отслеживанием статуса заказов, ИИ-консультациями и покупкой в один клик.',
      clientOrImpact: '12 000+ активных пользователей',
      tags: ['Telegram Bot', 'AI Chatbot', 'Mini App'],
    },
    'proj-enterprise-crm': {
      title: 'NexusFlow — Корпоративная CRM и автоматизация',
      category: 'CRM и Автоматика',
      shortDescription:
        'Платформа управления с воронкой продаж, контролем KPI менеджеров и автоматическими webhook-интеграциями.',
      clientOrImpact: 'На 42% быстрее закрытие сделок',
      tags: ['CRM', 'Автоматизация', 'Dashboard'],
    },
  },
  en: {
    'proj-fintech-analytics': {
      title: 'Quantum Capital — Financial Analytics Platform',
      category: 'Web Platform',
      shortDescription:
        'Enterprise web system featuring real-time portfolio tracking, automated reporting, and a secure client workspace.',
      clientOrImpact: '+165% faster reporting',
      tags: ['React', 'TypeScript', 'Analytics'],
    },
    'proj-aurora-ecommerce': {
      title: 'Aurora Luxury — Premium Online Store',
      category: 'E-Commerce',
      shortDescription:
        'Full e-commerce ecosystem with instant catalog search, Click/Payme online payments, and mobile-first checkout.',
      clientOrImpact: '3.2x online sales growth',
      tags: ['E-Commerce', 'Click/Payme', 'UI/UX'],
    },
    'proj-storebot-telegram': {
      title: 'StoreBot AI — Sales & Order Tracking Bot',
      category: 'Telegram Bot & AI',
      shortDescription:
        'Intelligent Telegram bot offering live order tracking, AI customer support, and one-tap Mini App checkout.',
      clientOrImpact: '12,000+ active users',
      tags: ['Telegram Bot', 'AI Chatbot', 'Mini App'],
    },
    'proj-enterprise-crm': {
      title: 'NexusFlow — Enterprise CRM & Automation',
      category: 'CRM & Automation',
      shortDescription:
        'Operations platform unifying sales pipelines, rep KPI tracking, and automated webhook integrations.',
      clientOrImpact: '42% faster deal closing',
      tags: ['CRM', 'Automation', 'Dashboard'],
    },
  },
};

const REVIEW_TRANSLATIONS: Record<
  'ru' | 'en',
  Record<string, Pick<ReviewItem, 'authorRole' | 'quote' | 'outcomeMetric'>>
> = {
  ru: {
    'rev-1': {
      authorRole: 'Основатель и директор',
      quote:
        'Команда HUMOYUN SHOP сдала современный сайт для нашей клиники и Telegram-бот электронной очереди даже раньше срока. Поток пациентов заметно вырос.',
      outcomeMetric: '+140% онлайн-заявок за 3 мес.',
    },
    'rev-2': {
      authorRole: 'Руководитель e-commerce',
      quote:
        'Дизайн интернет-магазина и интеграция Click и Payme работают безупречно. Особенно порадовало внимание к деталям и постоянная обратная связь.',
      outcomeMetric: 'Конверсия выше в 2.8x',
    },
    'rev-3': {
      authorRole: 'Операционный менеджер',
      quote:
        'После внедрения CRM и автоматизации ручной труд менеджеров резко снизился. Все заказы теперь видны в Telegram и панели управления в реальном времени.',
      outcomeMetric: 'Экономия 18 часов в неделю',
    },
  },
  en: {
    'rev-1': {
      authorRole: 'Founder & Director',
      quote:
        'HUMOYUN SHOP delivered our clinic’s modern website and Telegram queue bot ahead of schedule. Online patient inquiries grew dramatically.',
      outcomeMetric: '+140% online leads in 3 mo',
    },
    'rev-2': {
      authorRole: 'Head of E-Commerce',
      quote:
        'Our online store UI and Click/Payme payment flows run seamlessly. Their attention to detail and responsive communication stood out.',
      outcomeMetric: '2.8x higher checkout conversion',
    },
    'rev-3': {
      authorRole: 'Operations Manager',
      quote:
        'After launching our custom CRM and automation workflows, manual work dropped sharply. Every order now arrives in Telegram in real time.',
      outcomeMetric: '18 hours saved per week',
    },
  },
};

export function localizeServices(services: ServiceItem[], lang: Language): ServiceItem[] {
  const negotiableLabel = TRANSLATIONS[lang].servicesSection.negotiablePrice;
  return services.map((srv) => {
    const patch = lang === 'uz' ? undefined : SERVICE_TRANSLATIONS[lang][srv.id];
    return {
      ...srv,
      ...(patch ?? {}),
      priceText: negotiableLabel,
      priceType: 'negotiable',
    };
  });
}

export function localizePortfolio(items: PortfolioItem[], lang: Language): PortfolioItem[] {
  if (lang === 'uz') return items;
  return items.map((item) => {
    const patch = PORTFOLIO_TRANSLATIONS[lang][item.id];
    return patch ? { ...item, ...patch } : item;
  });
}

export function localizeReviews(reviews: ReviewItem[], lang: Language): ReviewItem[] {
  if (lang === 'uz') return reviews;
  return reviews.map((rev) => {
    const patch = REVIEW_TRANSLATIONS[lang][rev.id];
    return patch ? { ...rev, ...patch } : rev;
  });
}
