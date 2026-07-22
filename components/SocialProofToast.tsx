'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, X, Eye, Flame, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { Product } from '../types/ecommerce';
import { MOCK_PRODUCTS } from '../data/mockProducts';

interface NotificationItem {
  id: string;
  type: 'order' | 'review';
  customerName: string;
  location: string;
  categoryLabel: 'বাচ্চাদের ড্রেস' | 'মেয়ে বাবুর ড্রেস' | 'ছেলে বাবুর ড্রেস';
  productTitle: string;
  productImage: string;
  timeAgo: string;
  rating?: number;
  reviewComment?: string;
  productId?: string;
}

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    type: 'order',
    customerName: 'তানজিলা বেগম',
    location: 'উত্তরা, ঢাকা',
    categoryLabel: 'মেয়ে বাবুর ড্রেস',
    productTitle: 'প্রিমিয়াম পার্টি ওয়্যার ফ্যান্সি ফ্রক',
    productImage: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=400&auto=format&fit=crop',
    timeAgo: '২ মিনিট আগে',
    productId: 'prod-1'
  },
  {
    id: 'n2',
    type: 'review',
    customerName: 'মাহমুদুল হাসান',
    location: 'ধানমন্ডি, ঢাকা',
    categoryLabel: 'ছেলে বাবুর ড্রেস',
    productTitle: 'স্মার্ট বয়েজ কালেকশন কটন শার্ট ও প্যান্ট সেট',
    productImage: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=400&auto=format&fit=crop',
    timeAgo: '৫ মিনিট আগে',
    rating: 5,
    reviewComment: 'কাপড়ের কোয়ালিটি অনেক সফট! আমার ৩ বছরের ছেলের গায়ে খুব সুন্দর মানিয়েছে।',
    productId: 'prod-2'
  },
  {
    id: 'n3',
    type: 'order',
    customerName: 'নাসরিন সুলতানা',
    location: 'হালিশহর, চট্টগ্রাম',
    categoryLabel: 'বাচ্চাদের ড্রেস',
    productTitle: 'বেবি ইমপোর্টেড সফট কটন রম্পার সুইট সেট',
    productImage: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=400&auto=format&fit=crop',
    timeAgo: '৭ মিনিট আগে',
    productId: 'prod-3'
  },
  {
    id: 'n4',
    type: 'review',
    customerName: 'ফারজানা আক্তার',
    location: 'জিন্দাবাজার, সিলেট',
    categoryLabel: 'মেয়ে বাবুর ড্রেস',
    productTitle: 'রয়েল ট্রেডিশনাল কিডস কাঞ্জিভরাম লেহেঙ্গা',
    productImage: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=400&auto=format&fit=crop',
    timeAgo: '১২ মিনিট আগে',
    rating: 5,
    reviewComment: 'ছবিতে যেমন দেখেছি হুবহু সেরকমই পেয়েছি। থ্যাংক ইউ জাইনোরা!',
    productId: 'prod-5'
  },
  {
    id: 'n5',
    type: 'order',
    customerName: 'রফিকুল ইসলাম',
    location: 'বোয়ালিয়া, রাজশাহী',
    categoryLabel: 'ছেলে বাবুর ড্রেস',
    productTitle: 'কিডস প্রিমিয়াম এথনিক কোটি পাঞ্জাবি সেট',
    productImage: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?q=80&w=400&auto=format&fit=crop',
    timeAgo: '১৫ মিনিট আগে',
    productId: 'prod-4'
  },
  {
    id: 'n6',
    type: 'review',
    customerName: 'সাবরিনা জাহান',
    location: 'মিরপুর-১০, ঢাকা',
    categoryLabel: 'বাচ্চাদের ড্রেস',
    productTitle: 'কিডস কমফোর্ট সামার ডেনিম আউটফিট সেট',
    productImage: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=400&auto=format&fit=crop',
    timeAgo: '১৮ মিনিট আগে',
    rating: 5,
    reviewComment: 'খুব দ্রুত ডেলিভারি পেয়েছি। কাপড়ের কালার কোয়ালিটি এক কথায় অসাধারণ।',
    productId: 'prod-6'
  }
];

interface SocialProofToastProps {
  onQuickViewProduct?: (product: Product) => void;
  lang?: 'bn' | 'en';
}

