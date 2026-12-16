/* Everything the website says about the shop, in one place. */

export const store = {
  name: 'Shree Ganesham Jewellers',
  short: 'SGJ',
  tagline: 'Crafted with purity, designed for you',
  address: 'Near Rathi Ji Ki Haveli, Sanatan School Marg, Charkhi Gali, Osatwal Square, Beawar, Rajasthan 305901',
  shortAddress: 'Near Rathi Ji Ki Haveli, Osatwal Square, Beawar',
  phone: '9460726767',
  phoneLabel: '+91 94607 26767',
  email: 'shreeganeshamjewellers@gmail.com',
  instagram: '@shreeganeshamjewellers',
  instagramUrl: 'https://instagram.com/shreeganeshamjewellers',
  hours: [
    ['Monday – Saturday', '10:00 AM – 8:00 PM'],
    ['Sunday', 'Open'],
  ],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Ganesham+Jewellers,+Osatwal+Square,+Beawar,+Rajasthan+305901',
  mapsEmbed: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sShree+Ganesham+Jewellers,+Osatwal+Square,+Beawar,+Rajasthan+305901',
};

export const whatsapp = (text = 'Namaste Shree Ganesham Jewellers, I visited your website and would like to know more.') =>
  `https://wa.me/91${store.phone}?text=${encodeURIComponent(text)}`;

const IMG = '/assets/images/';
const PRODUCTS = '/assets/products/';

/*
 * The six collections, as the shop's own item lists have them.
 * image: null shows the SGJ mark until the shop sends a photo.
 * itemImages / itemPieces: a photo for an item, and a showroom piece it opens.
 * segments: the shop app's ids, to find live stock.
 */
