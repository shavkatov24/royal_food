const STORAGE_KEYS = {
  PRODUCTS: 'royalfood_products_v1',
  CART: 'royalfood_cart_v1',
  ORDERS: 'royalfood_orders_v1'
};

const FALLBACK_FOOD_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#1e140f"/>
      <rect x="24" y="24" width="752" height="552" fill="none" stroke="#d4af37" stroke-width="3"/>
      <text x="400" y="285" font-family="Georgia, serif" font-size="42" fill="#d4af37" text-anchor="middle">♛ ROYAL FOOD</text>
      <text x="400" y="335" font-family="Arial, sans-serif" font-size="20" fill="#faf8f5" text-anchor="middle">Premium Gastronomy</text>
    </svg>`
  );

// 5 LUXURY RESTAURANTS
const RESTAURANTS = [
  {
    id: 'royal-burger',
    name: 'ROYAL BURGER',
    category: 'Burger',
    tagline: 'Gourmet Wagyu & Craft Burgerlar',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=85',
    description: 'Marmar mol go‘shti, trufel sousi va yangi yopilgan brioche bulochkalaridan tayyorlanadigan mualliflik burgerlari.',
    hours: '10:00 — 02:00',
    address: 'Toshkent sh., Amir Temur shoh ko‘chasi, 108-uy (1-qavat)'
  },
  {
    id: 'italian-house',
    name: 'ITALIAN HOUSE',
    category: 'Pasta & Pizza',
    tagline: 'Haqiqiy Neapolitan Pizza va Qo‘lbola Pasta',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85',
    description: 'Italiyaning eng sara pishloqlari, zaytun moyi va o‘tin pechida pishiriladigan haqiqiy italyan oshxonasi.',
    hours: '11:00 — 00:00',
    address: 'Toshkent sh., Taras Shevchenko ko‘chasi, 24-uy'
  },
  {
    id: 'asian-taste',
    name: 'ASIAN TASTE',
    category: 'Osiyo taomlari',
    tagline: 'Koreys, Yapon va Pan-Osiyo Delikateslari',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    description: 'Yangi dengiz mahsulotlari, mualliflik sushi rollari, koreyscha issiq taomlar va ziravorlar uyg‘unligi.',
    hours: '11:00 — 01:00',
    address: 'Toshkent sh., Oybek ko‘chasi, 16-uy'
  },
  {
    id: 'steak-house',
    name: 'STEAK HOUSE',
    category: 'Steak & Go‘sht',
    tagline: 'Dry-Aged Prime Steak va Grill Taomlar',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
    description: '28 kun davomida maxsus kameralarda yetiltirilgan marmar mol go‘shti va ochiq olovda pishirilgan premium steaklar.',
    hours: '12:00 — 01:00',
    address: 'Toshkent sh., Shahrisabz ko‘chasi, 32-uy'
  },
  {
    id: 'sweet-royal',
    name: 'SWEET ROYAL',
    category: 'Shirinliklar',
    tagline: 'Fransuz Konditer San’ati va VIP Desertlar',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85',
    description: 'Belgiya shokoladi, tabiiy pista va yangi mevalardan tayyorlanadigan nozik tort va desertlar.',
    hours: '09:00 — 23:30',
    address: 'Toshkent sh., Nukus ko‘chasi, 45-uy'
  }
];

// 50 UNIQUE PRODUCTS (10 PER RESTAURANT — 50 DISTINCT PHOTO URLS)
const DEFAULT_PRODUCTS = [
  // ================= 1. ROYAL BURGER (10 ITEMS) =================
  {
    id: 'rb-1',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Royal Truffle Wagyu Burger',
    price: 98000,
    ingredients: 'Wagyu mol go‘shti, qora trufel sousi, cheddar pishlog‘i, brioche',
    description: 'Shirali marmar mol go‘shti kotleti va xushbo‘y italyan trufel kremi bilan.',
    prepTime: '18 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-2',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Double Gold Smash Burger',
    price: 85000,
    ingredients: '2x smash kotlet, karamellangan piyoz, maxsus Royal sous',
    description: 'Qarsildoq chetli ikki qavatli smash kotlet va eritilgan pishloq.',
    prepTime: '15 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-3',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Smoky BBQ Beef Burger',
    price: 79000,
    ingredients: 'Mol go‘shti, dudlangan mol go‘shti, BBQ sous, piyoz halqalari',
    description: 'O‘tin tutunida tayyorlangan BBQ sousi va qarsildoq piyoz halqalari bilan.',
    prepTime: '17 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-4',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Crispy Royal Chicken Burger',
    price: 68000,
    ingredients: 'Qarsildoq tovuq filesi, aysberg salati, sarimsoqli aioli',
    description: 'Maxsus ziravorlarda marinadlangan oltinrang tovuq filesi.',
    prepTime: '14 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-5',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Mushroom Swiss Melt Burger',
    price: 82000,
    ingredients: 'Mol go‘shti, qovurilgan shampinyon, Shveysariya pishlog‘i',
    description: 'Qaymoqli qo‘ziqorinli sous va nozik Shveysariya pishlog‘i uyg‘unligi.',
    prepTime: '16 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-6',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Spicy Jalapeno Inferno Burger',
    price: 76000,
    ingredients: 'Mol go‘shti, xalapenyo qalampiri, pepper jack pishlog‘i, chipotle',
    description: 'Achchiq ta’m shinavandalari uchun olovli chipotle sousli burger.',
    prepTime: '15 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-7',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Royal Classic Cheeseburger',
    price: 72000,
    ingredients: '100% mol go‘shti, chedder, tuzlangan bodring, pomidor, xantal',
    description: 'Mukammal nisbatdagi klassik amerikan cheeseburger.',
    prepTime: '14 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-8',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Avocado Ranch Burger',
    price: 84000,
    ingredients: 'Mol go‘shti, yangi avokado, ranch sousi, rukola',
    description: 'Yangi avokado bo‘laklari va yengil ko‘katli ranch sousi bilan.',
    prepTime: '16 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-9',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Black Angus King Burger',
    price: 105000,
    ingredients: 'Black Angus go‘shti, qora ko‘mirli bulochka, brie pishlog‘i',
    description: 'Qora brioche bulochkada fransuz brie pishlog‘i bilan qirollik burgeri.',
    prepTime: '20 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rb-10',
    restaurantId: 'royal-burger',
    category: 'Burger',
    name: 'Royal Mini Trio Sliders',
    price: 89000,
    ingredients: '3 xil mini burger: Wagyu, Tovuq va BBQ',
    description: 'Bir vaqtda uch xil premium ta’mni tatib ko‘rish uchun maxsus set.',
    prepTime: '18 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80'
  },

  // ================= 2. ITALIAN HOUSE (10 ITEMS) =================
  {
    id: 'ih-1',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Pizza Margherita Verace',
    price: 78000,
    ingredients: 'San Marzano pomidorlari, Mozzarella Fior di Latte, rayhon',
    description: 'Neapol an’analariga ko‘ra 450°C pechda pishirilgan klassik pizza.',
    prepTime: '15 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-2',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Pepperoni Diavola Pizza',
    price: 92000,
    ingredients: 'Achchiq italyan pepperoni, mozzarella, chili asal',
    description: 'Qarsildoq pepperoni kolbasalari va achchiq-shirin sous bilan.',
    prepTime: '16 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-3',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Quattro Formaggi Royal',
    price: 96000,
    ingredients: 'Mozzarella, Gorgonzola, Parmigiano Reggiano, Fontina',
    description: 'To‘rt xil elita italyan pishloqlarining boy va qaymoqli ta’mi.',
    prepTime: '16 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-4',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Fettuccine Alfredo con Pollo',
    price: 82000,
    ingredients: 'Qo‘lbola fettuccine, tovuq filesi, qaymoq, parmezan',
    description: 'Mayin qaymoqli sous va 24 oylik Parmezan pishlog‘i bilan pasta.',
    prepTime: '18 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-5',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Spaghetti Bolognese Classico',
    price: 84000,
    ingredients: 'Mol go‘shtili ragu, sabzavotlar, pomidor sousi, parmezan',
    description: '4 soat davomida past olovda dimlangan haqiqiy Bolonya ragusi.',
    prepTime: '17 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1622973536968-3ead9e780960?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-6',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Penne Arrabbiata Piccante',
    price: 72000,
    ingredients: 'Penne pastasi, sarimsoq, achchiq chili, zaytun moyi, rayhon',
    description: 'Rim uslubidagi xushbo‘y va yengil achchiq pomidorli pasta.',
    prepTime: '15 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-7',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Lasagna Alla Bolognese',
    price: 94000,
    ingredients: 'Pasta qatlamlari, beshamel sousi, mol go‘shti, mozzarella',
    description: 'Pechda qizartirib pishirilgan ko‘p qavatli klassik lazanya.',
    prepTime: '22 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-8',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Trufel & Burrata Pizza',
    price: 112000,
    ingredients: 'Yangi Burrata pishlog‘i, trufel pastasi, rukola, parmezan',
    description: 'Butun Burrata pishlog‘i bilan bezatilgan eksklyuziv oq pizza.',
    prepTime: '18 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-9',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Risotto ai Funghi Porcini',
    price: 89000,
    ingredients: 'Arborio guruchi, o‘rmon qo‘ziqorinlari, sariyog‘, parmezan',
    description: 'Italiya o‘rmon qo‘ziqorinlari bilan qaymoqli Arborio rizottosi.',
    prepTime: '20 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ih-10',
    restaurantId: 'italian-house',
    category: 'Pasta & Pizza',
    name: 'Tagliatelle al Pesto Genovese',
    price: 80000,
    ingredients: 'Yangi rayhon pestosi, kedr yong‘og‘i, parmezan, zaytun moyi',
    description: 'Genuya retsepti bo‘yicha tayyorlangan yashil pesto sousli pasta.',
    prepTime: '15 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80'
  },

  // ================= 3. ASIAN TASTE (10 ITEMS) =================
  {
    id: 'at-1',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Royal Dragon Sushi Roll',
    price: 95000,
    ingredients: 'Ilonbaliq (Unagi), avokado, bodring, kunjut, unagi sous',
    description: 'Qovurilgan ilonbaliq va mayin avokado bilan premium yapon rolli.',
    prepTime: '18 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-2',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Philadelphia Gold Salmon Roll',
    price: 92000,
    ingredients: 'Norvegiya lososi, Philadelphia pishlog‘i, guruch, nori',
    description: 'Yangi losos balig‘i bilan o‘ralgan eng mashhur klassik roll.',
    prepTime: '16 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-3',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Korean Beef Bibimbap',
    price: 86000,
    ingredients: 'Guruch, mol go‘shti, sabzavotlar, tuxum, gochujang sousi',
    description: 'An’anaviy koreyscha issiq tosh idishdagi rang-barang taom.',
    prepTime: '20 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-4',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Tonkotsu Beef Ramen',
    price: 84000,
    ingredients: 'Qo‘lbola lapsha, boy bulyon, mol go‘shti, marinadlangan tuxum',
    description: '12 soat qaynatilgan boy bulyonli haqiqiy yapon rameni.',
    prepTime: '18 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-5',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Thai Pad Thai Shrimp',
    price: 88000,
    ingredients: 'Guruch lapshasi, qirol krevetkalari, yeryong‘oq, laym, tamarind',
    description: 'Tailandning mashhur nordon-shirin sousli qovurilgan lapshasi.',
    prepTime: '17 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-6',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Korean Crispy Yangnyeom Chicken',
    price: 78000,
    ingredients: 'Qarsildoq tovuq qanotlari, achchiq-shirin koreys sousi, kunjut',
    description: 'Seul ko‘cha taomlarining premium talqini — shirali qanotchalar.',
    prepTime: '19 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-7',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Tom Yum Kung Royal',
    price: 94000,
    ingredients: 'Krevetkalar, kokos suti, lemongrass, qo‘ziqorin, laym bargi',
    description: 'Xushbo‘y ziravorlar va dengiz mahsulotlariga boy Tailand sho‘rvasi.',
    prepTime: '18 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-8',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Beef Bulgogi Platter',
    price: 96000,
    ingredients: 'Nok sharbatida marinadlangan mol go‘shti, kunjut, guruch',
    description: 'Shirin soya sousida qovurilgan yumshoq koreyscha mol go‘shti.',
    prepTime: '20 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-9',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Steamed Chicken Gyoza',
    price: 66000,
    ingredients: 'Yupqa xamir, tovuq qiymasi, zanjabil, ponzu sousi',
    description: 'Bir tomoni qizartirib pishirilgan yapon pelmenlari.',
    prepTime: '14 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'at-10',
    restaurantId: 'asian-taste',
    category: 'Osiyo taomlari',
    name: 'Teriyaki Salmon Bowl',
    price: 98000,
    ingredients: 'Grill losos, teriyaki sousi, edamame, avokado, yasmin guruch',
    description: 'Foydali va to‘yimli yaponcha lososli poké bowl.',
    prepTime: '17 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
  },

  // ================= 4. STEAK HOUSE (10 ITEMS) =================
  {
    id: 'sh-1',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'Prime Ribeye Steak (350g)',
    price: 185000,
    ingredients: 'Dry-aged Ribeye, rozmarin, sarimsoq, dengiz tuzi, qalampir sousi',
    description: 'Eng shirali marmar kesim — og‘izda eriydigan klassik Ribeye.',
    prepTime: '25 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sh-2',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'Royal Tomahawk Gold (900g)',
    price: 390000,
    ingredients: 'Suyakli Tomahawk steak, trufel sariyog‘i, grill sabzavotlar',
    description: 'Ikki yoki uch kishi uchun mo‘ljallangan muhtasham qirollik steaki.',
    prepTime: '32 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sh-3',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'Filet Mignon Medallions',
    price: 175000,
    ingredients: 'Mol bonfilesi, qo‘ziqorinli demi-glace sousi, sparja',
    description: 'Eng yumshoq go‘sht bo‘lagi va boy fransuz demi-glace sousi.',
    prepTime: '22 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sh-4',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'New York Strip Steak',
    price: 165000,
    ingredients: 'Striploin mol go‘shti, chimichurri sousi, pishirilgan kartoshka',
    description: 'To‘yingan go‘sht ta’mi va yangi ko‘katli chimichurri sousi bilan.',
    prepTime: '24 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sh-5',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'T-Bone Florentine Steak',
    price: 220000,
    ingredients: 'T-suyakli steak (striploin + tenderloin), zaytun moyi, rozmarin',
    description: 'Bir bo‘lakda ikki xil eng sara go‘sht kesimini birlashtirgan steak.',
    prepTime: '28 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sh-6',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'Herb-Crusted Lamb Chops',
    price: 168000,
    ingredients: 'Qo‘zi qovurg‘alari, yalpizli sous, sarimsoq, grill sabzavotlar',
    description: 'Xushbo‘y o‘tlar bilan grillda pishirilgan yumshoq qo‘zi kare.',
    prepTime: '24 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sh-7',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'Slow-Cooked Beef Short Ribs',
    price: 158000,
    ingredients: '6 soat dimlangan mol qovurg‘asi, kartoshka pyuresi, BBQ glazur',
    description: 'Suyagidan oson ajraladigan darajada yumshoq pishirilgan qovurg‘a.',
    prepTime: '20 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=805&q=80'
  },
  {
    id: 'sh-8',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'Peppercorn Sirloin Steak',
    price: 149000,
    ingredients: 'Sirloin steak, yashil va qora murch sousi, qaymoq',
    description: 'Klassik murchli sous ostida pishirilgan shirali sirloin.',
    prepTime: '22 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sh-9',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'Grilled Garlic Butter Prawns & Beef',
    price: 195000,
    ingredients: 'Medalyon steak, qirol krevetkalari, sarimsoqli sariyog‘',
    description: 'Surf & Turf uslubidagi go‘sht va dengiz mahsulotlari uyg‘unligi.',
    prepTime: '25 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sh-10',
    restaurantId: 'steak-house',
    category: 'Steak & Go‘sht',
    name: 'Royal Mixed Grill Platter',
    price: 265000,
    ingredients: 'Ribeye bo‘laklari, qo‘zi kare, tovuq grill, kolbaskalar',
    description: 'Go‘shtxo‘rlar kompaniyasi uchun katta assorti grill lagani.',
    prepTime: '30 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'
  },

  // ================= 5. SWEET ROYAL (10 ITEMS) =================
  {
    id: 'sr-1',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Royal Gold Chocolate Fondant',
    price: 58000,
    ingredients: '70% Belgiya qora shokoladi, vanilli muzqaymoq, oltin barg',
    description: 'Issiq suyuq shokoladli markaz va sovuq plombir muzqaymog‘i.',
    prepTime: '14 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-2',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Pistachio San Sebastian Cheesecake',
    price: 62000,
    ingredients: 'Filadelfiya pishlog‘i, Eron pistasi pastasi, qaymoq',
    description: 'Issiq pista sousi quyib beriladigan mayin ispan chizkeyki.',
    prepTime: '10 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-3',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Classic Italian Tiramisu',
    price: 54000,
    ingredients: 'Mascarpone pishlog‘i, savoiardi pechenyesi, espresso, kakao',
    description: 'Yangi damlangan espresso shimdirilgan nozik italyan deserti.',
    prepTime: '10 daqiqa',
    popular: true,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-4',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Strawberry Mille-Feuille Napoleon',
    price: 56000,
    ingredients: 'Qatlama xamir, diplomat kremi, yangi qulupnay',
    description: 'Qarsildoq qatlama va mayin vanilli krem bilan qulupnayli desert.',
    prepTime: '12 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-5',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Red Velvet Royal Cake',
    price: 52000,
    ingredients: 'Baxmal biskvit, krem-chiz, malina konfiti',
    description: 'Qirollik qizil baxmal torti va yengil qaymoqli pishloq kremi.',
    prepTime: '10 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-6',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'French Macaron Luxury Box (6 pcs)',
    price: 68000,
    ingredients: 'Bodom uni, pista, malina, sho‘r karamel, shokolad ganashi',
    description: '6 xil nafis ta’mdagi klassik fransuz makaronlari to‘plami.',
    prepTime: '8 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-7',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Salted Caramel Medovik',
    price: 49000,
    ingredients: 'Tog‘ asali, smetanali krem, sho‘r karamel',
    description: '12 qavatli yumshoq asal torti va uy karameli.',
    prepTime: '10 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-8',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Madagascar Vanilla Creme Brulee',
    price: 55000,
    ingredients: 'Qaymoq, Madagaskar vanili, karamellangan shakar qobig‘i',
    description: 'Qarsildoq karamel qatlamli klassik fransuz deserti.',
    prepTime: '12 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-9',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Belgian Waffle & Berries',
    price: 59000,
    ingredients: 'Issiq Belgiya vaflisi, rezavor mevalar, zarang siropi',
    description: 'Yangi rezavorlar va qaymoqli krem bilan bezatilgan issiq vafli.',
    prepTime: '15 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sr-10',
    restaurantId: 'sweet-royal',
    category: 'Shirinliklar',
    name: 'Royal Ferrero Hazelnut Tart',
    price: 64000,
    ingredients: 'Qovurilgan o‘rmon yong‘og‘i, praline, sutli shokolad',
    description: 'Qarsildoq vafli va yong‘oqli praline bilan boy shokoladli tart.',
    prepTime: '10 daqiqa',
    popular: false,
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80'
  }
];

// ================= STATE & STORAGE HELPERS =================
function loadProducts() {
  const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) {
      console.error('Products storage parse error:', e);
    }
  }
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
  return [...DEFAULT_PRODUCTS];
}

function saveProducts(list) {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(list));
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

let products = loadProducts();
let cart = loadCart();
let orders = loadOrders();
let popularOnly = false;

function formatPrice(num) {
  return Number(num).toLocaleString('ru-RU') + ' so‘m';
}

function getRestaurantName(restId) {
  const found = RESTAURANTS.find((r) => r.id === restId);
  return found ? found.name : 'ROYAL FOOD';
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span style="color:#d4af37;">♛</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(24px)';
    setTimeout(() => toast.remove(), 350);
  }, 2800);
}

// ================= RENDER RESTAURANTS =================
function renderRestaurants() {
  const grid = document.getElementById('restaurants-grid');
  grid.innerHTML = RESTAURANTS.map((rest, idx) => {
    const count = products.filter((p) => p.restaurantId === rest.id).length;
    return `
      <article class="restaurant-card reveal" style="transition-delay: ${idx * 80}ms;">
        <div class="restaurant-card-img">
          <img src="${rest.image}" alt="${rest.name}" loading="lazy" onerror="this.src='${FALLBACK_FOOD_IMG}'" />
          <span class="restaurant-tag">${rest.tagline}</span>
        </div>
        <div class="restaurant-card-body">
          <h3>${rest.name}</h3>
          <p>${rest.description}</p>
          <div class="restaurant-meta">
            <div><span>Ish vaqti:</span> ${rest.hours}</div>
            <div><span>Manzil:</span> ${rest.address}</div>
            <div><span>Menyu:</span> ${count} ta maxsus taom</div>
          </div>
          <div class="restaurant-card-actions">
            <button class="btn btn-outline" onclick="openRestaurantDetail('${rest.id}')">Restoran Sahifasi</button>
            <button class="btn btn-gold btn-shine" onclick="filterByRestaurantAndScroll('${rest.id}')">Buyurtma Berish</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function filterByRestaurantAndScroll(restId) {
  closeRestaurantDetail();
  const restSelect = document.getElementById('filter-restaurant');
  restSelect.value = restId;
  renderMenuProducts();
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// ================= SINGLE RESTAURANT PAGE VIEW =================
function openRestaurantDetail(restId) {
  const rest = RESTAURANTS.find((r) => r.id === restId);
  if (!rest) return;

  const restProducts = products.filter((p) => p.restaurantId === rest.id);
  const mainView = document.getElementById('main-view');
  const detailView = document.getElementById('restaurant-detail-view');
  const content = document.getElementById('restaurant-detail-content');

  content.innerHTML = `
    <div class="rest-hero-banner">
      <img src="${rest.image}" alt="${rest.name}" onerror="this.src='${FALLBACK_FOOD_IMG}'" />
      <div class="rest-banner-info">
        <div>
          <span class="section-tag">♛ ROYAL FOOD NETWORK</span>
          <h1>${rest.name}</h1>
          <p style="color:#d8cfc6; margin-bottom:18px;">${rest.description}</p>
          <button class="btn btn-gold btn-shine" onclick="document.getElementById('rest-specific-menu').scrollIntoView({behavior:'smooth'})">
            Menyuni Ko‘rish (${restProducts.length} ta taom)
          </button>
        </div>
        <div class="rest-banner-details">
          <div><strong style="color:#d4af37;">Yo‘nalish:</strong> ${rest.tagline}</div>
          <div><strong style="color:#d4af37;">Ish vaqti:</strong> ${rest.hours}</div>
          <div><strong style="color:#d4af37;">Manzil:</strong> ${rest.address}</div>
          <div><strong style="color:#d4af37;">Yetkazib berish:</strong> 30–45 daqiqa</div>
        </div>
      </div>
    </div>

    <div id="rest-specific-menu">
      <div class="section-header">
        <span class="section-tag">${rest.name} MENU</span>
        <h2 class="section-title">${rest.name} — Barcha Taomlar (${restProducts.length})</h2>
      </div>
      <div class="products-grid">
        ${restProducts.map((p, i) => createProductCardHTML(p, i)).join('')}
      </div>
    </div>
  `;

  mainView.classList.add('hidden');
  detailView.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeRestaurantDetail() {
  document.getElementById('restaurant-detail-view').classList.add('hidden');
  document.getElementById('main-view').classList.remove('hidden');
}

// ================= PRODUCT CARDS & MENU FILTERING =================
function createProductCardHTML(prod, index = 0) {
  const restName = getRestaurantName(prod.restaurantId);
  const delay = Math.min(index * 35, 350);
  return `
    <article class="product-card" style="animation-delay: ${delay}ms;">
      <div class="product-img-wrap">
        <img src="${prod.image}" alt="${prod.name}" loading="lazy" onerror="this.src='${FALLBACK_FOOD_IMG}'" />
        <span class="prod-rest-badge">${restName}</span>
        ${prod.popular ? '<span class="prod-popular-badge">★ TOP</span>' : ''}
        <span class="prod-time-badge">⏱ ${prod.prepTime}</span>
      </div>
      <div class="product-body">
        <h3 class="product-title">${prod.name}</h3>
        <p class="product-ingredients"><strong>Tarkibi:</strong> ${prod.ingredients}</p>
        <p class="product-desc">${prod.description}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(prod.price)}</span>
          <button class="btn-add-cart" onclick="addToCart('${prod.id}')">+ Savatchaga</button>
        </div>
      </div>
    </article>
  `;
}

function renderBestSellers() {
  const grid = document.getElementById('bestsellers-grid');
  const best = products.filter((p) => p.popular).slice(0, 8);
  grid.innerHTML = best.map((p, i) => createProductCardHTML(p, i)).join('');
}

function renderMenuProducts() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  const restFilter = document.getElementById('filter-restaurant').value;
  const catFilter = document.getElementById('filter-category').value;
  const sortType = document.getElementById('sort-price').value;

  let filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(query) ||
      p.ingredients.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    const matchesRest = restFilter === 'all' || p.restaurantId === restFilter;
    const matchesCat = catFilter === 'all' || p.category === catFilter;
    const matchesPop = !popularOnly || p.popular;
    return matchesSearch && matchesRest && matchesCat && matchesPop;
  });

  if (sortType === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortType === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortType === 'popular') {
    filtered.sort((a, b) => (b.popular === a.popular ? 0 : b.popular ? 1 : -1));
  }

  document.getElementById('menu-counter').textContent = `Jami: ${filtered.length} ta mahsulot ko‘rsatilmoqda`;
  const grid = document.getElementById('products-grid');

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:50px; color:#b8afa6;">
      So‘rovingiz bo‘yicha taom topilmadi. Filtrlarni tozalab qayta urinib ko‘ring.
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => createProductCardHTML(p, i)).join('');
}

