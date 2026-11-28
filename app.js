const ADMIN_SECRET = "bekk1204";

const CATEGORIES = [
  { id: 1, name: "Sport va hordiq", ruName: "Спорт и отдых", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&q=80", subs: ["Velosipedlar", "Trenajyorlar", "Gantel va shtangalar", "Futbol va basketbol", "Boks va yakkakurash", "Turizm va palatkalar"] },
  { id: 2, name: "Maishiy texnika", ruName: "Бытовая техника", img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=300&q=80", subs: ["Muzlatkichlar", "Kir yuvish mashinalari", "Konditsionerlar", "Gaz plita va duxovkalar", "Changyutgichlar", "Oshxona texnikasi"] },
  { id: 3, name: "Telefonlar va gadjetlar", ruName: "Телефоны и гаджеты", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80", subs: ["Smartfonlar", "Aqlli soatlar", "Quloqchinlar", "Planshetlar", "Aksessuarlar", "Ehtiyot qismlar"] },
  { id: 4, name: "Avtomobillar", ruName: "Автомобили", img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=300&q=80", subs: ["Yengil avtomobillar", "Elektromobillar", "Yuk mashinalari", "Avto ehtiyot qismlar", "Shina va disklar", "Avtoelektronika"] },
  { id: 5, name: "Ko'chmas mulk", ruName: "Недвижимость", img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&q=80", subs: ["Kvartira sotiladi", "Kvartira ijara", "Hovli va uchastkalar", "Ofis va do'konlar", "Yer uchastkalari", "Kunlik ijara"] },
  { id: 6, name: "Kompyuter va noutbuklar", ruName: "Компьютеры и ноутбуки", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&q=80", subs: ["Noutbuklar", "Stol kompyuterlari", "Monitorlar", "Klaviatura va sichqoncha", "Printer va skaner", "Komplekt qismlar"] },
  { id: 7, name: "Elektronika va TV", ruName: "Электроника и ТВ", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&q=80", subs: ["Televizorlar", "PlayStation va Xbox", "Audio tizimlar", "Proyektorlar", "Tyuner va antennalar"] },
  { id: 8, name: "Kiyim-kechak va poyabzal", ruName: "Одежда и обувь", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&q=80", subs: ["Erkaklar kiyimi", "Ayollar kiyimi", "Krossovka va poyabzal", "Kurtka va paltolar", "Milliy liboslar"] },
  { id: 9, name: "Mebel va interyer", ruName: "Мебель и интерьер", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80", subs: ["Divan va kreslolar", "Oshxona mebeli", "Yotoqxona mebeli", "Stol va stullar", "Shkaf va komodlar"] },
  { id: 10, name: "Qurilish va ta'mirlash", ruName: "Строительство и ремонт", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&q=80", subs: ["Elektr instrumentlar", "Santexnika", "Eshik va romlar", "Bo'yoq va kafel", "Elektrika mollari"] },
  { id: 11, name: "Bolalar dunyosi", ruName: "Детский мир", img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300&q=80", subs: ["Kolyaskalar", "O'yinchoqlar", "Bolalar kiyimi", "Bolalar mebeli", "Maktab anjomlari"] },
  { id: 12, name: "Xizmatlar", ruName: "Услуги", img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&q=80", subs: ["Usta va ta'mirlash", "Yuk tashish", "Repetitor va kurslar", "IT va dizayn", "To'y va tadbirlar"] },
  { id: 13, name: "Ish o'rinlari", ruName: "Работа и вакансии", img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=300&q=80", subs: ["IT va dasturlash", "Sotuv va menejment", "Haydovchilik", "Qurilish ishlari", "Masofaviy ish"] },
  { id: 14, name: "Mototexnika va skuterlar", ruName: "Мототехника и скутеры", img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=300&q=80", subs: ["Elektrosamokatlar", "Skuter va mopedlar", "Mototsikllar", "Dubulg'a va himoya"] },
  { id: 15, name: "Go'zallik va salomatlik", ruName: "Красота и здоровье", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&q=80", subs: ["Parfyumeriya", "Kosmetika", "Soch parvarishi", "Tibbiy jihozlar", "Massaj apparatlari"] },
  { id: 16, name: "Uy va bog' uchun", ruName: "Для дома и сада", img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&q=80", subs: ["Idish-tovoqlar", "Xona gullari", "Bog' anjomlari", "Gilam va pardalar", "Yoritish chiroqlari"] },
  { id: 17, name: "Hayvonlar va o'simliklar", ruName: "Животные и растения", img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&q=80", subs: ["Mushuk va kuchuklar", "Qushlar va akvarium", "Chorva mollari", "Ozuqa va aksessuarlar"] },
  { id: 18, name: "Kitoblar va kanselyariya", ruName: "Книги и канцелярия", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80", subs: ["Badiiy adabiyot", "Darslik va lug'atlar", "Biznes kitoblar", "Ofis kanselyariyasi"] },
  { id: 19, name: "Musiqa asboblari", ruName: "Музыкальные инструменты", img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&q=80", subs: ["Gitaralar", "Pianino va sintezator", "Studiya mikrofonlari", "Milliy cholg'ular"] },
  { id: 20, name: "Soatlar va taqinchoqlar", ruName: "Часы и украшения", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&q=80", subs: ["Qo'l soatlari", "Kumush taqinchoqlar", "Sovg'a to'plamlari", "Ko'zoynaklar"] },
  { id: 21, name: "Sumka va chamadonlar", ruName: "Сумки и чемоданы", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&q=80", subs: ["Ryukzaklar", "Ayollar sumkalari", "Yo'l chamadonlari", "Noutbuk sumkalari"] },
  { id: 22, name: "Foto va video texnika", ruName: "Фото и видеотехника", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&q=80", subs: ["Fotoapparatlar", "Obyektivlar", "Shtativ va stabilizator", "Dronlar", "Studiya chiroqlari"] },
  { id: 23, name: "Xavfsizlik tizimlari", ruName: "Системы безопасности", img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=300&q=80", subs: ["Kuzatuv kameralari", "Domofonlar", "Seyflar", "Signalizatsiya"] },
  { id: 24, name: "Biznes va uskunalar", ruName: "Бизнес и оборудование", img: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=300&q=80", subs: ["Do'kon jihozlari", "Kafe va restoran uskunalari", "Stanoklar", "Kassa apparatlari"] },
  { id: 25, name: "O'yinlar va xobbi", ruName: "Игры и хобби", img: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=300&q=80", subs: ["O'yin disklari", "Stol o'yinlari", "Kolleksiya buyumlari", "Rassomchilik anjomlari"] },
  { id: 26, name: "Qishloq xo'jaligi", ruName: "Сельское хозяйство", img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=300&q=80", subs: ["Tabiiy asal", "Quruq mevalar", "Ko'chat va urug'lar", "Fermer texnikasi"] },
  { id: 27, name: "San'at va antikvariat", ruName: "Искусство и антиквариат", img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&q=80", subs: ["Kartinalar", "Qadimiy tangalar", "Qo'l mehnati buyumlari"] },
  { id: 28, name: "Ijara (Arenda)", ruName: "Аренда", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=300&q=80", subs: ["Asbob-uskuna ijarasi", "Avto ijara", "Tadbir jihozlari ijarasi"] },
  { id: 29, name: "Almashtirish (Barter)", ruName: "Обмен (Бартер)", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&q=80", subs: ["Telefon almashtirish", "Avto barter", "Boshqa buyumlar"] },
  { id: 30, name: "Bepul beraman", ruName: "Отдам даром", img: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=300&q=80", subs: ["Mebel va jihozlar", "Kiyim-kechak", "Kitoblar", "Hayvonlar"] }
];

const I18N = {
  uz: {
    catalog: "Katalog",
    searchPlaceholder: "Nimani qidiryapsiz? (masalan: velosiped, muzlatkich...)",
    findBtn: "Topish",
    popularQueries: "Ommabop so'rovlar",
    all30Cats: "30 ta asosiy bo'lim",
    profile: "Profil",
    guest: "Mehmon",
    openProfilePage: "Shaxsiy sahifa va rasm",
    editMyAds: "E'lonlarni tahrirlash",
    postAd: "E'lon berish",
    likedAds: "Layk bosilgan e'lonlar",
    adminLogin: "Admin sifatida kirish",
    signIn: "Kirish / Ro'yxat",
    signOut: "Chiqish",
    allCatsTitle: "Barcha bo'limlar",
    allCatsSub: "30 ta asosiy toifa va ichki bo'limlar",
    heroTitle: "Kerakli buyumni tez toping, o'zingiznikini oson soting.",
    heroDesc: "Bitta rasm, aniq narx, to'g'ridan-to'g'ri telefon aloqasi va qulay qidiruv.",
    aboutSiteBtn: "Sayt haqida",
    statCats: "Bo'limlar",
    statAds: "E'lonlar",
    statUsers: "Foydalanuvchi",
    showAll: "Barchasini ko'rsatish",
    feedTitle: "E'lonlar lentasi",
    likedFeedTitle: "Layk bosilgan e'lonlar",
    minPrice: "Narx dan",
    maxPrice: "Narx gacha",
    allConditions: "Barcha holatlar",
    condNew: "Yangi",
    condIdeal: "Ideal",
    condUsed: "Ishlatilgan",
    allRegions: "Barcha hududlar",
    sortNew: "Avval yangilari",
    sortCheap: "Avval arzonlari",
    sortExpensive: "Avval qimmatlari",
    resetFilters: "Tozalash",
    aboutBadge: "Platforma haqida",
    aboutTitle: "OsonTop.com nima maqsadda yaratilgan va qanday ishlatiladi?",
    aboutPurpose: "OsonTop.com odamlar ortiqcha vositachilarsiz, tez va qulay tarzda yangi yoki ishlatilgan buyumlarini sotishi hamda o‘ziga kerakli narsalarni hudud, narx va bo‘lim bo‘yicha tez topishi uchun yaratilgan zamonaviy e’lonlar saytidir.",
    howFindTitle: "Qanday qilib tez topish mumkin?",
    howFindDesc: "Qidiruv satriga buyum nomini yozing, 30 ta bo‘limdan birini tanlang yoki narx, holat va viloyat bo‘yicha filtrlang.",
    howPostTitle: "Qanday qilib e’lon beriladi?",
    howPostDesc: "«E’lon berish» tugmasini bosing, buyum nomini yozing, bitta mos rasm yuklang, narxini kiriting va telefon raqamingizni qoldiring.",
    howConnectTitle: "Qanday bog‘lanish va saqlash mumkin?",
    howConnectDesc: "Yoqqan e’lonlarga layk bosing, sotuvchiga to‘g‘ridan-to‘g‘ri qo‘ng‘iroq qiling yoki ichki xabar orqali savol yuboring.",
    signInTab: "Kirish",
    signUpTab: "Ro'yxatdan o'tish",
    phoneLabel: "Telefon raqam",
    passwordLabel: "Parol",
    nameLabel: "Ismingiz",
    signInBtn: "Kirish",
    signUpBtn: "Ro'yxatdan o'tish",
    accTabProfile: "Shaxsiy ma'lumot va rasm",
    accTabAds: "E'lonlarni tahrirlash",
    logoutBtn: "Chiqish",
    avatarPhotoLabel: "Profil rasmi (shaxsiy rasm)",
    saveProfileBtn: "Profilni saqlash",
    adminGateTitle: "Admin kirish",
    adminGateSub: "Faqat administrator paroli orqali kirish mumkin.",
    enterAdminBtn: "Admin panelga kirish",
    adminPanelTitle: "Admin Boshqaruv Paneli",
    adminPanelSub: "Sayt statistikasi va barcha e'lonlar nazorati",
    exitAdminBtn: "Admindan chiqish",
    adminTotalUsers: "Ro'yxatdan o'tgan foydalanuvchilar",
    adminActiveVisits: "Saytga kirishlar (tashriflar)",
    adminTotalAds: "Jami e'lonlar soni",
    adminTotalLikes: "Jami layklar soni",
    adminUsersListTitle: "Foydalanuvchilar ro'yxati",
    adminAdsListTitle: "Barcha e'lonlar",
    postModalTitle: "Yangi e'lon joylashtirish",
    editAdModalTitle: "E'lonni tahrirlash",
    adTitleLabel: "Buyum nomi",
    adSingleImageLabel: "Rasm (faqat 1 ta rasm)",
    chooseOnePhoto: "1 ta rasm tanlash uchun bosing",
    photoCheckHint: "Rasm va buyum nomi mosligi tekshiriladi",
    catLabel: "Bo'lim",
    optionalCat: "Tanlanmagan (ixtiyoriy)",
    subcatLabel: "Ichki bo'lim",
    condLabel: "Holati",
    regionLabel: "Hudud",
    priceLabel: "Narxi (so'm)",
    negotiableLabel: "Kelishish mumkin",
    descLabel: "Tavsif",
    saveAdBtn: "Saqlash",
    mobHome: "Asosiy",
    mobLiked: "Layk",
    sumWord: "so'm",
    negoYes: "Kelishish mumkin",
    emptyTitle: "Hozircha hech narsa yo'q",
    emptyDesc: "Hozircha platformada e'lonlar mavjud emas. Birinchi e'lonni qo'shish uchun quyidagi tugmani bosing.",
    addFirstAd: "Birinchi e'lonni qo'shish",
    notFoundTitle: "Bunday buyum topilmadi",
    notFoundDesc: "Tanlangan qidiruv yoki filtrlar bo'yicha mos e'lon topilmadi.",
    revealPhone: "Telefon raqamni ko'rish",
    qaTitle: "Sotuvchiga xabar",
    qaPlaceholder: "Savol yoki narx taklifini yozing...",
    qaSend: "Yuborish",
    editBtn: "Tahrirlash",
    deleteBtn: "O'chirish"
  },
  ru: {
    catalog: "Каталог",
    searchPlaceholder: "Что вы ищете? (например: велосипед, холодильник...)",
    findBtn: "Найти",
    popularQueries: "Популярные запросы",
    all30Cats: "30 основных разделов",
    profile: "Профиль",
    guest: "Гость",
    openProfilePage: "Личная страница и фото",
    editMyAds: "Редактировать объявления",
    postAd: "Подать объявление",
    likedAds: "Понравившиеся объявления",
    adminLogin: "Вход как администратор",
    signIn: "Войти / Регистрация",
    signOut: "Выйти",
    allCatsTitle: "Все разделы",
    allCatsSub: "30 основных категорий и подразделов",
    heroTitle: "Находите нужное быстро, продавайте своё легко.",
    heroDesc: "Одно фото, понятная цена, прямой звонок и удобный поиск.",
    aboutSiteBtn: "О сайте",
    statCats: "Разделов",
    statAds: "Объявлений",
    statUsers: "Пользователей",
    showAll: "Показать все",
    feedTitle: "Лента объявлений",
    likedFeedTitle: "Понравившиеся объявления",
    minPrice: "Цена от",
    maxPrice: "Цена до",
    allConditions: "Любое состояние",
    condNew: "Новое",
    condIdeal: "Идеальное",
    condUsed: "Б/у",
    allRegions: "Все регионы",
    sortNew: "Сначала новые",
    sortCheap: "Сначала дешёвые",
    sortExpensive: "Сначала дорогие",
    resetFilters: "Сбросить",
    aboutBadge: "О платформе",
    aboutTitle: "Для чего создан OsonTop.com и как им пользоваться?",
    aboutPurpose: "OsonTop.com — это современная доска объявлений, созданная для того, чтобы люди могли быстро и удобно продавать новые или б/у вещи без посредников и находить нужное по цене, региону и разделу.",
    howFindTitle: "Как быстро найти товар?",
    howFindDesc: "Введите название в строку поиска, выберите один из 30 разделов или отфильтруйте по цене, состоянию и региону.",
    howPostTitle: "Как разместить объявление?",
    howPostDesc: "Нажмите «Подать объявление», укажите название, загрузите одно подходящее фото, цену и номер телефона.",
    howConnectTitle: "Как связаться и сохранить?",
    howConnectDesc: "Ставьте лайки понравившимся объявлениям, звоните продавцу напрямую или отправьте вопрос в чате объявления.",
    signInTab: "Вход",
    signUpTab: "Регистрация",
    phoneLabel: "Номер телефона",
    passwordLabel: "Пароль",
    nameLabel: "Ваше имя",
    signInBtn: "Войти",
    signUpBtn: "Зарегистрироваться",
    accTabProfile: "Личные данные и фото",
    accTabAds: "Редактировать объявления",
    logoutBtn: "Выйти",
    avatarPhotoLabel: "Фото профиля (личное фото)",
    saveProfileBtn: "Сохранить профиль",
    adminGateTitle: "Вход администратора",
    adminGateSub: "Доступ только по паролю администратора.",
    enterAdminBtn: "Войти в админ-панель",
    adminPanelTitle: "Панель администратора",
    adminPanelSub: "Статистика сайта и контроль объявлений",
    exitAdminBtn: "Выйти из админки",
    adminTotalUsers: "Зарегистрировано пользователей",
    adminActiveVisits: "Посещений сайта",
    adminTotalAds: "Всего объявлений",
    adminTotalLikes: "Всего лайков",
    adminUsersListTitle: "Список пользователей",
    adminAdsListTitle: "Все объявления",
    postModalTitle: "Новое объявление",
    editAdModalTitle: "Редактировать объявление",
    adTitleLabel: "Название товара",
    adSingleImageLabel: "Фото (только 1 фото)",
    chooseOnePhoto: "Нажмите, чтобы выбрать 1 фото",
    photoCheckHint: "Проверяется соответствие фото и названия",
    catLabel: "Раздел",
    optionalCat: "Не выбран (необязательно)",
    subcatLabel: "Подраздел",
    condLabel: "Состояние",
    regionLabel: "Регион",
    priceLabel: "Цена (сум)",
    negotiableLabel: "Торг уместен",
    descLabel: "Описание",
    saveAdBtn: "Сохранить",
    mobHome: "Главная",
    mobLiked: "Лайки",
    sumWord: "сум",
    negoYes: "Торг уместен",
    emptyTitle: "Пока ничего нет",
    emptyDesc: "На платформе пока нет объявлений. Нажмите кнопку ниже, чтобы добавить первое.",
    addFirstAd: "Добавить первое объявление",
    notFoundTitle: "Ничего не найдено",
    notFoundDesc: "По выбранным фильтрам или запросу объявлений не найдено.",
    revealPhone: "Показать номер телефона",
    qaTitle: "Сообщение продавцу",
    qaPlaceholder: "Напишите вопрос или предложение...",
    qaSend: "Отправить",
    editBtn: "Изменить",
    deleteBtn: "Удалить"
  }
};

const POPULAR_QUERIES = ["Velosiped", "Muzlatkich", "iPhone", "Noutbuk", "Kvartira ijara", "Konditsioner", "Divan", "Avtomobil"];

const OBJECT_GROUPS = [
  { keys: ["muzlatkich", "muzlatgich", "xolodilnik", "fridge", "refrigerator", "холодильник"], labels: ["refrigerator", "icebox", "washer", "microwave", "oven", "dishwasher"] },
  { keys: ["kir yuvish", "stiral", "washer", "washing", "стиральн"], labels: ["washer", "washing machine", "dishwasher", "refrigerator"] },
  { keys: ["telefon", "iphone", "ayfon", "samsung", "redmi", "xiaomi", "smartfon", "phone", "телефон", "смартфон"], labels: ["cellular telephone", "mobile phone", "ipod", "hand-held computer", "screen"] },
  { keys: ["noutbuk", "kompyuter", "macbook", "laptop", "pc", "monitor", "ноутбук", "компьютер"], labels: ["laptop", "notebook", "desktop computer", "monitor", "screen", "keyboard", "mouse"] },
  { keys: ["mashina", "avto", "gentra", "cobalt", "malibu", "nexia", "damas", "matiz", "car", "машина", "авто"], labels: ["sports car", "convertible", "minivan", "jeep", "limousine", "cab", "racer", "pickup", "car wheel"] },
  { keys: ["velosiped", "velik", "bicycle", "bike", "велосипед"], labels: ["mountain bike", "bicycle-built-for-two", "tricycle", "moped", "motor scooter"] },
  { keys: ["televizor", "tv", "smart tv", "телевизор"], labels: ["television", "monitor", "screen", "home theater"] },
  { keys: ["divan", "kreslo", "mebel", "stul", "stol", "sofa", "chair", "table", "диван", "кресло", "мебель", "стол", "стул"], labels: ["studio couch", "sofa", "armchair", "rocking chair", "folding chair", "dining table", "desk", "wardrobe"] }
];

let LISTINGS = JSON.parse(localStorage.getItem("osontop_listings") || "[]");
let USERS = JSON.parse(localStorage.getItem("osontop_users") || "[]");
let CURRENT_USER = JSON.parse(localStorage.getItem("osontop_current_user") || "null");
let FAVORITES = JSON.parse(localStorage.getItem("osontop_favorites") || "[]");
let SITE_VISITS = Number(localStorage.getItem("osontop_visits") || "0") + 1;
localStorage.setItem("osontop_visits", String(SITE_VISITS));

let LANG = localStorage.getItem("osontop_lang") || "uz";
let DARK_MODE = localStorage.getItem("osontop_dark") === "1";
let ADMIN_UNLOCKED = false;

let selectedCatId = null;
let selectedSub = null;
let showOnlyFavs = false;
let editingAdId = null;
let activeCatalogCat = CATEGORIES[0];
let selectedSingleImage = null;
let tempProfileAvatar = null;
let imageMismatchError = false;
let mobilenetModel = null;

if (window.mobilenet) {
  mobilenet.load().then(m => { mobilenetModel = m; }).catch(() => {});
}

// Minglik, o'n minglik, yuz minglik, milliardgacha joy tashlab formatlash
function formatMoney(num) {
  const n = Number(num) || 0;
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function t(key) {
  return (I18N[LANG] && I18N[LANG][key]) || I18N.uz[key] || key;
}

document.addEventListener("DOMContentLoaded", () => {
  applyDarkMode(DARK_MODE);
  applyLanguage(LANG);
  lucide.createIcons();
  updateUserUI();
  updateFavBadge();
  updateLiveCounters();
  initSearchDropdown();
  initCatalogModal();
  initPostForm();
  renderListings();

  document.getElementById("adTitle").addEventListener("input", () => {
    if (selectedSingleImage) validateSingleImageAgainstTitle();
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#profileMenuWrap")) closeProfileMenu();
    if (!e.target.closest("#searchWrapper")) document.getElementById("searchDropdown").classList.remove("open");
  });
});

function toggleDarkMode() {
  DARK_MODE = !DARK_MODE;
  localStorage.setItem("osontop_dark", DARK_MODE ? "1" : "0");
  applyDarkMode(DARK_MODE);
}

function applyDarkMode(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.setAttribute("data-lucide", isDark ? "sun" : "moon");
    lucide.createIcons();
  }
}

function toggleLanguage() {
  LANG = LANG === "uz" ? "ru" : "uz";
  localStorage.setItem("osontop_lang", LANG);
  applyLanguage(LANG);
  initSearchDropdown();
  initCatalogModal();
  updateUserUI();
  renderListings();
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.getElementById("langLabel").textContent = lang === "uz" ? "RU" : "UZ";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (I18N[lang][k]) el.textContent = I18N[lang][k];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (I18N[lang][k]) el.placeholder = I18N[lang][k];
  });
}

function showToast(msg) {
  const box = document.getElementById("toastBox");
  box.textContent = msg;
  box.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => box.classList.remove("show"), 2400);
}

function updateLiveCounters() {
  document.getElementById("liveAdsCount").textContent = LISTINGS.length;
  document.getElementById("liveUsersCount").textContent = USERS.length;
}

function normalizeText(str) {
  const map = {
    "а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"j","з":"z","и":"i","й":"y",
    "к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f",
    "х":"x","ч":"ch","ш":"sh","ъ":"","ы":"i","ь":"","э":"e","ю":"yu","я":"ya",
    "ў":"o","қ":"q","ғ":"g","ҳ":"h","muzlatgich":"muzlatkich","xolodilnik":"muzlatkich","ayfon":"iphone"
  };
  let s = (str || "").toLowerCase().trim();
  s = s.replace(/[а-яёўқғҳ]/g, ch => map[ch] ?? ch);
  Object.keys(map).forEach(k => {
    if (k.length > 1) s = s.replaceAll(k, map[k]);
  });
  return s;
}

function compressSingleImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => resolve(e.target.result);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function getCatTitle(cat) {
  return LANG === "ru" ? (cat.ruName || cat.name) : cat.name;
}

// Search Dropdown
function initSearchDropdown() {
  document.getElementById("popularChips").innerHTML = POPULAR_QUERIES
    .map(q => `<span class="chip" onclick="quickSearch('${q.replace(/'/g, "\\'")}')">${q}</span>`).join("");

  document.getElementById("quickCatsGrid").innerHTML = CATEGORIES.map(cat => `
    <div class="quick-cat-item" onclick="selectCategory(${cat.id})">
      <img src="${cat.img}" alt="${getCatTitle(cat)}" loading="lazy" />
      <span>${cat.id}. ${getCatTitle(cat)}</span>
    </div>
  `).join("");

  const input = document.getElementById("searchInput");
  const dropdown = document.getElementById("searchDropdown");
  input.onfocus = () => dropdown.classList.add("open");
  input.oninput = () => {
    document.getElementById("clearSearchBtn").style.display = input.value ? "grid" : "none";
    renderListings();
  };
}

// Katalog
function initCatalogModal() {
  document.getElementById("catalogSidebar").innerHTML = CATEGORIES.map(cat => `
    <div class="cat-side-item ${cat.id === activeCatalogCat.id ? 'active' : ''}" id="side-cat-${cat.id}" onmouseenter="previewCatalogCat(${cat.id})" onclick="selectCategory(${cat.id})">
      <img src="${cat.img}" alt="${getCatTitle(cat)}" />
      <span>${getCatTitle(cat)}</span>
      <i data-lucide="chevron-right" style="width:16px;height:16px;opacity:0.5;"></i>
    </div>
  `).join("");
  previewCatalogCat(activeCatalogCat.id);
}

function previewCatalogCat(catId) {
  activeCatalogCat = CATEGORIES.find(c => c.id === catId);
  document.querySelectorAll(".cat-side-item").forEach(el => el.classList.remove("active"));
  const activeEl = document.getElementById(`side-cat-${catId}`);
  if (activeEl) activeEl.classList.add("active");

  document.getElementById("catalogContent").innerHTML = `
    <div class="cat-banner">
      <img src="${activeCatalogCat.img}" alt="${getCatTitle(activeCatalogCat)}" />
      <div>
        <h2>${getCatTitle(activeCatalogCat)}</h2>
        <button class="chip" style="margin-top:10px;font-weight:700;" onclick="selectCategory(${activeCatalogCat.id})">${getCatTitle(activeCatalogCat)} →</button>
      </div>
    </div>
    <div class="subcat-grid">
      ${activeCatalogCat.subs.map(sub => `
        <div class="subcat-card" onclick="selectCategory(${activeCatalogCat.id}, '${sub.replace(/'/g, "\\'")}')">
          <span>${sub}</span>
          <i data-lucide="arrow-up-right" style="width:16px;height:16px;color:var(--text-muted);"></i>
        </div>
      `).join("")}
    </div>
  `;
  lucide.createIcons();
}

function selectCategory(catId, sub = null) {
  selectedCatId = catId;
  selectedSub = sub;
  showOnlyFavs = false;
  document.getElementById("searchDropdown").classList.remove("open");
  document.getElementById("catalogOverlay").classList.remove("open");

  const cat = CATEGORIES.find(c => c.id === catId);
  document.getElementById("activeCategoryBar").style.display = "block";
  document.getElementById("catBreadcrumb").textContent = `OsonTop.com / ${getCatTitle(cat)}` + (sub ? ` / ${sub}` : "");
  document.getElementById("activeCatTitle").textContent = sub ? `${getCatTitle(cat)} — ${sub}` : getCatTitle(cat);

  document.getElementById("subcatPills").innerHTML = `
    <button class="sub-pill ${!sub ? 'active' : ''}" onclick="selectCategory(${cat.id}, null)">${t("showAll")}</button>
    ${cat.subs.map(s => `<button class="sub-pill ${sub === s ? 'active' : ''}" onclick="selectCategory(${cat.id}, '${s.replace(/'/g, "\\'")}')">${s}</button>`).join("")}
  `;
  renderListings();
}

function resetHome(e) {
  if (e) e.preventDefault();
  selectedCatId = null;
  selectedSub = null;
  showOnlyFavs = false;
  document.getElementById("searchInput").value = "";
  document.getElementById("minPriceFilter").value = "";
  document.getElementById("maxPriceFilter").value = "";
  document.getElementById("conditionFilter").value = "all";
  document.getElementById("regionFilter").value = "all";
  document.getElementById("sortFilter").value = "new";
  document.getElementById("clearSearchBtn").style.display = "none";
  document.getElementById("activeCategoryBar").style.display = "none";
  document.getElementById("feedHeading").textContent = t("feedTitle");
  renderListings();
}

function quickSearch(text) {
  document.getElementById("searchInput").value = text;
  document.getElementById("clearSearchBtn").style.display = "grid";
  document.getElementById("searchDropdown").classList.remove("open");
  renderListings();
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("clearSearchBtn").style.display = "none";
  renderListings();
}

function applySearch() {
  document.getElementById("searchDropdown").classList.remove("open");
  renderListings();
}

// E'lonlar lentasi
function renderListings() {
  const rawQuery = document.getElementById("searchInput").value.trim();
  const query = normalizeText(rawQuery);
  const region = document.getElementById("regionFilter").value;
  const condition = document.getElementById("conditionFilter").value;
  const sort = document.getElementById("sortFilter").value;
  const minP = Number(document.getElementById("minPriceFilter").value) || 0;
  const maxP = Number(document.getElementById("maxPriceFilter").value) || Infinity;

  const grid = document.getElementById("listingsGrid");
  const counter = document.getElementById("listingsCounter");
  updateLiveCounters();

  if (LISTINGS.length === 0 && !query && !selectedCatId && !showOnlyFavs) {
    counter.textContent = "0";
    grid.innerHTML = `
      <div class="empty-state-box">
        <div class="empty-icon-ring"><i data-lucide="package-open" style="width:28px;height:28px;"></i></div>
        <h3>${t("emptyTitle")}</h3>
        <p>${t("emptyDesc")}</p>
        <button type="button" class="hero-primary-btn" style="margin:0 auto;" onclick="openPostModal()">
          <i data-lucide="plus"></i> ${t("addFirstAd")}
        </button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  let filtered = LISTINGS.filter(item => {
    if (showOnlyFavs && !FAVORITES.includes(item.id)) return false;
    if (selectedCatId && item.catId !== selectedCatId) return false;
    if (selectedSub && item.sub !== selectedSub) return false;
    if (region !== "all" && item.region !== region) return false;
    if (condition !== "all" && (item.condition || "Ishlatilgan") !== condition) return false;
    if (item.price < minP || item.price > maxP) return false;
    if (query) {
      const catObj = item.catId ? CATEGORIES.find(c => c.id === item.catId) : null;
      const hay = normalizeText(`${item.title} ${item.sub || ""} ${catObj ? `${catObj.name} ${catObj.ruName}` : ""} ${item.desc || ""}`);
      return hay.includes(query);
    }
    return true;
  });

  if (sort === "cheap") filtered.sort((a, b) => a.price - b.price);
  if (sort === "expensive") filtered.sort((a, b) => b.price - a.price);

  counter.textContent = String(filtered.length);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state-box">
        <div class="empty-icon-ring"><i data-lucide="search-x" style="width:28px;height:28px;"></i></div>
        <h3>${t("notFoundTitle")}</h3>
        <p>${t("notFoundDesc")}</p>
        <button type="button" class="reset-filter-btn" style="margin:0 auto;" onclick="resetHome()">${t("resetFilters")}</button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const isLiked = FAVORITES.includes(item.id);
    const coverImg = item.img || (item.images && item.images[0]);
    return `
      <article class="ad-card" onclick="openDetail(${item.id})">
        <div class="ad-img-wrap">
          <img src="${coverImg}" alt="${item.title}" />
          <span class="ad-cat-tag">${item.sub || "Umumiy"}</span>
          <button type="button" class="like-circle-btn" onclick="toggleLike(event, ${item.id})" title="Layk">
            <i data-lucide="heart" style="width:16px;height:16px;${isLiked ? 'fill:#EF4444;color:#EF4444;' : ''}"></i>
          </button>
        </div>
        <div class="ad-body">
          <div class="price-row">
            <div class="ad-price">${formatMoney(item.price)} ${t("sumWord")}</div>
            <span class="condition-pill">${item.condition || "Ishlatilgan"}</span>
          </div>
          ${item.negotiable !== false ? `<div class="nego-text">${t("negoYes")}</div>` : ""}
          <div class="ad-title">${item.title}</div>
          <div class="ad-meta">
            <span>${item.region}</span>
            <span>${item.date}</span>
          </div>
        </div>
      </article>
    `;
  }).join("");
  lucide.createIcons();
}

function toggleLike(e, id) {
  e.stopPropagation();
  FAVORITES = FAVORITES.includes(id) ? FAVORITES.filter(f => f !== id) : [...FAVORITES, id];
  localStorage.setItem("osontop_favorites", JSON.stringify(FAVORITES));
  updateFavBadge();
  renderListings();
}

function updateFavBadge() {
  document.getElementById("favCount").textContent = FAVORITES.length;
}

function toggleFavoritesView() {
  showOnlyFavs = !showOnlyFavs;
  document.getElementById("feedHeading").textContent = showOnlyFavs ? t("likedFeedTitle") : t("feedTitle");
  renderListings();
}

// E'lon ichini ochish
function openDetail(id) {
  const item = LISTINGS.find(i => i.id === id);
  if (!item) return;
  const coverImg = item.img || (item.images && item.images[0]);
  const catObj = item.catId ? CATEGORIES.find(c => c.id === item.catId) : null;
  const catLabel = catObj ? getCatTitle(catObj) : t("optionalCat");
  const messages = item.messages || [];

  document.getElementById("detailContent").innerHTML = `
    <button class="modal-close" type="button" onclick="closeModal('detailModal')"><i data-lucide="x"></i></button>
    <div class="detail-grid">
      <div>
        <img src="${coverImg}" class="gallery-main" alt="${item.title}" />
      </div>
      <div>
        <span class="hero-badge">${catLabel} • ${item.sub || "Umumiy"}</span>
        <h2 style="font-size:22px;font-weight:800;margin-bottom:8px;">${item.title}</h2>
        <div style="font-size:24px;font-weight:800;color:var(--primary);margin-bottom:12px;">${formatMoney(item.price)} ${t("sumWord")}</div>
        <p style="color:var(--text-muted);font-size:14px;line-height:1.65;margin-bottom:14px;">${item.desc}</p>
        <div style="font-size:13px;color:var(--text-muted);background:var(--surface-card);border:1px solid var(--border);padding:13px;border-radius:14px;display:flex;flex-direction:column;gap:4px;">
          <div><strong>${t("condLabel")}:</strong> ${item.condition || "Ishlatilgan"}</div>
          <div><strong>${t("negotiableLabel")}:</strong> ${item.negotiable !== false ? t("negoYes") : "-"}</div>
          <div><strong>${t("regionLabel")}:</strong> ${item.region}</div>
          <div><strong>${t("nameLabel")}:</strong> ${item.author || t("guest")}</div>
        </div>
        <button type="button" class="phone-reveal-btn" onclick="revealPhone('${item.phone.replace(/'/g, "\\'")}', this)">${t("revealPhone")}</button>
      </div>
    </div>

    <div class="qa-section">
      <h3>${t("qaTitle")}</h3>
      <form class="qa-form" onsubmit="sendAdMessage(event, ${item.id})">
        <input type="text" id="qaInput" placeholder="${t("qaPlaceholder")}" required />
        <button type="submit" class="qa-send-btn">${t("qaSend")}</button>
      </form>
      <div class="qa-list" id="qaList">${renderMessagesHtml(messages)}</div>
    </div>
  `;
  document.getElementById("detailModal").classList.add("open");
  lucide.createIcons();
}

function renderMessagesHtml(messages) {
  if (!messages || !messages.length) return `<p class="muted-sm">-</p>`;
  return messages.map(m => `
    <div class="qa-item">
      <div class="qa-meta"><strong>${m.sender}</strong><span>${m.time}</span></div>
      <div class="qa-text">${m.text}</div>
    </div>
  `).join("");
}

function sendAdMessage(e, adId) {
  e.preventDefault();
  const input = document.getElementById("qaInput");
  const text = input.value.trim();
  if (!text) return;
  const ad = LISTINGS.find(x => x.id === adId);
  if (!ad) return;
  if (!ad.messages) ad.messages = [];
  ad.messages.unshift({
    id: Date.now(),
    sender: CURRENT_USER ? CURRENT_USER.name : t("guest"),
    text,
    time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" })
  });
  localStorage.setItem("osontop_listings", JSON.stringify(LISTINGS));
  input.value = "";
  document.getElementById("qaList").innerHTML = renderMessagesHtml(ad.messages);
}

function revealPhone(phone, btn) {
  btn.textContent = `${phone} ✓`;
  if (navigator.clipboard) navigator.clipboard.writeText(phone).catch(() => {});
  showToast(phone);
}

// Odamcha menyusi va Profil sahifasi
function toggleProfileMenu() {
  document.getElementById("profileDropdown").classList.toggle("open");
}

function closeProfileMenu() {
  document.getElementById("profileDropdown").classList.remove("open");
}

function updateUserUI() {
  const avatarBox = document.getElementById("headerAvatarBox");
  const nameEl = document.getElementById("userLabel");
  const subEl = document.getElementById("userSubLabel");
  const ddHead = document.getElementById("profileDropdownHead");
  const authBtnText = document.getElementById("authActionMenuText");

  if (CURRENT_USER) {
    nameEl.textContent = CURRENT_USER.name;
    subEl.textContent = CURRENT_USER.phone;
    authBtnText.textContent = t("signOut");
    if (CURRENT_USER.avatar) {
      avatarBox.innerHTML = `<img src="${CURRENT_USER.avatar}" alt="${CURRENT_USER.name}" />`;
    } else {
      avatarBox.innerHTML = `<i data-lucide="user"></i>`;
    }
    ddHead.innerHTML = `<strong>${CURRENT_USER.name}</strong><div class="muted-sm">${CURRENT_USER.phone}</div>`;
    const phoneInp = document.getElementById("adPhone");
    if (phoneInp && !phoneInp.value) phoneInp.value = CURRENT_USER.phone;
  } else {
    nameEl.textContent = t("profile");
    subEl.textContent = t("guest");
    authBtnText.textContent = t("signIn");
    avatarBox.innerHTML = `<i data-lucide="user"></i>`;
    ddHead.innerHTML = `<strong>${t("guest")}</strong><div class="muted-sm">${t("signIn")}</div>`;
  }
  lucide.createIcons();
}

function handleAuthMenuClick() {
  closeProfileMenu();
  if (CURRENT_USER) {
    logoutUser();
  } else {
    openAuthModal("signin");
  }
}

function openAuthModal(tab = "signin") {
  document.getElementById("authAlert").style.display = "none";
  switchAuthTab(tab);
  document.getElementById("authModal").classList.add("open");
}

function switchAuthTab(tab) {
  document.getElementById("authAlert").style.display = "none";
  document.getElementById("tabSignIn").classList.toggle("active", tab === "signin");
  document.getElementById("tabSignUp").classList.toggle("active", tab === "signup");
  document.getElementById("signInForm").style.display = tab === "signin" ? "flex" : "none";
  document.getElementById("signUpForm").style.display = tab === "signup" ? "flex" : "none";
}

function showAuthAlert(msg, isError = true) {
  const el = document.getElementById("authAlert");
  el.textContent = msg;
  el.className = "form-alert " + (isError ? "error" : "success");
  el.style.display = "block";
}

function normalizePhone(p) { return p.replace(/\D/g, ""); }

function handleSignUp(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const password = document.getElementById("regPassword").value;
  if (USERS.some(u => normalizePhone(u.phone) === normalizePhone(phone))) {
    showAuthAlert("Bu raqam mavjud");
    return;
  }
  const newUser = { id: Date.now(), name, phone, password, avatar: null };
  USERS.push(newUser);
  localStorage.setItem("osontop_users", JSON.stringify(USERS));
  CURRENT_USER = newUser;
  localStorage.setItem("osontop_current_user", JSON.stringify(CURRENT_USER));
  updateUserUI();
  updateLiveCounters();
  closeModal("authModal");
  showToast(name);
}

function handleSignIn(e) {
  e.preventDefault();
  const phone = document.getElementById("loginPhone").value.trim();
  const password = document.getElementById("loginPassword").value;
  const found = USERS.find(u => normalizePhone(u.phone) === normalizePhone(phone) && u.password === password);
  if (!found) {
    showAuthAlert("Telefon yoki parol xato");
    return;
  }
  CURRENT_USER = found;
  localStorage.setItem("osontop_current_user", JSON.stringify(CURRENT_USER));
  updateUserUI();
  closeModal("authModal");
  showToast(found.name);
}

function logoutUser() {
  CURRENT_USER = null;
  localStorage.removeItem("osontop_current_user");
  updateUserUI();
  closeModal("accountModal");
}

function openAccountModal(defaultTab = "profile") {
  closeProfileMenu();
  if (!CURRENT_USER) {
    openAuthModal("signin");
    return;
  }

  document.getElementById("accountDisplayName").textContent = CURRENT_USER.name;
  document.getElementById("accountDisplayPhone").textContent = CURRENT_USER.phone;
  document.getElementById("editProfileName").value = CURRENT_USER.name;
  document.getElementById("editProfilePhone").value = CURRENT_USER.phone;

  tempProfileAvatar = CURRENT_USER.avatar || null;
  const bigAv = document.getElementById("accountBigAvatar");
  const prevImg = document.getElementById("profilePhotoPreview");

  if (tempProfileAvatar) {
    bigAv.innerHTML = `<img src="${tempProfileAvatar}" alt="${CURRENT_USER.name}" />`;
    prevImg.src = tempProfileAvatar;
    prevImg.style.display = "block";
  } else {
    bigAv.innerHTML = `<i data-lucide="user"></i>`;
    prevImg.style.display = "none";
  }

  switchAccountTab(defaultTab);
  document.getElementById("accountModal").classList.add("open");
  lucide.createIcons();
}

function switchAccountTab(tab) {
  document.getElementById("accTabProfile").classList.toggle("active", tab === "profile");
  document.getElementById("accTabAds").classList.toggle("active", tab === "myads");
  document.getElementById("accountProfilePane").style.display = tab === "profile" ? "block" : "none";
  document.getElementById("accountAdsPane").style.display = tab === "myads" ? "block" : "none";
  if (tab === "myads") renderMyListingsInAccount();
}

async function handleProfileAvatarSelected(e) {
  const file = e.target.files[0];
  if (!file) return;
  tempProfileAvatar = await compressSingleImage(file);
  const prevImg = document.getElementById("profilePhotoPreview");
  prevImg.src = tempProfileAvatar;
  prevImg.style.display = "block";
}

function handleSaveProfile(e) {
  e.preventDefault();
  if (!CURRENT_USER) return;
  const name = document.getElementById("editProfileName").value.trim();
  const phone = document.getElementById("editProfilePhone").value.trim();
  CURRENT_USER = { ...CURRENT_USER, name, phone, avatar: tempProfileAvatar };
  USERS = USERS.map(u => u.id === CURRENT_USER.id ? CURRENT_USER : u);
  localStorage.setItem("osontop_current_user", JSON.stringify(CURRENT_USER));
  localStorage.setItem("osontop_users", JSON.stringify(USERS));
  updateUserUI();
  openAccountModal("profile");
  showToast("✓");
}

function renderMyListingsInAccount() {
  const box = document.getElementById("myListingsBox");
  const mine = LISTINGS.filter(ad =>
    (CURRENT_USER && ad.ownerId === CURRENT_USER.id) ||
    (!ad.ownerId && CURRENT_USER && normalizePhone(ad.phone) === normalizePhone(CURRENT_USER.phone))
  );
  if (!mine.length) {
    box.innerHTML = `<p class="muted-sm">${t("emptyTitle")}</p>`;
    return;
  }
  box.innerHTML = mine.map(ad => `
    <div class="my-ad-row">
      <div>
        <div style="font-size:13.5px;font-weight:700;">${ad.title}</div>
        <div class="muted-sm">${formatMoney(ad.price)} ${t("sumWord")} • ${ad.region}</div>
      </div>
      <div class="my-ad-actions">
        <button type="button" class="mini-btn" onclick="editAd(${ad.id})">${t("editBtn")}</button>
        <button type="button" class="mini-btn del" onclick="deleteAd(${ad.id})">${t("deleteBtn")}</button>
      </div>
    </div>
  `).join("");
}

function editAd(id) {
  const ad = LISTINGS.find(x => x.id === id);
  if (!ad) return;
  closeModal("accountModal");
  editingAdId = ad.id;
  document.getElementById("postModalTitle").textContent = t("editAdModalTitle");
  document.getElementById("adTitle").value = ad.title;
  document.getElementById("adPrice").value = ad.price;
  document.getElementById("adCondition").value = ad.condition || "Ishlatilgan";
  document.getElementById("adNegotiable").checked = ad.negotiable !== false;
  document.getElementById("adRegion").value = ad.region;
  document.getElementById("adPhone").value = ad.phone;
  document.getElementById("adDesc").value = ad.desc || "";
  document.getElementById("adCategory").value = ad.catId || "";
  updatePostSubcats();
  if (ad.sub) document.getElementById("adSubcategory").value = ad.sub;

  selectedSingleImage = { dataUrl: ad.img, fileName: "saved_image.jpg" };
  renderSinglePreview();
  validateSingleImageAgainstTitle();
  document.getElementById("postModal").classList.add("open");
}

async function deleteAd(id) {
  LISTINGS = LISTINGS.filter(x => x.id !== id);
  localStorage.setItem("osontop_listings", JSON.stringify(LISTINGS));
  await deleteListingApi(id);
  renderMyListingsInAccount();
  renderListings();
  if (ADMIN_UNLOCKED) renderAdminPanelContent();
}

// Yashirin Admin kirish (faqat parol: bekk1204)
function openAdminGate() {
  closeProfileMenu();
  if (ADMIN_UNLOCKED) {
    openAdminPanel();
    return;
  }
  document.getElementById("adminPassInput").value = "";
  document.getElementById("adminGateAlert").style.display = "none";
  document.getElementById("adminGateModal").classList.add("open");
}

function verifyAdminPassword(e) {
  e.preventDefault();
  const pass = document.getElementById("adminPassInput").value;
  if (pass !== ADMIN_SECRET) {
    document.getElementById("adminGateAlert").textContent = "Parol noto'g'ri";
    document.getElementById("adminGateAlert").style.display = "block";
    return;
  }
  ADMIN_UNLOCKED = true;
  closeModal("adminGateModal");
  openAdminPanel();
}

function openAdminPanel() {
  renderAdminPanelContent();
  document.getElementById("adminPanelModal").classList.add("open");
}

function exitAdminMode() {
  ADMIN_UNLOCKED = false;
  closeModal("adminPanelModal");
}

function renderAdminPanelContent() {
  document.getElementById("admTotalUsers").textContent = USERS.length;
  document.getElementById("admTotalVisits").textContent = SITE_VISITS;
  document.getElementById("admTotalAds").textContent = LISTINGS.length;
  document.getElementById("admTotalLikes").textContent = FAVORITES.length;

  const usersBox = document.getElementById("adminUsersList");
  if (!USERS.length) {
    usersBox.innerHTML = `<p class="muted-sm">-</p>`;
  } else {
    usersBox.innerHTML = USERS.map(u => `
      <div class="my-ad-row">
        <div><strong>${u.name}</strong> <span class="muted-sm">(${u.phone})</span></div>
      </div>
    `).join("");
  }

  const adsBox = document.getElementById("adminAdsList");
  if (!LISTINGS.length) {
    adsBox.innerHTML = `<p class="muted-sm">-</p>`;
  } else {
    adsBox.innerHTML = LISTINGS.map(ad => `
      <div class="my-ad-row">
        <div>
          <strong>${ad.title}</strong>
          <div class="muted-sm">${formatMoney(ad.price)} ${t("sumWord")} • ${ad.region} • ${ad.phone}</div>
        </div>
        <button type="button" class="mini-btn del" onclick="deleteAd(${ad.id})">${t("deleteBtn")}</button>
      </div>
    `).join("");
  }
}

// E'lon qo'shish (1 ta rasm)
function initPostForm() {
  const catSelect = document.getElementById("adCategory");
  catSelect.innerHTML = `<option value="">${t("optionalCat")}</option>` +
    CATEGORIES.map(c => `<option value="${c.id}">${c.id}. ${getCatTitle(c)}</option>`).join("");
}

function updatePostSubcats() {
  const val = document.getElementById("adCategory").value;
  const subSelect = document.getElementById("adSubcategory");
  if (!val) {
    subSelect.innerHTML = `<option value="Umumiy">Umumiy</option>`;
    return;
  }
  const cat = CATEGORIES.find(c => c.id === Number(val));
  subSelect.innerHTML = cat.subs.map(s => `<option value="${s}">${s}</option>`).join("");
}

function openPostModal() {
  closeProfileMenu();
  editingAdId = null;
  document.getElementById("postModalTitle").textContent = t("postModalTitle");
  selectedSingleImage = null;
  imageMismatchError = false;
  document.getElementById("submitAdBtn").disabled = false;
  document.getElementById("imageValidationMsg").style.display = "none";
  renderSinglePreview();
  if (CURRENT_USER) document.getElementById("adPhone").value = CURRENT_USER.phone;
  document.getElementById("postModal").classList.add("open");
}

async function handleSingleImageSelected(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const compressedUrl = await compressSingleImage(file);
  selectedSingleImage = { dataUrl: compressedUrl, fileName: file.name.toLowerCase() };
  renderSinglePreview();
  await validateSingleImageAgainstTitle();
  event.target.value = "";
}

function removeSingleImage() {
  selectedSingleImage = null;
  imageMismatchError = false;
  document.getElementById("imageValidationMsg").style.display = "none";
  document.getElementById("submitAdBtn").disabled = false;
  renderSinglePreview();
}

function renderSinglePreview() {
  const box = document.getElementById("uploadPreviews");
  if (!selectedSingleImage) {
    box.innerHTML = "";
    return;
  }
  box.innerHTML = `
    <div class="preview-thumb">
      <img src="${selectedSingleImage.dataUrl}" alt="Rasm" />
      <button type="button" class="preview-remove" onclick="removeSingleImage()">×</button>
    </div>
  `;
}

async function validateSingleImageAgainstTitle() {
  const title = normalizeText(document.getElementById("adTitle").value);
  const msgEl = document.getElementById("imageValidationMsg");
  const submitBtn = document.getElementById("submitAdBtn");

  if (!selectedSingleImage || !title) {
    msgEl.style.display = "none";
    imageMismatchError = false;
    submitBtn.disabled = false;
    return;
  }

  const expectedGroup = OBJECT_GROUPS.find(g => g.keys.some(k => title.includes(normalizeText(k))));
  if (!expectedGroup) {
    msgEl.style.display = "none";
    imageMismatchError = false;
    submitBtn.disabled = false;
    return;
  }

  let mismatch = false;
  for (const otherGroup of OBJECT_GROUPS) {
    if (otherGroup !== expectedGroup && otherGroup.keys.some(k => selectedSingleImage.fileName.includes(normalizeText(k)))) {
      mismatch = true;
      break;
    }
  }

  if (!mismatch && mobilenetModel) {
    const tempImg = new Image();
    tempImg.src = selectedSingleImage.dataUrl;
    await new Promise(resolve => {
      if (tempImg.complete) resolve();
      else { tempImg.onload = resolve; tempImg.onerror = resolve; }
    });

    try {
      const preds = await mobilenetModel.classify(tempImg);
      if (preds && preds.length > 0) {
        const predText = preds.map(p => p.className.toLowerCase()).join(", ");
        const matchedExpected = expectedGroup.labels.some(lbl => predText.includes(lbl));
        const matchedOther = OBJECT_GROUPS.find(g => g !== expectedGroup && g.labels.some(lbl => predText.includes(lbl)));
        if (matchedOther && !matchedExpected) mismatch = true;
      }
    } catch (e) {}
  }

  if (mismatch) {
    imageMismatchError = true;
    msgEl.textContent = LANG === "ru" ? "Фото и товар не совпадают!" : "Rasm va buyum bir-biriga to'g'ri kelmaydi!";
    msgEl.className = "form-alert error";
    msgEl.style.display = "block";
    submitBtn.disabled = true;
  } else {
    imageMismatchError = false;
    msgEl.textContent = "✓";
    msgEl.className = "form-alert success";
    msgEl.style.display = "block";
    submitBtn.disabled = false;
  }
}

async function handleSaveAd(e) {
  e.preventDefault();
  const msgEl = document.getElementById("imageValidationMsg");
  if (!selectedSingleImage) {
    msgEl.textContent = LANG === "ru" ? "Выберите 1 фото!" : "Iltimos, 1 ta rasm tanlang!";
    msgEl.className = "form-alert error";
    msgEl.style.display = "block";
    return;
  }
  if (imageMismatchError) {
    msgEl.textContent = LANG === "ru" ? "Фото и товар не совпадают!" : "Rasm va buyum bir-biriga to'g'ri kelmaydi!";
    msgEl.className = "form-alert error";
    msgEl.style.display = "block";
    return;
  }

  const catVal = document.getElementById("adCategory").value;
  const price = Number(document.getElementById("adPrice").value);
  const condition = document.getElementById("adCondition").value;
  const negotiable = document.getElementById("adNegotiable").checked;

  if (editingAdId) {
    const targetId = editingAdId;
    const existing = LISTINGS.find(item => item.id === targetId) || {};
    const updatedAd = {
      ...existing,
      title: document.getElementById("adTitle").value.trim(),
      price,
      condition,
      negotiable,
      catId: catVal ? Number(catVal) : null,
      sub: document.getElementById("adSubcategory").value || "Umumiy",
      region: document.getElementById("adRegion").value,
      phone: document.getElementById("adPhone").value.trim(),
      img: selectedSingleImage.dataUrl,
      desc: document.getElementById("adDesc").value.trim() || "-"
    };
    LISTINGS = LISTINGS.map(item => item.id === targetId ? updatedAd : item);
    editingAdId = null;
    localStorage.setItem("osontop_listings", JSON.stringify(LISTINGS));
    await updateListingApi(targetId, updatedAd);
  } else {
    const newAd = {
      id: Date.now(),
      ownerId: CURRENT_USER ? CURRENT_USER.id : null,
      title: document.getElementById("adTitle").value.trim(),
      price,
      condition,
      negotiable,
      catId: catVal ? Number(catVal) : null,
      sub: document.getElementById("adSubcategory").value || "Umumiy",
      region: document.getElementById("adRegion").value,
      date: new Date().toLocaleDateString("uz-UZ"),
      phone: document.getElementById("adPhone").value.trim(),
      author: CURRENT_USER ? CURRENT_USER.name : t("guest"),
      img: selectedSingleImage.dataUrl,
      messages: [],
      desc: document.getElementById("adDesc").value.trim() || "-"
    };
    LISTINGS.unshift(newAd);
    localStorage.setItem("osontop_listings", JSON.stringify(LISTINGS));
    await createListingApi(newAd);
  }

  localStorage.setItem("osontop_listings", JSON.stringify(LISTINGS));
  e.target.reset();
  selectedSingleImage = null;
  renderSinglePreview();
  msgEl.style.display = "none";
  closeModal("postModal");
  renderListings();
  showToast("✓");
}

function toggleCatalogModal() { document.getElementById("catalogOverlay").classList.toggle("open"); }
function closeCatalogOnBg(e) { if (e.target.id === "catalogOverlay") toggleCatalogModal(); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }
function closeModalOnBg(e, id) { if (e.target.id === id) closeModal(id); }



function applyAuthenticatedUser(authPayload) {
  const userObj = authPayload && authPayload.user ? authPayload.user : authPayload;
  if (!userObj || (!userObj.email && !userObj.id)) return null;

  const normalizedUser = {
    id: userObj.id || Date.now(),
    name: userObj.name || userObj.full_name || "Foydalanuvchi",
    email: (userObj.email || "").trim().toLowerCase(),
    phone: userObj.phone || "",
    avatar: userObj.avatar || "",
    favorites: Array.isArray(userObj.favorites) ? userObj.favorites : (CURRENT_USER?.favorites || [])
  };

  CURRENT_USER = normalizedUser;
  const idx = USERS.findIndex(u =>
    (normalizedUser.id && u.id === normalizedUser.id) ||
    (normalizedUser.email && (u.email || "").toLowerCase() === normalizedUser.email)
  );

  if (idx >= 0) {
    USERS[idx] = { ...USERS[idx], ...normalizedUser };
  } else {
    USERS.push(normalizedUser);
  }

  localStorage.setItem("osontop_users", JSON.stringify(USERS));
  localStorage.setItem("osontop_current_user", JSON.stringify(CURRENT_USER));
  return CURRENT_USER;
}

async function signupUserApi(payload) {
  const res = await apiRequest("/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload)
  });
  return applyAuthenticatedUser(res);
}

async function loginUserApi(payload) {
  const res = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload)
  });
  return applyAuthenticatedUser(res);
}