export const collections = [
  {
    id: 'jewellery',
    title: '92.5 Silver Jewellery',
    short: '92.5 Jewellery',
    hi: 'चाँदी के गहने',
    line: 'Sterling silver for every day and every celebration.',
    sample: 'Payal · Kada · Chains · Toe Rings',
    kind: '92.5 sterling · sold by weight',
    image: IMG + 'card_silver_jewellery.jpg',
    items: ['Payal', 'Kada', 'Rings', 'Chains', 'Toe Rings', 'Pendant Sets', 'Bracelets', 'Earrings & Tops', 'Baby Nazariya'],
    itemImages: {
      Kada: PRODUCTS + 'peacock-design-ladies-kada-1.jpg',
      Rings: PRODUCTS + 'knot-design-ladies-ring-1.jpg',
      Chains: PRODUCTS + 'leaf-chain-pendant-1.jpg',
      'Pendant Sets': IMG + 'card_silver_jewellery.jpg',
      Bracelets: IMG + 'infinity_bracelet.jpg',
      'Earrings & Tops': PRODUCTS + 'rose-gold-butterfly-stud-earrings-1.jpg',
    },
    itemTypes: { Kada: 'kada', Rings: 'ring', Chains: 'pendant', 'Pendant Sets': 'pendant', Bracelets: 'bracelet', 'Earrings & Tops': 'earring' },
    itemPieces: { Bracelets: 'infinity-bracelet' },
    segments: ['925', 'mrp'],
  },
  {
    id: 'zewar',
    title: 'Zewar',
    short: 'Zewar',
    hi: 'ज़ेवर',
    line: 'Heavy traditional silver — kada, kandora and handmade payal.',
    sample: 'Kandora · Bangles · Baby Kada',
    kind: 'Traditional silver · sold by weight',
    image: IMG + 'infinity_bracelet_model.jpg',
    items: ['Kada', 'Kada Payal', 'Handmade Payal', 'Kandora', 'Bangles', 'Baby Kada'],
    itemImages: {},
    itemPieces: {},
    segments: ['jhewar'],
  },
  {
    id: 'murti',
    title: '999 Silver Murti',
    short: '999 Murti',
    hi: 'चाँदी की मूर्ति',
    line: 'Pure silver murti for the home mandir and for gifting.',
    sample: 'Laxmi Ganesh · Kuber · Khatushyam Ji',
    kind: '999 fine silver · by weight or MRP',
    image: IMG + 'card_silver_articles.jpg',
    items: ['Laxmi Ganesh', 'Kuber', 'Radha Krishna', 'Khatushyam Ji', 'Shreenath Ji', 'Hanuman Ji', 'Shiv Pariwar'],
    itemImages: { 'Laxmi Ganesh': IMG + 'card_silver_articles.jpg' },
    itemPieces: {},
    segments: ['murti'],
  },
  {
    id: 'bartan',
    title: 'Bartan & Pooja',
    short: 'Bartan & Pooja',
    hi: 'बर्तन और पूजा',
    line: 'Thali, deepak, ghanti and silver for the dining table.',
    sample: 'Pooja Thali · Deepak · Katori',
    kind: 'Silver · sold by weight',
    image: PRODUCTS + 'silver-utensils.jpg',
    items: ['Pooja Thali', 'Deepak', 'Ghanti', 'Glass', 'Katori', 'Spoon', 'Agarbatti Stand', 'Dibbi'],
    itemImages: {
      Deepak: PRODUCTS + 'silver-pooja-deepak-diya-1.jpg',
      Ghanti: PRODUCTS + 'silver-pooja-ghanti-bell-1.jpg',
      Glass: PRODUCTS + 'silver-glass-1.jpg',
      Katori: PRODUCTS + 'silver-katori-bowl-1.jpg',
      Spoon: PRODUCTS + 'silver-spoon-floral-design-1.jpg',
    },
    itemPieces: {
      Deepak: 'silver-pooja-deepak-diya',
      Ghanti: 'silver-pooja-ghanti-bell',
      Glass: 'silver-glass',
      Katori: 'silver-katori-bowl',
      Spoon: 'silver-spoon-floral-design',
    },
    segments: ['bartan'],
  },
  {
    id: 'coins',
    title: 'Silver Coins',
    short: 'Silver Coins',
    hi: 'चाँदी के सिक्के',
    line: 'For Dhanteras, Diwali, weddings and every shubh muhurat.',
    sample: '5 g · 10 g · 20 g · 50 g · 100 g',
    kind: '999 fine silver · sold by weight',
    image: PRODUCTS + 'silver-coins.jpg',
    items: ['5 g Coin', '10 g Coin', '20 g Coin', '50 g Coin', '100 g Coin'],
    itemImages: {},
    itemPieces: {},
    segments: ['coin'],
  },
  {
    id: 'gifting',
    title: 'Gifting & Gold Foil',
    short: 'Gifting',
    hi: 'शुभ लाभ',
    line: 'Gold foil frames of your Bhagwan and keepsakes that say shubh.',
    sample: 'Frames · Dry Fruit Box · Tea Cup Set',
    kind: 'Fixed price on the tag',
    image: null,
    items: ['Gold Foil Frames', 'Dry Fruit Box', 'Tea Cup Set', 'Pen Box', 'Elephant', 'Peacock', 'Keychain'],
    itemImages: {},
    itemPieces: {},
    segments: ['gifting', 'gold'],
  },
];

/*
 * The hero film. When the shop records a short video (10–20 s, a piece turning
 * on velvet), put it in public/assets/video/ and set heroVideo to its path:
 * it then plays in place of the photo film.
 */
export const heroVideo = null;

export const heroSlides = [
  { src: IMG + 'bridal_model.jpg', alt: 'A bride in silver jewellery', pos: '68% 30%', label: 'Bridal silver', to: '/collections/jewellery' },
  { src: PRODUCTS + 'peacock-design-ladies-kada-1.jpg', alt: 'Peacock design ladies kada', pos: 'center', label: 'Peacock Design Ladies Kada', to: '/piece/peacock-design-ladies-kada' },
  { src: IMG + 'card_silver_articles.jpg', alt: 'Silver Ganesh murti on a pooja thali', pos: 'center 40%', label: '999 Silver Murti', to: '/collections/murti' },
  { src: PRODUCTS + 'mens-rose-gold-floral-accent-kada-1.jpg', alt: 'Men’s rose gold floral accent kada', pos: 'center', label: 'Men’s Rose Gold Floral Kada', to: '/piece/mens-rose-gold-floral-accent-kada' },
  { src: IMG + 'card_silver_jewellery.jpg', alt: 'Silver necklace set', pos: 'center', label: 'Necklace & earring sets', to: '/collections/jewellery' },
];