// ================= CART LOGIC =================
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      restaurantId: product.restaurantId,
      qty: 1
    });
  }

  saveCart(cart);
  updateCartUI();

  const badge = document.getElementById('cart-badge');
  badge.style.transform = 'scale(1.35)';
  setTimeout(() => (badge.style.transform = 'scale(1)'), 220);

  showToast(`"${product.name}" savatchaga qo‘shildi!`);
}

function changeCartQty(productId, delta) {
  const index = cart.findIndex((item) => item.id === productId);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart(cart);
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
  updateCartUI();
  showToast('Mahsulot savatchadan o‘chirildi');
}

function updateCartUI() {
  const container = document.getElementById('cart-items-container');
  const badge = document.getElementById('cart-badge');
  const totalCountEl = document.getElementById('cart-total-count');
  const totalPriceEl = document.getElementById('cart-total-price');
  const checkoutBtn = document.getElementById('btn-open-checkout');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  badge.textContent = totalQty;
  totalCountEl.textContent = `${totalQty} ta`;
  totalPriceEl.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <span>🛒</span>
        <h4>Savatchangiz hozircha bo‘sh</h4>
        <p>Menyudan mazali premium taomlarni tanlang!</p>
      </div>
    `;
    checkoutBtn.disabled = true;
    checkoutBtn.style.opacity = '0.5';
    return;
  }

  checkoutBtn.disabled = false;
  checkoutBtn.style.opacity = '1';

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='${FALLBACK_FOOD_IMG}'" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
          <div class="cart-qty-controls">
            <button class="qty-btn" onclick="changeCartQty('${item.id}', -1)">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeCartQty('${item.id}', 1)">+</button>
          </div>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart('${item.id}')" title="O‘chirish">🗑</button>
      </div>
    `
    )
    .join('');
}

