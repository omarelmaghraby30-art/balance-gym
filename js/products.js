const PRODUCTS = {
  'scitec-whey': {
    id: 'scitec-whey',
    name: '100% Whey Protein Professional',
    brand: 'Scitec Nutrition',
    category: 'protein',
    categoryLabel: 'Protein',
    image: 'protein/download.jpg',
    flavor: 'Chocolate',
    desc: 'Whey protein blend enriched with extra amino acids and digestive enzymes for high bio-availability.',
    specs: ['Whey Isolate', 'Amino Acid Matrix', 'Digestive Enzymes'],
    prices: { 40: 1450, 80: 2650 }
  },
  'prot3in-fusion': {
    id: 'prot3in-fusion',
    name: 'PROT3IN FUSION+',
    brand: 'Dr Dean St Mart',
    category: 'protein',
    categoryLabel: 'Protein',
    image: 'protein/download (1).jpg',
    flavor: 'Milk Chocolate',
    desc: 'Premium protein blend to build lean muscle mass and accelerate muscle recovery.',
    specs: ['Protein Matrix', 'High Quality', 'Great Taste'],
    prices: { 40: 1380, 80: 2500 }
  },
  'whey-regime': {
    id: 'whey-regime',
    name: 'Whey Regime',
    brand: 'Ultimate Nutrition',
    category: 'protein',
    categoryLabel: 'Protein',
    image: 'protein/download (2).jpg',
    flavor: 'Brazilian Chocolate',
    desc: 'Pure whey protein — 24g protein & 5.5g BCAAs per serving with zero added sugar.',
    specs: ['24g Protein', 'Zero Sugar', '5.5g BCAAs'],
    prices: { 40: 1500, 80: 2750 }
  },
  'stance-clear': {
    id: 'stance-clear',
    name: 'CLEAR Whey Isolate',
    brand: 'Stance Supplements',
    category: 'protein',
    categoryLabel: 'Protein',
    image: 'protein/download (3).jpg',
    flavor: 'Strawberry Berry',
    desc: 'Rapidly absorbing clear whey isolate, ultra-light on stomach and ideal post-workout.',
    specs: ['Whey Isolate', 'Rapid Absorption', 'Light Digestion'],
    prices: { 40: 1600, 80: 2900 }
  },
  'nutrabio-isolate': {
    id: 'nutrabio-isolate',
    name: 'Whey Protein Isolate',
    brand: 'NutraBio',
    category: 'protein',
    categoryLabel: 'Protein',
    image: 'protein/download (4).jpg',
    flavor: 'Gourmet Chocolate',
    desc: '100% Pure Whey Protein Isolate with full label transparency. Zero fillers, zero spiking.',
    specs: ['100% Pure Isolate', 'Zero Fillers', 'Non-GMO'],
    prices: { 40: 1700, 80: 3100 }
  },
  'on-gold-chocolate': {
    id: 'on-gold-chocolate',
    name: 'Gold Standard 100% Whey',
    brand: 'Optimum Nutrition',
    category: 'protein',
    categoryLabel: 'Protein',
    image: 'protein/download (5).jpg',
    flavor: 'Double Rich Chocolate',
    desc: 'The world\'s #1 best-selling whey protein — 24g premium whey protein & 5.5g BCAAs per serving.',
    specs: ['24g Protein', 'Whey Isolate', '5.5g BCAAs'],
    prices: { 40: 1800, 80: 3200 }
  },
  'on-gold-white': {
    id: 'on-gold-white',
    name: 'Gold Standard 100% Whey',
    brand: 'Optimum Nutrition',
    category: 'protein',
    categoryLabel: 'Protein',
    image: 'protein/images.jpg',
    flavor: 'White Chocolate',
    desc: 'Original Gold Standard 100% Whey in delicious White Chocolate flavor.',
    specs: ['24g Protein', 'White Chocolate', 'Whey Isolate'],
    prices: { 40: 1800, 80: 3200 }
  },
  'crea-power': {
    id: 'crea-power',
    name: 'Crea Power Monohydrate',
    brand: 'Crea Power',
    category: 'creatine',
    categoryLabel: 'Creatine',
    image: 'creatine/download.jpg',
    flavor: 'Unflavored',
    desc: 'Pure creatine monohydrate — 5g per serving with zero added sugar or fillers.',
    specs: ['5g per serving', 'Zero Sugar', 'Monohydrate'],
    prices: { 40: 450, 80: 780 }
  },
  'red-rex': {
    id: 'red-rex',
    name: 'Red Rex Creatine Monohydrate',
    brand: 'Big Ramy Labs',
    category: 'creatine',
    categoryLabel: 'Creatine',
    image: 'creatine/download (1).jpg',
    flavor: 'Unflavored',
    desc: '5000mg pure creatine monohydrate engineered for massive muscle strength and endurance gains.',
    specs: ['5000mg Pure', 'Big Ramy Series', 'Power & Muscle'],
    prices: { 40: 520, 80: 900 }
  },
  'on-creatine': {
    id: 'on-creatine',
    name: 'Micronized Creatine Powder',
    brand: 'Optimum Nutrition',
    category: 'creatine',
    categoryLabel: 'Creatine',
    image: 'creatine/download (2).jpg',
    flavor: 'Unflavored',
    desc: '100% pure micronized creatine monohydrate to support muscle power, strength, and explosive energy.',
    specs: ['5g Pure Creatine', 'Micronized', 'Unflavored'],
    prices: { 40: 480, 80: 850 }
  },
  'notion-creatine': {
    id: 'notion-creatine',
    name: 'Creatine Monohydrate',
    brand: 'Notion',
    category: 'creatine',
    categoryLabel: 'Creatine',
    image: 'creatine/download (3).jpg',
    flavor: 'Unflavored',
    desc: 'High quality creatine monohydrate supporting peak power, performance, and muscle growth.',
    specs: ['Monohydrate', 'Power & Muscle', 'Pure Grade'],
    prices: { 40: 420, 80: 750 }
  },
  'tractor-creatine': {
    id: 'tractor-creatine',
    name: 'Tractor Creatine',
    brand: 'Tractor Nutrition',
    category: 'creatine',
    categoryLabel: 'Creatine',
    image: 'creatine/download (4).jpg',
    flavor: 'Unflavored',
    desc: '100% micronized creatine monohydrate — rapid solubility and proven muscle strength support.',
    specs: ['Micronized', '100% Pure', 'Unflavored'],
    prices: { 40: 400, 80: 700 }
  },
  'muscle-garage-creatine': {
    id: 'muscle-garage-creatine',
    name: 'Micronized Creatine',
    brand: 'Muscle Garage',
    category: 'creatine',
    categoryLabel: 'Creatine',
    image: 'creatine/images.jpg',
    flavor: 'Unflavored',
    desc: 'Ultra pure HPLC-tested creatine monohydrate — 3g pure creatine per serving.',
    specs: ['HPLC Tested', 'Ultra Pure', '3g / Serving'],
    prices: { 40: 380, 80: 650 }
  },
  'sandhus-creatine': {
    id: 'sandhus-creatine',
    name: 'German Creapure Creatine',
    brand: 'Sandhus Sports',
    category: 'creatine',
    categoryLabel: 'Creatine',
    image: 'creatine/images (1).jpg',
    flavor: 'Unflavored',
    desc: 'German-made Creapure — the world standard for purest creatine monohydrate.',
    specs: ['Creapure Certified', 'Made in Germany', 'Ultra Pure'],
    prices: { 40: 550, 80: 950 }
  },
  'raw-creatine': {
    id: 'raw-creatine',
    name: 'Creatine Monohydrate',
    brand: 'RAW',
    category: 'creatine',
    categoryLabel: 'Creatine',
    image: 'creatine/images (2).jpg',
    flavor: 'Unflavored',
    desc: '100% pure creatine monohydrate — 5g per serving, Informed Sport certified.',
    specs: ['5g / Serving', 'Informed Sport', '100% Pure'],
    prices: { 40: 430, 80: 760 }
  }
};

const PROTEIN_IDS = [
  'scitec-whey', 'prot3in-fusion', 'whey-regime', 'stance-clear',
  'nutrabio-isolate', 'on-gold-chocolate', 'on-gold-white'
];

const CREATINE_IDS = [
  'crea-power', 'red-rex', 'on-creatine', 'notion-creatine',
  'tractor-creatine', 'muscle-garage-creatine', 'sandhus-creatine', 'raw-creatine'
];
