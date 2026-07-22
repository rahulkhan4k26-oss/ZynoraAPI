export interface CatalogProduct {
  id: string;
  sku: string;
  nameBn: string;
  categoryKey: string;
  categoryBn: string;
  price: number;
  originalPrice?: number;
  badgeBn?: 'নতুন এসেছে' | 'সর্বাধিক বিক্রিত' | 'সীমিত স্টক' | 'প্রিমিয়াম কালেকশন';
  sizesBn: string[];
  colorsBn: string[];
  image: string;
  shortDescBn: string;
  featuresBn: string[];
}

export interface CatalogCategory {
  key: string;
  nameBn: string;
  descBn: string;
  iconName: string;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  { key: 'rompers', nameBn: 'বেবি রম্পার', descBn: 'নবজাতক ও শিশুদের জন্য নরম ও আরামদায়ক সফট কটন রম্পার', iconName: 'Baby' },
  { key: 'baby_sets', nameBn: 'বেবি সেট', descBn: '২ ও ৩ পিসের রাজকীয় ও আকর্ষণীয় বেবি ম্যাচিং আউটফিট সেট', iconName: 'Layers' },
  { key: 'tshirts', nameBn: 'টি-শার্ট', descBn: '১০০% সুতি ব্রিদেবল ফ্যাব্রিক ও আকর্ষণীয় প্রিন্টেড টি-শার্ট', iconName: 'Shirt' },
  { key: 'frocks', nameBn: 'ফ্রক', descBn: 'মেয়ে বাবুদের জন্য টিউল লেয়ার্ড ও ফ্লোরাল প্রিন্সেস ফ্রক', iconName: 'Sparkles' },
  { key: 'pants', nameBn: 'প্যান্ট', descBn: 'নরম ইলাস্টিক ওয়েস্ট কটন ও ট্রাউজার প্যান্ট', iconName: 'Scissors' },
  { key: 'newborn', nameBn: 'নবজাতকের পোশাক', descBn: '০-৬ মাস বয়সীদের কেমিক্যাল-ফ্রি সুতি পোশাক ও বডিসুট', iconName: 'Heart' },
  { key: 'winter', nameBn: 'শীতকালীন কালেকশন', descBn: 'হালকা ও ভারী শীতের সফট ফ্লিস উলেন হুডি ও জ্যাকেট', iconName: 'Snowflake' },
  { key: 'accessories', nameBn: 'বেবি অ্যাক্সেসরিজ', descBn: 'কিউট ক্যাপ, মোজা, বিব্স ও জুতার প্রিমিয়াম কালেকশন', iconName: 'Smile' },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // 1. বেবি রম্পার
  {
    id: 'zyn-rmp-101',
    sku: 'ZYN-RMP-101',
    nameBn: 'জিনোরা প্রিমিয়াম কটন ফ্লোরাল বেবি রম্পার',
    categoryKey: 'rompers',
    categoryBn: 'বেবি রম্পার',
    price: 850,
    originalPrice: 1150,
    badgeBn: 'সর্বাধিক বিক্রিত',
    sizesBn: ['0-3 মাস', '3-6 মাস', '6-12 মাস', '1-2 বছর'],
    colorsBn: ['ক্রিম হোয়াইট', 'পেস্টেল পিঙ্ক', 'মিন্ট গ্রিন'],
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
    shortDescBn: '১০০% অর্গানিক কম্বড কটন দিয়ে তৈরি সফট রম্পার। নিচে ডায়াপার চেঞ্জের জন্য মেটাল স্ন্যাপ বাটন যুক্ত।',
    featuresBn: ['নরম কাপড়', 'শিশুর ত্বকের জন্য নিরাপদ', 'আরামদায়ক']
  },
  {
    id: 'zyn-rmp-102',
    sku: 'ZYN-RMP-102',
    nameBn: 'জিনোরা কিউট এনিমেল প্রিন্ট স্লিভলেস রম্পার',
    categoryKey: 'rompers',
    categoryBn: 'বেবি রম্পার',
    price: 790,
    originalPrice: 1050,
    badgeBn: 'নতুন এসেছে',
    sizesBn: ['3-6 মাস', '6-12 মাস', '12-18 মাস'],
    colorsBn: ['লেমন ইয়োলো', 'স্কাই ব্লু'],
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80',
    shortDescBn: 'গরমের দিনে ব্যবহারের জন্য অত্যন্ত ব্রিদেবল ও হালকা ওজনের স্লিভলেস সুতি রম্পার।',
    featuresBn: ['নরম কাপড়', 'শ্বাস-প্রশ্বাস উপযোগী কাপড়', 'প্রিমিয়াম কোয়ালিটি']
  },

