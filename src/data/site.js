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

/* the shop's segments; `segments` are the ids used by the shop app's stock */
export const collections = [
  {
    id: 'silver-925',
    title: '92.5 Silver Jewellery',
    line: 'Payal, kada, chains, rings and everyday sterling pieces',
    image: '/assets/images/card_silver_jewellery.jpg',
    segments: ['925', 'mrp'],
  },
  {
    id: 'zewar',
    title: 'Zewar',
    line: 'Traditional Rajasthani silver ornaments for every ceremony',
    image: '/assets/images/bridal_model.jpg',
    segments: ['jhewar'],
  },
  {
    id: 'murti',
    title: '999 Silver Murti',
    line: 'Ganesh, Laxmi and more in pure 999 silver',
    image: '/assets/images/card_silver_articles.jpg',
    segments: ['murti'],
  },
  {
    id: 'bartan',
    title: 'Silver Bartan',
    line: 'Thali, glass, katori and puja articles',
    image: '/assets/images/ganesha.jpg',
    segments: ['bartan'],
  },
  {
    id: 'coins',
    title: 'Silver Coins',
    line: '5 g to 100 g coins for festivals and gifting',
    image: '/assets/images/card_gift_items.jpg',
    segments: ['coin'],
  },
  {
    id: 'gifting',
    title: 'Gifting & Gold Foil',
    line: 'Frames, German silver and gold foil keepsakes',
    image: null,
    segments: ['gifting', 'gold'],
  },
];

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
    title: 'Priced by weight, openly',
    text: "Weight pieces are priced at the day's silver rate plus making per gram, written on your bill.",
  },
  {
    title: 'Every piece weighed',
    text: 'Each piece carries its own tag with its net weight, so you know exactly what you buy.',
  },
  {
    title: 'Repairs & polishing',
    text: 'Bring your silver back to us for repairs, polishing and small changes.',
  },
];
