'use client';

import React from 'react';
import { Truck, ShieldCheck, PhoneCall, Zap, CheckCircle2, HeartHandshake } from 'lucide-react';
import { CheckoutConfig } from '../types/ecommerce';

interface HeroBannerProps {
  config: CheckoutConfig;
  lang: 'bn' | 'en';
  onQuickOrderClick: () => void;
  onOpenCatalog?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ config, lang, onQuickOrderClick, onOpenCatalog }) => {
  return (
    <div className="bg-gradient-to-br from-white via-[#FFF8F8] to-[#FFE8E8] border-b border-gray-100 py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#FFF0F0] border border-[#FF2D2C]/30 text-[#FF2D2C] px-3.5 py-1.5 rounded-full text-xs md:text-sm font-semibold">
              <Zap className="w-4 h-4 fill-[#FF2D2C]" />
              <span>
                {lang === 'bn'
                  ? 'জাইনোরা - অনলাইন শপ'
                  : 'Zynora - Online Shop'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              {lang === 'bn' ? (
                <>
                  কিউট বেবি ড্রেস, গার্লস ও বয়েজ আউটফিট <span className="text-[#FF2D2C]">ক্যাশ অন ডেলিভারিতে</span>
                </>
              ) : (
                <>
                  Adorable Baby Dresses, Girls & Boys Clothing with <span className="text-[#FF2D2C]">Cash on Delivery</span>
                </>
              )}
            </h1>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              {lang === 'bn'
                ? '১০০% সফট কটন ও স্কিন-ফ্রেন্ডলি কাপড়ে তৈরি বাবুদের ড্রেস, গার্লস পার্টি ফ্রক এবং বয়েজ পাঞ্জাবি ও সেট। কোনো অগ্রিম পেমেন্ট ছাড়া সারা বাংলাদেশে হোম ডেলিভারি!'
                : '100% soft skin-friendly cotton baby dresses, girls frocks, and boys outfits. Cash on delivery across Bangladesh with zero advance!'}
            </p>

            {/* Feature Checklist */}
            <div className="grid grid-cols-2 gap-2 text-xs md:text-sm font-medium text-gray-700 pt-1">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF2D2C]" />
                <span>{lang === 'bn' ? '১০০% অরিজিনাল গ্যারান্টি' : '100% Original Guarantee'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF2D2C]" />
                <span>{lang === 'bn' ? '৭ দিনের সহজ রিটার্ন সুবিধা' : '7 Days Easy Returns'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF2D2C]" />
                <span>{lang === 'bn' ? `ইনসাইড ঢাকা চার্জ ৳${config.deliveryInsideDhaka}` : `Inside Dhaka Shipping ৳${config.deliveryInsideDhaka}`}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF2D2C]" />
                <span>{lang === 'bn' ? `আউটসাইড ঢাকা চার্জ ৳${config.deliveryOutsideDhaka}` : `Outside Dhaka Shipping ৳${config.deliveryOutsideDhaka}`}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              {onOpenCatalog && (
                <button
                  onClick={onOpenCatalog}
                  className="bg-[#000000] hover:bg-gray-800 text-white font-black text-base md:text-lg px-6 py-3 rounded-xl shadow-md transition hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 cursor-pointer border-2 border-[#000000]"
                >
                  <span>📖 {lang === 'bn' ? 'বেবি ক্যাটালগ ২০২৬ দেখুন' : 'View Baby Catalog 2026'}</span>
                </button>
              )}

              <button
                onClick={onQuickOrderClick}
                className="bg-[#FF2D2C] hover:bg-[#D91F1E] text-white font-bold text-base md:text-lg px-6 py-3 rounded-xl shadow-lg shadow-[#FF2D2C]/25 transition hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 cursor-pointer"
              >
                <span>{lang === 'bn' ? '🛍️ সেরা প্রোডাক্টগুলো দেখুন' : '🛍️ View Best Products'}</span>
              </button>

              <a
                href={`tel:${config.hotlinePhone}`}
                className="bg-white hover:bg-gray-50 border-2 border-[#FF2D2C] text-[#FF2D2C] font-bold text-base px-5 py-3 rounded-xl transition flex items-center gap-2"
              >
                <PhoneCall className="w-5 h-5 text-[#FF2D2C]" />
                <span>{lang === 'bn' ? 'ফোনে অর্ডার করুন' : 'Call Order'}</span>
              </a>
            </div>
          </div>

          {/* Right Card: Quick Order Card & Payment Badges */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-5 md:p-6 shadow-xl border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#FF2D2C] text-white text-[11px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                {lang === 'bn' ? 'বিডি সাপোর্ট' : 'BD Support'}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#FFF0F0] text-[#FF2D2C] flex items-center justify-center font-bold">
                    <Truck className="w-6 h-6 text-[#FF2D2C]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">
                      {lang === 'bn' ? 'ক্যাশ অন ডেলিভারি সার্ভিস' : 'Cash on Delivery Service'}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {lang === 'bn' ? 'সমগ্র বাংলাদেশে হোম ডেলিভারি' : 'Home Delivery All Over BD'}
                    </p>
                  </div>
                </div>

                <div className="border-t border-b border-gray-100 py-3 space-y-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {lang === 'bn' ? 'পেমেন্ট মেথডসমূহ' : 'Accepted Payment Methods'}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1.5 rounded-lg border border-emerald-200 flex items-center gap-1">
                      💵 Cash on Delivery
                    </span>
                    <span className="bg-white border border-gray-200 px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-xs">
                      <img src="/bkash.svg" alt="bKash" className="h-4 w-auto" />
                      <span className="text-xs font-bold text-[#E2136E]">bKash</span>
                    </span>
                    <span className="bg-white border border-gray-200 px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-xs">
                      <img src="/nagad.svg" alt="Nagad" className="h-4 w-auto" />
                      <span className="text-xs font-bold text-[#E01E26]">Nagad</span>
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl flex items-center justify-between text-xs text-gray-600">
                  <span className="font-medium">
                    {lang === 'bn' ? 'কল সাপোর্ট / হোয়াটসঅ্যাপ:' : 'Call / WhatsApp Support:'}
                  </span>
                  <span className="font-bold text-[#FF2D2C] text-sm">{config.whatsappNumber}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