  // 2. বেবি সেট
  {
    id: 'zyn-set-201',
    sku: 'ZYN-SET-201',
    nameBn: 'জিনোরা ডেনিম ডাংগরি ও কটন টি-শার্ট ২-পিস সেট',
    categoryKey: 'baby_sets',
    categoryBn: 'বেবি সেট',
    price: 1290,
    originalPrice: 1750,
    badgeBn: 'প্রিমিয়াম কালেকশন',
    sizesBn: ['1-2 বছর', '2-3 বছর', '3-4 বছর'],
    colorsBn: ['ক্ল্যাসিক ব্লু ডেনিম', 'অলিভ গ্রিন'],
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80',
    shortDescBn: 'স্টাইলিশ সফট অর্গানিক ডেনিম ডাংগরি এবং ইনার কটন টি-শার্টের ট্রেন্ডি কম্বো সেট।',
    featuresBn: ['প্রিমিয়াম কোয়ালিটি', 'আরামদায়ক', 'শিশুর ত্বকের জন্য নিরাপদ']
  },
  {
    id: 'zyn-set-202',
    sku: 'ZYN-SET-202',
    nameBn: 'জিনোরা রয়্যাল অরিগামি কটন কুর্ডি ও প্যান্ট সেট',
    categoryKey: 'baby_sets',
    categoryBn: 'বেবি সেট',
    price: 1150,
    originalPrice: 1500,
    badgeBn: 'নতুন এসেছে',
    sizesBn: ['0-6 মাস', '6-12 মাস', '1-2 বছর', '2-3 বছর'],
    colorsBn: ['পেস্টেল অরেঞ্জ', 'পার্ল হোয়াইট'],
    image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80',
    shortDescBn: 'ঐতিহ্যবাহী আকিকা বা অনুষ্ঠানে পরানোর জন্য আরামদায়ক সুতি কুর্তি ও নরম প্যান্ট সেট।',
    featuresBn: ['নরম কাপড়', 'প্রিমিয়াম কোয়ালিটি', 'আরামদায়ক']
  },

  // 3. টি-শার্ট
  {
    id: 'zyn-tsh-301',
    sku: 'ZYN-TSH-301',
    nameBn: 'জিনোরা সফট অর্গানিক কটন টি-শার্ট ৩-পিস প্যাক',
    categoryKey: 'tshirts',
    categoryBn: 'টি-শার্ট',
    price: 990,
    originalPrice: 1350,
    badgeBn: 'সর্বাধিক বিক্রিত',
    sizesBn: ['1-2 বছর', '2-3 বছর', '3-4 বছর', '4-5 বছর'],
    colorsBn: ['মাল্টিকালার কম্বো (৩টি)'],
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    shortDescBn: 'প্রতিদিনের ব্যবহারের জন্য ১০০% কম্বড কটন ৩ পিস টি-শার্ট সেট। কালার গ্যারান্টি।',
    featuresBn: ['শ্বাস-প্রশ্বাস উপযোগী কাপড়', 'নরম কাপড়', 'শিশুর ত্বকের জন্য নিরাপদ']
  },
  {
    id: 'zyn-tsh-302',
    sku: 'ZYN-TSH-302',
    nameBn: 'জিনোরা কিউট কার্টুন এমব্রয়ডারি ফুল স্লিভ টি-শার্ট',
    categoryKey: 'tshirts',
    categoryBn: 'টি-শার্ট',
    price: 590,
    originalPrice: 790,
    badgeBn: 'সীমিত স্টক',
    sizesBn: ['6-12 মাস', '1-2 বছর', '2-3 বছর'],
    colorsBn: ['অফ-হোয়াইট', 'রয়্যাল ব্লু'],
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80',
    shortDescBn: 'হালকা ঠান্ডার দিনে বা এসি রুমে পরানোর জন্য ফুল হাতা সুতি টি-শার্ট।',
    featuresBn: ['নরম কাপড়', 'আরামদায়ক', 'প্রিমিয়াম কোয়ালিটি']
  },