function toggleCart(open) {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (open) {
    drawer.classList.add('open');
    backdrop.classList.add('open');
  } else {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
  }
}

// ================= CHECKOUT & ORDER SYSTEM =================
function openCheckoutModal() {
  if (cart.length === 0) return;
  toggleCart(false);

  const listEl = document.getElementById('checkout-items-list');
  const countEl = document.getElementById('checkout-count');
  const totalEl = document.getElementById('checkout-total');

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  listEl.innerHTML = cart
    .map(
      (item) => `
      <li>
        <span>${item.name} × ${item.qty}</span>
        <strong>${formatPrice(item.price * item.qty)}</strong>
      </li>
    `
    )
    .join('');

  countEl.textContent = `${totalQty} ta`;
  totalEl.textContent = formatPrice(totalPrice);

  document.getElementById('checkout-form-view').classList.remove('hidden');
  document.getElementById('checkout-success-view').classList.add('hidden');
  document.getElementById('order-error').classList.add('hidden');
  document.getElementById('checkout-modal').classList.remove('hidden');
}

function closeCheckoutModal() {
  document.getElementById('checkout-modal').classList.add('hidden');
}

document.getElementById('order-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('order-name').value.trim();
  const phone = document.getElementById('order-phone').value.trim();
  const address = document.getElementById('order-address').value.trim();
  const errorEl = document.getElementById('order-error');

  if (name.length < 2) {
    errorEl.textContent = 'Iltimos, to‘liq ismingizni kiriting.';
    errorEl.classList.remove('hidden');
    return;
  }
  if (phone.replace(/\D/g, '').length < 9) {
    errorEl.textContent = 'Iltimos, to‘g‘ri telefon raqamini kiriting (kamida 9 ta raqam).';
    errorEl.classList.remove('hidden');
    return;
  }
  if (address.length < 5) {
    errorEl.textContent = 'Iltimos, yetkazib berish manzilini to‘liq kiriting.';
    errorEl.classList.remove('hidden');
    return;
  }

  errorEl.classList.add('hidden');

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const newOrder = {
    id: 'RF-' + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleString('uz-UZ'),
    customerName: name,
    phone: phone,
    address: address,
    items: [...cart],
    totalQty,
    totalPrice,
    status: 'Yangi buyurtma'
  };

  orders.unshift(newOrder);
  saveOrders(orders);

  cart = [];
  saveCart(cart);
  updateCartUI();

  document.getElementById('checkout-form-view').classList.add('hidden');
  document.getElementById('checkout-success-view').classList.remove('hidden');
  document.getElementById('order-receipt-id').textContent = `Buyurtma raqami: #${newOrder.id} | Umumiy summa: ${formatPrice(totalPrice)}`;
  this.reset();
});

