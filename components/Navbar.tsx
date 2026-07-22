'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Phone, Search, Sliders, Globe, ShoppingCart, ShieldCheck, Sparkles, Code2, Heart, Truck, Users } from 'lucide-react';
import { CheckoutConfig } from '../types/ecommerce';
import { LiveVisitorBadge } from './SocialProofToast';

interface NavbarProps {
  cartCount: number;
  wishlistCount?: number;
  onOpenWishlist?: () => void;
  onOpenCart: () => void;
  onOpenTrackOrder?: () => void;
  onOpenCatalog?: () => void;
  onOpenWooCommerceSuite: () => void;
  onOpenAdminOrders: () => void;
  ordersCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  lang: 'bn' | 'en';
  setLang: (lang: 'bn' | 'en') => void;
  config: CheckoutConfig;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount = 0,
  onOpenWishlist,
  onOpenCart,
  onOpenTrackOrder,
  onOpenCatalog,
  onOpenWooCommerceSuite,
  onOpenAdminOrders,
  ordersCount,
  searchQuery,
  setSearchQuery,
  lang,
  setLang,
  config,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-gray-100">
      {/* Top Announcement Bar */}
      <div className="bg-[#FF2D2C] text-white text-xs md:text-sm py-1.5 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
            <span className="bg-white text-[#FF2D2C] text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full">
              {lang === 'bn' ? 'অফার' : 'OFFER'}
            </span>
            <p className="truncate">
              {lang === 'bn'
                ? '🚚 সারাদেশে দ্রুত ক্যাশ অন ডেলিভারি! পণ্য হাতে পেয়ে টাকা দিন।'
                : '🚚 Fast Cash on Delivery across Bangladesh! Pay after receiving items.'}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs">
            <div className="bg-white/10 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white flex items-center gap-1.5 border border-white/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span>
                {lang === 'bn' ? '৪৭ জন মানুষ এখন কেনাকাটা করছেন' : '47 active live shoppers'}
              </span>
            </div>

            <a
              href={`tel:${config.hotlinePhone}`}
              className="flex items-center gap-1 hover:underline font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? `হটলাইন: ${config.hotlinePhone}` : `Hotline: ${config.hotlinePhone}`}</span>
            </a>
            <button
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className="flex items-center gap-1 bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded transition"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-3 group py-0.5">
            <div className="h-10 md:h-12 w-auto max-w-[170px] md:max-w-[210px] flex items-center justify-center transform group-hover:scale-[1.02] transition">
              <img
                src="/zynora-logo.svg"
                alt="Zynora - Online Shop"
                className="h-full w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="border-l border-gray-200 pl-2.5 hidden sm:block">
              <p className="text-[11px] text-gray-500 font-bold leading-tight">
                {lang === 'bn' ? 'অনলাইন শপিং গন্তব্য' : 'Online Shopping Destination'}
              </p>
              <p className="text-[10px] text-[#FF2D2C] font-semibold">
                {lang === 'bn' ? 'প্রোডাক্ট ক্যাশ অন ডেলিভারি' : 'Cash on Delivery Nationwide'}
              </p>
            </div>
          </a>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'বেবি ফ্রক, ডাংগরি, রম্পার, পাঞ্জাবি খুঁজুন...'
                : 'Search baby dress, frock, dungaree, romper...'
            }
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#FF2D2C] focus:ring-1 focus:ring-[#FF2D2C] transition"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-xs text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Catalog 2026 Button */}
          {onOpenCatalog && (
            <button
              onClick={onOpenCatalog}
              className="flex items-center gap-1.5 bg-[#FF2D2C] text-white hover:bg-red-700 px-3 py-2 rounded-lg text-xs md:text-sm font-extrabold transition shadow-sm cursor-pointer"
              title="জিনোরা বেবি ক্লথিং ক্যাটালগ ২০২৬"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              <span>{lang === 'bn' ? 'ক্যাটালগ ২০২৬' : 'Catalog 2026'}</span>
            </button>
          )}

          {/* Track Order Button */}
          {onOpenTrackOrder && (
            <button
              onClick={onOpenTrackOrder}
              className="flex items-center gap-1.5 bg-rose-50 text-[#FF2D2C] border border-rose-200 hover:bg-rose-100 px-2.5 py-2 rounded-lg text-xs md:text-sm font-bold transition"
              title="অর্ডার ট্র্যাকিং করুন"
            >
              <Truck className="w-4 h-4 text-[#FF2D2C]" />
              <span className="hidden sm:inline">
                {lang === 'bn' ? 'ট্র্যাক অর্ডার' : 'Track Order'}
              </span>
            </button>
          )}

          {/* WooCommerce Suite Export Button */}
          <button
            onClick={onOpenWooCommerceSuite}
            className="flex items-center gap-1.5 bg-gray-900 text-white hover:bg-black px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition shadow-sm border border-gray-800"
            title="WordPress WooCommerce Integration & Export"
          >
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">
              {lang === 'bn' ? 'ওয়ার্ডপ্রেস ও সুইট' : 'WordPress & Woo'}
            </span>
            <span className="sm:hidden">Woo</span>
          </button>

          {/* Admin Received Orders Button */}
          <button
            onClick={onOpenAdminOrders}
            className="relative flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 px-3 py-2 rounded-lg text-xs md:text-sm font-semibold transition"
          >
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span className="hidden sm:inline">
              {lang === 'bn' ? 'অর্ডারসমূহ' : 'Orders'}
            </span>
            {ordersCount > 0 && (
              <span className="bg-amber-600 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                {ordersCount}
              </span>
            )}
          </button>

          {/* Wishlist Icon Trigger */}
          <button
            onClick={onOpenWishlist}
            className="relative flex items-center justify-center p-2.5 rounded-lg border border-gray-200 hover:border-[#FF2D2C] hover:text-[#FF2D2C] transition bg-white"
            aria-label="Wishlist"
            title="উইশলিস্ট দেখুন"
          >
            <Heart className="w-5 h-5 text-[#FF2D2C] fill-[#FF2D2C]/10" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#FF2D2C] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center justify-center p-2.5 rounded-lg border border-gray-200 hover:border-[#FF2D2C] hover:text-[#FF2D2C] transition bg-white"
            aria-label="Cart"
          >
            <ShoppingCart className="w-5 h-5 text-gray-800" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#FF2D2C] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Input */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'bn' ? 'পণ্য খুঁজুন...' : 'Search product...'}
            className="w-full pl-9 pr-4 py-1.5 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:border-[#FF2D2C]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
        </div>
      </div>
    </header>
  );
};