export const SocialProofToast: React.FC<SocialProofToastProps> = ({
  onQuickViewProduct,
  lang = 'bn',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Live Visitor Counter State
  const [liveVisitors, setLiveVisitors] = useState(38);

  // Fluctuating active live visitor counter realistically
  useEffect(() => {
    const visitorInterval = setInterval(() => {
      setLiveVisitors((prev) => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + change;
        return next < 22 ? 24 : next > 65 ? 58 : next;
      });
    }, 4000);

    return () => clearInterval(visitorInterval);
  }, []);

  // Popup notification rotation logic
  useEffect(() => {
    if (isDismissed) return;

    // Show initial popup after 3 seconds
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    // Rotate popup every 10 seconds
    const interval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % MOCK_NOTIFICATIONS.length);
        setIsVisible(true);
      }, 600); // smooth hide then reveal next
    }, 9000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isDismissed]);

  const currentNotif = MOCK_NOTIFICATIONS[currentIndex];

  const handleProductClick = () => {
    if (currentNotif.productId && onQuickViewProduct) {
      const found = MOCK_PRODUCTS.find((p) => p.id === currentNotif.productId);
      if (found) {
        onQuickViewProduct(found);
      }
    }
  };

  return (
    <>
      {/* Floating Bottom-Left Popup Notification */}
      {!isDismissed && (
        <div
          className={`fixed bottom-4 left-4 z-40 max-w-xs sm:max-w-sm w-full transition-all duration-500 transform ${
            isVisible
              ? 'translate-y-0 opacity-100 scale-100'
              : 'translate-y-8 opacity-0 scale-95 pointer-events-none'
          }`}
        >
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-3.5 shadow-2xl border border-gray-200/80 relative overflow-hidden group">
            {/* Top Accent Stripe */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF2D2C] via-amber-400 to-emerald-500" />

            {/* Dismiss Close Button */}
            <button
              onClick={() => setIsDismissed(true)}
              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-400 hover:text-gray-700 flex items-center justify-center transition"
              title="বন্ধ করুন"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-start gap-3">
              {/* Thumbnail Image */}
              <div
                onClick={handleProductClick}
                className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shrink-0 cursor-pointer group-hover:scale-105 transition-transform"
              >
                <img
                  src={currentNotif.productImage}
                  alt={currentNotif.productTitle}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 inset-x-0 bg-[#FF2D2C]/90 text-white text-[9px] font-extrabold text-center py-0.5">
                  {currentNotif.type === 'order' ? 'অর্ডার' : 'রিভিউ'}
                </span>
              </div>

              {/* Text Info */}
              <div className="flex-1 min-w-0 pr-4">
                {/* Category Badge & Customer Info */}
                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                  <span className="bg-rose-50 text-[#FF2D2C] text-[10px] font-extrabold px-1.5 py-0.2 rounded border border-rose-200">
                    {currentNotif.categoryLabel}
                  </span>
                  <span className="text-[11px] font-bold text-gray-900 truncate">
                    {currentNotif.customerName}
                  </span>
                </div>

                <p className="text-[10px] text-gray-500 font-medium mb-1">
                  📍 {currentNotif.location} • <span className="text-gray-400">{currentNotif.timeAgo}</span>
                </p>

                {/* Product Title */}
                <h4
                  onClick={handleProductClick}
                  className="text-xs font-bold text-gray-800 line-clamp-1 hover:text-[#FF2D2C] transition-colors cursor-pointer"
                >
                  {currentNotif.productTitle}
                </h4>

                {/* Content based on type */}
                {currentNotif.type === 'order' ? (
                  <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 w-fit">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>সদ্য ক্রয় সম্পন্ন করেছেন!</span>
                  </div>
                ) : (
                  <div className="mt-1 space-y-0.5">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(currentNotif.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    {currentNotif.reviewComment && (
                      <p className="text-[10px] text-gray-600 italic line-clamp-1 bg-amber-50/80 p-1 rounded border border-amber-100">
                        &quot;{currentNotif.reviewComment}&quot;
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Live Indicator Bar */}
            <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
              <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>
                  {lang === 'bn'
                    ? `${liveVisitors} জন মানুষ এখন কেনাকাটা করছেন`
                    : `${liveVisitors} people shopping live right now`}
                </span>
              </div>
              <span className="text-[#FF2D2C] font-extrabold flex items-center gap-0.5">
                <Flame className="w-3 h-3" />
                {lang === 'bn' ? 'লাইভ আপডেট' : 'Live'}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Reusable Live Visitor Badge component for Header/Product Detail
export const LiveVisitorBadge: React.FC<{ count?: number; lang?: 'bn' | 'en' }> = ({
  count = 42,
  lang = 'bn',
}) => {
  const [visitors, setVisitors] = useState(count);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisitors((prev) => {
        const change = Math.floor(Math.random() * 5) - 2;
        const next = prev + change;
        return next < 25 ? 28 : next > 62 ? 55 : next;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full text-xs font-extrabold shadow-2xs">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <span>
        {lang === 'bn'
          ? `🟢 ${visitors} জন ভিজিটর এখন ওয়েবসাইট ব্রাউজ করছেন`
          : `🟢 ${visitors} active visitors browsing right now`}
      </span>
    </div>
  );
};