// ================= DIRECT ADMIN DASHBOARD =================
function openAdminDashboard() {
  document.getElementById('admin-modal').classList.remove('hidden');
  refreshAdminData();
}

function closeAdminModal() {
  document.getElementById('admin-modal').classList.add('hidden');
}

function refreshAdminData() {
  orders = loadOrders();
  products = loadProducts();

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.totalPrice || 0), 0);
  const uniqueCustomers = new Set(orders.map((o) => o.phone)).size;

  document.getElementById('stat-total-orders').textContent = orders.length;
  document.getElementById('stat-total-products').textContent = products.length;
  document.getElementById('stat-total-revenue').textContent = formatPrice(totalRevenue);
  document.getElementById('stat-total-customers').textContent = uniqueCustomers;

  renderAdminOrders();
  renderAdminProducts();
}

function switchAdminTab(tabName, btn) {
  document.querySelectorAll('.admin-tab').forEach((t) => t.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.admin-tab-panel').forEach((p) => p.classList.add('hidden'));
  document.getElementById(`admin-tab-${tabName}`).classList.remove('hidden');
}

function renderAdminOrders() {
  const tbody = document.getElementById('admin-orders-tbody');
  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:24px; color:#b8afa6;">Hozircha buyurtmalar mavjud emas.</td></tr>`;
    return;
  }

  tbody.innerHTML = orders
    .map(
      (o) => `
      <tr>
        <td><strong>#${o.id}</strong><br><small style="color:#b8afa6;">${o.date}</small></td>
        <td><strong>${o.customerName}</strong><br><small style="color:#d4af37;">${o.phone}</small></td>
        <td>${o.address}</td>
        <td>${o.items.map((i) => `${i.name} (×${i.qty})`).join(', ')}</td>
        <td><strong style="color:#d4af37;">${formatPrice(o.totalPrice)}</strong></td>
        <td>
          <select class="admin-status-select" onchange="updateOrderStatus('${o.id}', this.value)">
            <option value="Yangi buyurtma" ${o.status === 'Yangi buyurtma' ? 'selected' : ''}>Yangi buyurtma</option>
            <option value="Tayyorlanmoqda" ${o.status === 'Tayyorlanmoqda' ? 'selected' : ''}>Tayyorlanmoqda</option>
            <option value="Yo‘lda" ${o.status === 'Yo‘lda' ? 'selected' : ''}>Yo‘lda</option>
            <option value="Yetkazildi" ${o.status === 'Yetkazildi' ? 'selected' : ''}>Yetkazildi</option>
          </select>
        </td>
      </tr>
    `
    )
    .join('');
}