  // 4. ফ্রক
  {
    id: 'zyn-frk-401',
    sku: 'ZYN-FRK-401',
    nameBn: 'জিনোরা প্রিন্সেস লেয়ার্ড টিউল পার্টি ফ্রক',
    categoryKey: 'frocks',
    categoryBn: 'ফ্রক',
    price: 1450,
    originalPrice: 1990,
    badgeBn: 'প্রিমিয়াম কালেকশন',
    sizesBn: ['1-2 বছর', '2-3 বছর', '3-4 বছর', '4-5 বছর'],
    colorsBn: ['বেবি পিঙ্ক', 'ক্যান্ডি রেড', 'লেভেন্ডার'],
    image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=800&q=80',
    shortDescBn: 'ভেতরে ১০০% নরম সুতি আস্তর যুক্ত প্রিন্সেস লুকের গ্ল্যামারাস টিউল ফ্রক।',
    featuresBn: ['প্রিমিয়াম কোয়ালিটি', 'শিশুর ত্বকের জন্য নিরাপদ', 'আরামদায়ক']
  },
  {
    id: 'zyn-frk-402',
    sku: 'ZYN-FRK-402',
    nameBn: 'জিনোরা ফ্লোরাল কটন সামার ক্যাজুয়াল ফ্রক',
    categoryKey: 'frocks',
    categoryBn: 'ফ্রক',
    price: 790,
    originalPrice: 1050,
    badgeBn: 'নতুন এসেছে',
    sizesBn: ['0-6 মাস', '6-12 মাস', '1-2 বছর', '2-3 বছর'],
    colorsBn: ['সানফ্লাওয়ার ইয়োলো', 'পীচ গ্রিন'],
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80',
    shortDescBn: 'গরমের দিনে ব্যবহারের জন্য হালকা ফ্লোরাল প্রিন্ট ১০০% সফট কটন ফ্রক।',
    featuresBn: ['নরম কাপড়', 'শ্বাস-প্রশ্বাস উপযোগী কাপড়', 'আরামদায়ক']
  },

  // 5. প্যান্ট
  {
    id: 'zyn-pnt-501',
    sku: 'ZYN-PNT-501',
    nameBn: 'জিনোরা আল্ট্রা-সফট ইলাস্টিক কটন জগার প্যান্ট ৩-পিস',
    categoryKey: 'pants',
    categoryBn: 'প্যান্ট',
    price: 890,
    originalPrice: 1200,
    badgeBn: 'সর্বাধিক বিক্রিত',
    sizesBn: ['0-6 মাস', '6-12 মাস', '1-2 বছর', '2-3 বছর'],
    colorsBn: ['হালকা গ্রে', 'নেভি ব্লু', 'অলিভ'],
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    shortDescBn: 'কোমরে কোনো শক্ত দাগ না বসে সেজন্য মেমোরি সফট ইলাস্টিক যুক্ত ট্রাউজার ৩ পিস সেট।',
    featuresBn: ['নরম কাপড়', 'আরামদায়ক', 'শিশুর ত্বকের জন্য নিরাপদ']
  },

  // 6. নবজাতকের পোশাক
  {
    id: 'zyn-nbw-601',
    sku: 'ZYN-NBW-601',
    nameBn: 'জিনোরা নিউবর্ন ওয়েলকাম কিট (৭-পিস লাক্সারি সেট)',
    categoryKey: 'newborn',
    categoryBn: 'নবজাতকের পোশাক',
    price: 1850,
    originalPrice: 2400,
    badgeBn: 'প্রিমিয়াম কালেকশন',
    sizesBn: ['0-3 মাস'],
    colorsBn: ['পিওর হোয়াইট', 'সফট পেস্টেল পিঙ্ক', 'সফট আকাশি'],
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
    shortDescBn: 'নতুন অতিথির প্রথম পোশাকের জন্য বডিসুট, ক্যাপ, মিতেন, মোজা, নেপকিন ও বিভ সমন্বিত ৭ পিস সেট।',
    featuresBn: ['১০০% কেমিক্যাল-ফ্রি', 'শিশুর ত্বকের জন্য নিরাপদ', 'প্রিমিয়াম কোয়ালিটি']
  },

