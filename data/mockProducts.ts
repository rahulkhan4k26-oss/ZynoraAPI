import { Product } from '../types/ecommerce';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'babu-prod-101',
    sku: 'BABY-FROCK-001',
    title: 'Zynora Soft Cotton Floral Baby Girl Party Frock',
    titleBn: 'জাইনোরা ১০০% সফট কটন ফ্লোরাল বেবি গার্ল পার্টি ফ্রক',
    category: 'girls_clothing',
    categoryBn: 'গার্লস ড্রেস ও ফ্রক',
    price: 890,
    originalPrice: 1250,
    rating: 4.9,
    reviewCount: 128,
    salesCount: 650,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80',
    stockStatus: 'in_stock',
    isHot: true,
    isFeatured: true,
    descriptionBn: 'জাইনোরা এর প্রিমিয়াম কোয়ালিটির ১০০% সফট কটন বেবি গার্লস পার্টি ফ্রক। অত্যন্ত নরম ও আরামদায়ক কাপড়ে তৈরি যা বাচ্চার সংবেদনশীল ত্বকের জন্য পুরোপুরি নিরাপদ।',
    featuresBn: [
      '১০০% প্রিমিয়াম কম্বড সফট কটন কাপর',
      'ত্বকে কোনো চুলকানি বা ইরিটেশন হয় না',
      'হাতে ও ওয়াশিং মেশিনে ওয়াশ করা সহজ',
      'আকার: ০-৬ মাস, ৬-১২ মাস, ১-২ বছর, ২-৩ বছর'
    ],
    options: [
      {
        name: 'Size',
        nameBn: 'সাইজ (বয়স)',
        values: ['০-৬ মাস', '৬-১২ মাস', '১-২ বছর', '২-৩ বছর']
      }
    ],
    reviews: [
      {
        id: 'rev-101-1',
        reviewerName: 'সানজিদা ইসলাম',
        rating: 5,
        date: '২০ জুলাই ২০২৬',
        location: 'উত্তরা, ঢাকা',
        commentBn: 'আমার ১ বছরের মেয়ের জন্য বানিয়েছিলাম। কাপড়টা অসাধারণ সফট! একদম ছবিটার মতোই সুন্দর দেখাচ্ছে। বাবু পরার পর অনেক খুশি।',
        verifiedPurchase: true
      },
      {
        id: 'rev-101-2',
        reviewerName: 'ফারজানা আক্তার',
        rating: 5,
        date: '১৮ জুলাই ২০২৬',
        location: 'ধানমন্ডি, ঢাকা',
        commentBn: 'বাবু ক্লোথিং এর ড্রেসের ফিটিং এবং ফিনিশিং সত্যিই খুব প্রিমিয়াম। পরের দিনই ক্যাশ অন ডেলিভারিতে পেয়ে গেছি।',
        verifiedPurchase: true
      },
      {
        id: 'rev-101-3',
        reviewerName: 'নুসরাত জাহান',
        rating: 4,
        date: '১৫ জুলাই ২০২৬',
        location: 'পাহাড়তলী, চট্টগ্রাম',
        commentBn: 'কাপড়টা খুব ভালো কিন্তু সাইজটা একটু বড় লেগেছিল। পরে এক্সচেঞ্জ করে নেওয়া সহজ ছিল। সার্ভিস অনেক ভালো।',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'babu-prod-102',
    sku: 'BOYS-SET-102',
    title: "Babu Clothing Boys Cotton Denim Dungaree & T-Shirt Set",
    titleBn: 'বাবু ক্লোথিং কিউট বয়েজ কটন ডে নিম ডাংগরি ও টি-শার্ট সেট',
    category: 'boys_clothing',
    categoryBn: 'বয়েজ শার্ট ও আউটফিট',
    price: 990,
    originalPrice: 1450,
    rating: 4.8,
    reviewCount: 94,
    salesCount: 480,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80',
    stockStatus: 'in_stock',
    isHot: true,
    isFeatured: true,
    descriptionBn: 'ছেলে বাবুদের জন্য স্টাইলিশ ও রাজকীয় কটন ডেনিম ডাংগরি সঙ্গে সফট ইনার টি-শার্ট কম্বো। ছোট বাবুকে লাগবে কিউট এবং ছবি তোলার জন্য সেরা।',
    featuresBn: [
      'সফট অর্গানিক ডেনিম এবং সুতি টি-শার্ট',
      'অ্যাডজাস্টেবল শোল্ডার স্ট্র্যাপ',
      'বাচ্চার হাঁটাচলা ও খেলার জন্য ফ্লেক্সিবল ও আরামদায়ক',
      'সাইজ: ১-২ বছর, ২-৩ বছর, ৩-৪ বছর, ৪-৫ বছর'
    ],
    options: [
      {
        name: 'Size',
        nameBn: 'সাইজ (বয়স)',
        values: ['১-২ বছর', '২-৩ বছর', '৩-৪ বছর', '৪-৫ বছর']
      }
    ],
    reviews: [
      {
        id: 'rev-102-1',
        reviewerName: 'মাহমুদুল হাসান',
        rating: 5,
        date: '১৯ জুলাই ২০২৬',
        location: 'মিরপুর, ঢাকা',
        commentBn: 'আমার ছেলের জন্মদিনের জন্য অডার করেছিলাম। সবাই জামাটা দেখে প্রশংসা করেছে! কাপড়ের মান ১০ এ ১০।',
        verifiedPurchase: true
      },
      {
        id: 'rev-102-2',
        reviewerName: 'রাবেয়া সুলতানা',
        rating: 5,
        date: '১৪ জুলাই ২০২৬',
        location: 'রাজশাহী সদর',
        commentBn: 'বাবু ক্লোথিং থেকে প্রথমবার কেনাকাটা করলাম। প্যাকিং এবং কাপড়ের সফটনেস অনেক পছন্দ হয়েছে।',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'babu-prod-103',
    sku: 'INFANT-ROMPER-103',
    title: 'Babu Clothing Newborn Baby Cotton Romper Onesie 3-Pack',
    titleBn: 'বাবু ক্লোথিং নিউবর্ন বেবি কটন কিউট রম্পার ৩ পিস সেট',
    category: 'baby_dress',
    categoryBn: 'বেবি ড্রেস ও রম্পার',
    price: 1150,
    originalPrice: 1600,
    rating: 5.0,
    reviewCount: 156,
    salesCount: 890,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
    stockStatus: 'in_stock',
    isHot: true,
    isFeatured: true,
    descriptionBn: 'নবজাতক বাবুদের জন্য বিশেষভবে ডিজাইন করা ৩ পিসের ১০০% কেমিক্যাল-ফ্রি সফট অর্গানিক সুতি রম্পার সেট। ডায়াপার পরিবর্তন করার সহজ বটম বাটন সিস্টেম।',
    featuresBn: [
      '১০০% অর্গানিক ব্রিদেবল সুতি কাপড়',
      'সহজে ডায়াপার পরিবর্তনের জন্য বটম স্ন্যাপ বাটন',
      'কিউট কার্টুন প্রিন্ট যা উঠবে না',
      'সাইজ: 0-3 মাস, 3-6 মাস, 6-12 মাস'
    ],
    options: [
      {
        name: 'Size',
        nameBn: 'সাইজ',
        values: ['0-3 মাস', '3-6 মাস', '6-12 মাস']
      }
    ],
    reviews: [
      {
        id: 'rev-103-1',
        reviewerName: 'তানিয়া রহমান',
        rating: 5,
        date: '২১ জুলাই ২০২৬',
        location: 'গাজীপুর',
        commentBn: 'আমার ১ মাসের বাচ্চার গায়ের চামড়া খুব ডেলিকেট। এই রম্পারগুলো পরানোর পর বাবু একদম শান্ত হয়ে ঘুমায়। অসংখ্য ধন্যবাদ!',
        verifiedPurchase: true
      },
      {
        id: 'rev-103-2',
        reviewerName: 'শারমিন আক্তার',
        rating: 5,
        date: '১৭ জুলাই ২০২৬',
        location: 'কুমিল্লা',
        commentBn: 'গিফট করার জন্য কিনেছিলাম। প্রেজেন্টেশন এবং কটন কোয়ালিটি খুব হাই লেভেলের।',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'babu-prod-104',
    sku: 'BOYS-PANJABI-104',
    title: 'Babu Clothing Exclusive Cotton Panjabi & Pajama Set for Boys',
    titleBn: 'বাবু ক্লোথিং এক্সক্লুসিভ বেবি বয়েজ সুতি পাঞ্জাবি ও পায়জামা সেট',
    category: 'boys_clothing',
    categoryBn: 'বয়েজ শার্ট ও আউটফিট',
    price: 1250,
    originalPrice: 1750,
    rating: 4.9,
    reviewCount: 88,
    salesCount: 520,
    image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80',
    stockStatus: 'in_stock',
    isHot: false,
    isFeatured: true,
    descriptionBn: 'উৎসব, আকিকা বা বিশেষ অনুষ্ঠানে ছোট বাবুদের ঐতিহ্যবাহী সাজে সাজাতে সফট কটন এমব্রয়ডারি পাঞ্জাবি এবং আরামদায়ক পায়জামা সেঁট।',
    featuresBn: [
      'সফট আড়ং কটন ফেব্রিক্স',
      'গলায় সুক্ষ্ম হাতের কারুকাজ',
      'নরম ইলাস্টিক ওয়েস্ট পায়জামা',
      'সাইজ: ১-২ বছর, ২-৩ বছর, ৩-৪ বছর, ৪-৫ বছর, ৫-৬ বছর'
    ],
    options: [
      {
        name: 'Size',
        nameBn: 'সাইজ (বয়স)',
        values: ['১-২ বছর', '২-৩ বছর', '৩-৪ বছর', '৪-৫ বছর', '৫-৬ বছর']
      }
    ],
    reviews: [
      {
        id: 'rev-104-1',
        reviewerName: 'আরিফুল ইসলাম',
        rating: 5,
        date: '১৫ জুলাই ২০২৬',
        location: 'সিলেট সদর',
        commentBn: 'ঈদ ও জুম্মার নামাজের জন্য ছেলের জন্য নিয়েছিলাম। পায়জামার রাবারটা অনেক সফট, পেটে দাগ বসে না। পাঞ্জাবির রঙ লালটা দেখতে চমত্কার।',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'babu-prod-105',
    sku: 'GIRLS-PARTY-105',
    title: 'Babu Clothing Princess Tulle Layered Girls Party Dress',
    titleBn: 'বাবু ক্লোথিং প্রিন্সেস টিউল লেয়ার্ড গ্ল্যামারাস গার্লস ড্রেস',
    category: 'girls_clothing',
    categoryBn: 'গার্লস ড্রেস ও ফ্রক',
    price: 1390,
    originalPrice: 1950,
    rating: 4.9,
    reviewCount: 112,
    salesCount: 430,
    image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=800&q=80',
    stockStatus: 'in_stock',
    isHot: true,
    isFeatured: false,
    descriptionBn: 'প্রিন্সেস ডিজাইনের লেয়ার্ড পার্টি গাউন। ভেতরের অংশ ১০০% সুতি লাইনিং দেওয়া আছে যেন বাচ্চার শরীরে সফট ও কমফোর্টেবল থাকে।',
    featuresBn: [
      'ভেতরে সম্পূর্ণ সুতি ইনার লাইনিং',
      'পিছনে ব্যাক চেইন ও বেল্ট অ্যাডজাস্টমেন্ট',
      'পরী বা প্রিন্সেসের মতো রাজকীয় লুক'
    ],
    options: [
      {
        name: 'Size',
        nameBn: 'সাইজ (বয়স)',
        values: ['২-৩ বছর', '৩-৪ বছর', '৪-৫ বছর', '৫-৬ বছর']
      }
    ],
    reviews: [
      {
        id: 'rev-105-1',
        reviewerName: 'মেহজাবিন চৌধুরী',
        rating: 5,
        date: '১২ জুলাই ২০২৬',
        location: 'বসুন্ধরা, ঢাকা',
        commentBn: 'আমার মেয়ে পরে সারাদিন নাচানাচি করেছে, এতটুকু অস্বস্তি হয়নি কারণ ভেতরে সুতি কাপড় দেওয়া আছে। অনেক থ্যাংকস বাবু ক্লোথিং!',
        verifiedPurchase: true
      }
    ]
  },
  {
    id: 'babu-prod-106',
    sku: 'BABY-SUMMER-106',
    title: 'Babu Clothing Summer Special Unisex Baby Bodysuit Set',
    titleBn: 'বাবু ক্লোথিং সামার স্পেশাল কমফোর্ট বেবি বডিসুট ২ পিস সেট',
    category: 'baby_dress',
    categoryBn: 'বেবি ড্রেস ও রম্পার',
    price: 690,
    originalPrice: 950,
    rating: 4.8,
    reviewCount: 74,
    salesCount: 710,
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    stockStatus: 'in_stock',
    isHot: false,
    isFeatured: false,
    descriptionBn: 'গরমের দিনে বাবুদের স্বস্তিময় রাখতে হালকা পাতলা পাতলা অর্গানিক কটন বডিসুট। হালকা কালার শেইড ও কিউট কাটআউট।',
    featuresBn: [
      'পাতলা ও হাওয়া চলাচলকারী সফট ফেব্রিক',
      'ঘাম শোষণে অত্যন্ত কার্যকর',
      'সহজ ধোয়া ও দ্রুত শুকায়'
    ],
    options: [
      {
        name: 'Size',
        nameBn: 'সাইজ (বয়স)',
        values: ['০-৬ মাস', '৬-১২ মাস', '১-২ বছর']
      }
    ],
    reviews: [
      {
        id: 'rev-106-1',
        reviewerName: 'কামরুন নাহার',
        rating: 5,
        date: '১০ জুলাই ২০২৬',
        location: 'বগুড়া',
        commentBn: 'গরমের দিনে ছোট বাবুর জন্য এই জামাগুলোর বিকল্প নেই। প্রাইজ হিসেবে কোয়ালিটি অনেক বেশি ভালো।',
        verifiedPurchase: true
      }
    ]
  }
];

export const BANGLADESH_DISTRICTS = [
  'ঢাকা (Dhaka)',
  'চট্টগ্রাম (Chittagong)',
  'সিলেট (Sylhet)',
  'রাজশাহী (Rajshahi)',
  'খুলনা (Khulna)',
  'বরিশাল (Barisal)',
  'রংপুর (Rangpur)',
  'ময়মনসিংহ (Mymensingh)',
  'গাজীপুর (Gazipur)',
  'নারায়ণগঞ্জ (Narayanganj)',
  'কুমিল্লা (Comilla)',
  'নোয়াখালী (Noakhali)',
  'ফেনী (Feni)',
  'বগুড়া (Bogra)',
  'পাবনা (Pabna)',
  'যশোর (Jessore)',
  'কুষ্টিয়া (Kushtia)',
  'দিনাজপুর (Dinajpur)',
  'টাঙ্গাইল (Tangail)',
  'কক্সবাজার (Cox\'s Bazar)',
  'অন্যান্য সকল জেলা (Other Districts)'
];