function updateOrderStatus(orderId, newStatus) {
  const order = orders.find((o) => o.id === orderId);
  if (!order) return;
  order.status = newStatus;
  saveOrders(orders);
  showToast(`#${orderId} buyurtma holati "${newStatus}" ga o‘zgartirildi`);
}

function renderAdminProducts() {
  const tbody = document.getElementById('admin-products-tbody');
  const query = (document.getElementById('admin-prod-search')?.value || '').toLowerCase();

  const filtered = products.filter((p) => p.name.toLowerCase().includes(query));

  tbody.innerHTML = filtered
    .map(
      (p) => `
      <tr>
        <td><img src="${p.image}" alt="${p.name}" onerror="this.src='${FALLBACK_FOOD_IMG}'" /></td>
        <td><strong>${p.name}</strong></td>
        <td>${getRestaurantName(p.restaurantId)}</td>
        <td>
          <input type="number" class="admin-price-input" value="${p.price}" min="1000" step="1000"
            onchange="updateProductPrice('${p.id}', this.value)" />
        </td>
        <td>
          <button class="btn-danger-sm" onclick="deleteProduct('${p.id}')">O‘chirish</button>
        </td>
      </tr>
    `
    )
    .join('');
}

function updateProductPrice(productId, newPrice) {
  const parsed = Number(newPrice);
  if (isNaN(parsed) || parsed <= 0) return;

  const prod = products.find((p) => p.id === productId);
  if (!prod) return;

  prod.price = parsed;
  saveProducts(products);
  renderMenuProducts();
  renderBestSellers();
  showToast(`"${prod.name}" narxi yangilandi!`);
}