  // 7. শীতকালীন কালেকশন
  {
    id: 'zyn-wnt-701',
    sku: 'ZYN-WNT-701',
    nameBn: 'জিনোরা উলেন ফ্লিস বেবি ফ্লফি হুডি জ্যাকেট',
    categoryKey: 'winter',
    categoryBn: 'শীতকালীন কালেকশন',
    price: 1250,
    originalPrice: 1650,
    badgeBn: 'সীমিত স্টক',
    sizesBn: ['6-12 মাস', '1-2 বছর', '2-3 বছর', '3-4 বছর'],
    colorsBn: ['টেডি ব্রাউন', 'সফট ক্রিম', 'পিঙ্ক'],
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80',
    shortDescBn: 'ভিতরে সফট ফ্লিস লাইনিং ও খরগোশের কানের মতো কিউট হুডি যুক্ত উলেন জ্যাকেট।',
    featuresBn: ['উষ্ণ ও নরম', 'প্রিমিয়াম কোয়ালিটি', 'আরামদায়ক']
  },

  // 8. বেবি অ্যাক্সেসরিজ
  {
    id: 'zyn-acc-801',
    sku: 'ZYN-ACC-801',
    nameBn: 'জিনোরা সফট কটন বেবি ক্যাপ, সোয়্যাড জুতো ও বিব্স কম্বো',
    categoryKey: 'accessories',
    categoryBn: 'বেবি অ্যাক্সেসরিজ',
    price: 650,
    originalPrice: 890,
    badgeBn: 'নতুন এসেছে',
    sizesBn: ['0-6 মাস', '6-12 মাস'],
    colorsBn: ['হোয়াইট ও পিঙ্ক', 'হোয়াইট ও ব্লু'],
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80',
    shortDescBn: 'শিশুর আরাম ও সুরক্ষায় হাইপো-অ্যালার্জেনিক সফট সুতি ক্যাপ, ফুটওয়্যার ও সুতি বিব্স সেট।',
    featuresBn: ['নরম কাপড়', 'শিশুর ত্বকের জন্য নিরাপদ', 'আরামদায়ক']
  }
];

export const CATALOG_HEADER_INFO = {
  brandName: 'ZYNORA ONLINE SHOP',
  brandNameBn: 'জিনোরা অনলাইন শপ',
  catalogTitleBn: 'জিনোরা বেবি ক্লথিং কালেকশন ২০২৬',
  catalogSubtitleBn: 'স্টাইল, আরাম ও গুণগত মানের নিখুঁত সমন্বয়',
  primaryColor: '#FF2D2D',
  secondaryColor: '#000000',
  backgroundColor: '#FFFFFF',
  lightGrayColor: '#F8F8F8',
  phone: '01700-000000',
  whatsapp: '+880 1700-000000',
  website: 'www.zynora.shop',
  facebook: 'facebook.com/zynora.shop',
  instagram: '@zynora_baby_fashion',
  features: [
    { text: 'নরম কাপড়', desc: '১০০% কম্বড সফট কটন' },
    { text: 'শিশুর ত্বকের জন্য নিরাপদ', desc: 'অর্গানিক ও কেমিক্যাল-ফ্রি' },
    { text: 'প্রিমিয়াম কোয়ালিটি', desc: 'দীর্ঘস্থায়ী রঙ ও ফিনিশিং' },
    { text: 'আরামদায়ক', desc: 'হালকা ও নিখুঁত ফিটিং' },
    { text: 'শ্বাস-প্রশ্বাস উপযোগী কাপড়', desc: 'সর্বোচ্চ ওয়াশ কমফোর্ট' }
  ]
};