/* the category photo wall on the home page; big: a large tile */
export const categories = [
  { label: 'Kadas', img: PRODUCTS + 'emerald-stone-ladies-kada-1.jpg', to: '/collections/jewellery?type=kada#our-pieces', big: true },
  { label: 'Rings', img: PRODUCTS + 'knot-design-ladies-ring-1.jpg', to: '/collections/jewellery?type=ring#our-pieces' },
  { label: 'Earrings', img: PRODUCTS + 'rose-gold-butterfly-stud-earrings-1.jpg', to: '/collections/jewellery?type=earring#our-pieces' },
  { label: 'Pendants', img: PRODUCTS + 'leaf-chain-pendant-1.jpg', to: '/collections/jewellery?type=pendant#our-pieces' },
  { label: 'Bracelets', img: IMG + 'infinity_bracelet.jpg', to: '/collections/jewellery?type=bracelet#our-pieces' },
  { label: 'For Him', img: PRODUCTS + 'mens-lion-medallion-bracelet-2.jpg', to: '/collections/jewellery?g=m#our-pieces' },
  { label: 'Silver Bartan', img: PRODUCTS + 'silver-utensils.jpg', to: '/collections/bartan?type=bartan#our-pieces', wide: true },
  { label: 'Pooja', img: PRODUCTS + 'silver-pooja-deepak-diya-1.jpg', to: '/collections/bartan?type=pooja#our-pieces' },
  { label: '999 Murti', img: IMG + 'card_silver_articles.jpg', to: '/collections/murti', wide: true },
  { label: 'Silver Coins', img: PRODUCTS + 'silver-coins.jpg', to: '/collections/coins', wide: true },
];

/* pieces photographed in the showroom */
export const signature = [
  {
    id: 'infinity-bracelet',
    name: 'Infinity Link Bracelet',
    kind: '92.5 Sterling · Cubic Zirconia',
    weight: '8.700 g',
    note: 'An infinity loop link set with brilliant-cut stones and a secure lobster lock.',
    image: IMG + 'infinity_bracelet.jpg',
    images: [IMG + 'infinity_bracelet_full.jpg', IMG + 'infinity_bracelet_macro.jpg', IMG + 'infinity_bracelet_model.jpg'],
    specs: [
      ['Purity', '92.5 Sterling Silver'],
      ['Stones', 'Cubic Zirconia'],
      ['Net weight', '8.700 g'],
      ['Clasp', 'Lobster lock'],
      ['Price', 'At the day’s silver rate'],
    ],
  },
  {
    id: 'green-stone-bracelet',
    name: 'Green Stone Tennis Bracelet',
    kind: '92.5 Sterling · Green Stones & CZ',
    weight: '12.350 g',
    note: 'Oval green stones between prong-set cubic zirconia, finished by hand.',
    image: IMG + 'emerald_bracelet_full.jpg',
    images: [IMG + 'emerald_bracelet_full.jpg', IMG + 'emerald_bracelet.jpg', IMG + 'emerald_bracelet_macro.jpg'],
    specs: [
      ['Purity', '92.5 Sterling Silver'],
      ['Stones', 'Green stones & cubic zirconia'],
      ['Net weight', '12.350 g'],
      ['Price', 'At the day’s silver rate'],
    ],
  },
];

/* how the shop works, as the shop's own app does it */
export const promises = [
  {
    title: 'Purity on every tag',
    text: '92.5 sterling and 999 pure silver, marked on the tag of every piece.',
  },
  {
    title: 'Every piece weighed',
    text: 'Each piece carries its own tag with its net weight.',
  },
  {
    title: 'Help choosing',
    text: 'Tell us the occasion and budget — in the shop or on WhatsApp.',
  },
  {
    title: 'Repairs & polishing',
    text: 'Bring your silver back for repairs, polishing and small changes.',
  },
];