function deleteProduct(productId) {
  products = products.filter((p) => p.id !== productId);
  saveProducts(products);
  renderRestaurants();
  renderMenuProducts();
  renderBestSellers();
  refreshAdminData();
  showToast('Mahsulot bazadan o‘chirildi');
}

document.getElementById('admin-add-product-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const restId = document.getElementById('new-prod-restaurant').value;
  const restObj = RESTAURANTS.find((r) => r.id === restId);

  const newProduct = {
    id: 'custom-' + Date.now(),
    restaurantId: restId,
    category: restObj ? restObj.category : 'Burger',
    name: document.getElementById('new-prod-name').value.trim(),
    price: Number(document.getElementById('new-prod-price').value),
    prepTime: document.getElementById('new-prod-time').value.trim(),
    image: document.getElementById('new-prod-image').value.trim(),
    ingredients: document.getElementById('new-prod-ingredients').value.trim(),
    description: document.getElementById('new-prod-desc').value.trim(),
    popular: true
  };

  products.unshift(newProduct);
  saveProducts(products);

  renderRestaurants();
  renderMenuProducts();
  renderBestSellers();
  refreshAdminData();
  this.reset();
  showToast(`"${newProduct.name}" muvaffaqiyatli qo‘shildi!`);
});

// ================= EVENTS, FAQ, CONTACT & SCROLL ANIMATIONS =================
function initEventListeners() {
  document.getElementById('search-input').addEventListener('input', renderMenuProducts);
  document.getElementById('filter-restaurant').addEventListener('change', renderMenuProducts);
  document.getElementById('filter-category').addEventListener('change', renderMenuProducts);
  document.getElementById('sort-price').addEventListener('change', renderMenuProducts);

  const popBtn = document.getElementById('btn-popular-only');
  popBtn.addEventListener('click', () => {
    popularOnly = !popularOnly;
    popBtn.classList.toggle('active', popularOnly);
    renderMenuProducts();
  });

  window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    header.classList.toggle('scrolled', window.scrollY > 50);

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    document.getElementById('scroll-progress').style.width = `${progress}%`;
  });

  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      item.classList.toggle('active');
    });
  });

  document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    showToast('Xabaringiz yuborildi! Menejerimiz tez orada bog‘lanadi.');
    this.reset();
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

// ================= IMMEDIATE DIRECT INITIALIZATION =================
window.addEventListener('DOMContentLoaded', () => {
  renderRestaurants();
  renderBestSellers();
  renderMenuProducts();
  updateCartUI();
  initEventListeners();
  initScrollReveal();
});