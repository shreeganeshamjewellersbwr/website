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

/*
 * The shop's collections, as its own item lists have them.
 * art: the drawing shown; segments: the shop app's ids, to count live stock.
 */
export const houses = [
  {
    id: 'jewellery',
    title: '92.5 Silver Jewellery',
    hi: 'चाँदी के गहने',
    line: 'Sterling silver for every day and every celebration.',
    art: 'payal',
    items: ['Payal', 'Kada', 'Chains', 'Toe Rings', 'Pendant Sets', 'Bracelets', 'Earrings & Tops', 'Baby Nazariya'],
    segments: ['925', 'mrp'],
  },
  {
    id: 'zewar',
    title: 'Zewar',
    hi: 'ज़ेवर',
    line: 'Heavy traditional silver — kada, kandora and handmade payal.',
    art: 'kada',
    items: ['Kada', 'Kada Payal', 'Handmade Payal', 'Kandora', 'Bangles', 'Baby Kada'],
    segments: ['jhewar'],
  },
  {
    id: 'murti',
    title: '999 Silver Murti',
    hi: 'चाँदी की मूर्ति',
    line: 'Pure silver murti for the home mandir and for gifting.',
    image: '/assets/images/card_silver_articles.jpg',
    items: ['Laxmi Ganesh', 'Kuber', 'Radha Krishna', 'Khatushyam Ji', 'Shreenath Ji', 'Hanuman Ji', 'Shiv Pariwar'],
    segments: ['murti'],
  },
  {
    id: 'bartan',
    title: 'Bartan & Pooja',
    hi: 'बर्तन और पूजा',
    line: 'Thali, deepak, ghanti and silver for the dining table.',
    art: 'thali',
    items: ['Pooja Thali', 'Deepak', 'Ghanti', 'Glass', 'Katori', 'Agarbatti Stand', 'Dibbi'],
    segments: ['bartan'],
  },
  {
    id: 'coins',
    title: 'Silver Coins',
    hi: 'चाँदी के सिक्के',
    line: 'For Dhanteras, Diwali, weddings and every shubh muhurat.',
    art: 'coins',
    items: ['5 g', '10 g', '20 g', '50 g', '100 g'],
    segments: ['coin'],
  },
  {
    id: 'gifting',
    title: 'Gifting & Gold Foil',
    hi: 'गिफ्ट और गोल्ड फ़ॉइल',
    line: 'Gold foil frames of your Bhagwan, German silver and keepsakes that say shubh.',
    art: 'frame',
    items: ['Gold Foil Frames', 'Dry Fruit Box', 'Tea Cup Set', 'Pen Box', 'Elephant', 'Peacock', 'Keychain'],
    segments: ['gifting', 'gold'],
  },
];

/* names that run along the ribbon under the hero */
export const ribbon = ['Payal', 'Kada', 'Toe Rings', 'Chains', 'Laxmi Ganesh Murti', 'Pooja Thali', 'Deepak', 'Silver Coins', 'Kandora', 'Gold Foil Frames', 'Baby Nazariya', 'Ghanti'];

/* pieces photographed in the showroom */
export const signature = [
  {
    id: 'infinity-bracelet',
    name: 'Infinity Link Bracelet',
    kind: '92.5 Sterling Silver · Cubic Zirconia',
    weight: '8.700 g net',
    note: 'An infinity loop link set with brilliant-cut stones and a secure lobster lock.',
    images: [
      '/assets/images/infinity_bracelet.jpg',
      '/assets/images/infinity_bracelet_macro.jpg',
      '/assets/images/infinity_bracelet_full.jpg',
      '/assets/images/infinity_bracelet_model.jpg',
    ],
  },
  {
    id: 'green-stone-bracelet',
    name: 'Green Stone Tennis Bracelet',
    kind: '92.5 Sterling Silver · Green Stones & CZ',
    weight: '12.350 g net',
    note: 'Oval green stones between prong-set cubic zirconia, finished by hand.',
    images: ['/assets/images/emerald_bracelet.jpg', '/assets/images/emerald_bracelet_macro.jpg', '/assets/images/emerald_bracelet_full.jpg'],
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
    text: 'Each piece carries its own tag with its net weight, so you know exactly what you buy.',
  },
  {
    title: 'Help choosing',
    text: 'Tell us the occasion and your budget — we will help you choose, in the shop or on WhatsApp.',
  },
  {
    title: 'Repairs & polishing',
    text: 'Bring your silver back to us for repairs, polishing and small changes.',
  },
];
