'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  CATALOG_PRODUCTS,
  CATALOG_CATEGORIES,
  CATALOG_HEADER_INFO,
  CatalogProduct,
} from '../data/catalogData';
import { Product } from '../types/ecommerce';
import {
  Printer,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  Search,
  Phone,
  MessageSquare,
  Globe,
  Instagram,
  Facebook,
  QrCode,
  Tag,
  ShieldCheck,
  Award,
  Layers,
  SlidersHorizontal,
  ChevronRight,
  Zap,
} from 'lucide-react';

interface BabyCatalogViewProps {
  onAddToCart?: (product: Product, option?: string) => void;
  onDirectCheckout?: (product: Product, option?: string) => void;
  onClose?: () => void;
}

export function BabyCatalogView({ onAddToCart, onDirectCheckout, onClose }: BabyCatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'interactive' | 'print_preview'>('interactive');

  // Filter products
  const filteredProducts = CATALOG_PRODUCTS.filter((prod) => {
    const matchesCategory = selectedCategory === 'all' || prod.categoryKey === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      prod.nameBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.categoryBn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Convert CatalogProduct to App Product for AddToCart/Checkout
  const handleProductAction = (catProd: CatalogProduct, isDirect: boolean = false) => {
    const appProduct: Product = {
      id: catProd.id,
      sku: catProd.sku,
      title: catProd.nameBn,
      titleBn: catProd.nameBn,
      category: catProd.categoryKey,
      categoryBn: catProd.categoryBn,
      price: catProd.price,
      originalPrice: catProd.originalPrice || catProd.price + 300,
      rating: 4.9,
      reviewCount: 48,
      salesCount: 150,
      image: catProd.image,
      stockStatus: 'in_stock',
      descriptionBn: catProd.shortDescBn,
      featuresBn: catProd.featuresBn,
      options: [
        {
          name: 'Size',
          nameBn: 'সাইজ',
          values: catProd.sizesBn,
        },
      ],
    };

    if (isDirect && onDirectCheckout) {
      onDirectCheckout(appProduct, catProd.sizesBn[0]);
    } else if (onAddToCart) {
      onAddToCart(appProduct, catProd.sizesBn[0]);
    }
  };

  const handlePrintCatalog = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#000000] font-['Hind_Siliguri',sans-serif] selection:bg-[#FF2D2D] selection:text-white pb-16">
      {/* PRINT-ONLY CSS RULES FOR PERFECT A4 PORTRAIT LAYOUT */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body {
            background-color: #ffffff !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .print-only {
            display: block !important;
          }
          .print-page-break {
            page-break-after: always !important;
            break-after: page !important;
          }
          .catalog-print-container {
            width: 210mm !important;
            padding: 12mm !important;
            margin: 0 auto !important;
            box-shadow: none !important;
          }
        }
      `}</style>

      {/* TOP CONTROL BAR (Hidden on print) */}
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Logo & Catalog Title */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 relative shrink-0">
                <Image
                  src="/zynora-logo.svg"
                  alt="Zynora Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <span className="font-extrabold text-base tracking-wide text-[#000000] block leading-tight">
                  ZYNORA <span className="text-[#FF2D2D]">ONLINE SHOP</span>
                </span>
                <span className="text-[11px] text-gray-500 font-medium block">
                  প্রিমিয়াম বেবি প্রোডাক্ট ক্যাটালগ ২০২৬
                </span>
              </div>
            </div>

            {onClose && (
              <button
                onClick={onClose}
                className="md:hidden text-gray-500 hover:text-black font-bold text-xs bg-gray-100 px-3 py-1.5 rounded-lg"
              >
                বন্ধ করুন ✕
              </button>
            )}
          </div>

          {/* Mode Toggles & Print Action */}
          <div className="flex items-center flex-wrap gap-2 w-full md:w-auto justify-end">
            <div className="bg-gray-100 p-1 rounded-xl flex items-center gap-1 border border-gray-200">
              <button
                onClick={() => setViewMode('interactive')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  viewMode === 'interactive'
                    ? 'bg-white text-[#000000] shadow-xs border border-gray-200'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#FF2D2D]" />
                <span>ম্যাগাজিন ভিউ</span>
              </button>

              <button
                onClick={() => setViewMode('print_preview')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  viewMode === 'print_preview'
                    ? 'bg-white text-[#000000] shadow-xs border border-gray-200'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                <Printer className="w-3.5 h-3.5 text-[#FF2D2D]" />
                <span>প্রিন্ট/A4 লেআউট</span>
              </button>
            </div>

            <button
              onClick={handlePrintCatalog}
              className="bg-[#FF2D2D] hover:bg-red-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm flex items-center gap-2 transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>A4 ক্যাটালগ প্রিন্ট / PDF ডাউনলোড</span>
            </button>

            {onClose && (
              <button
                onClick={onClose}
                className="hidden md:inline-flex text-gray-500 hover:text-black font-bold text-xs bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-xl border border-gray-200 transition"
              >
                বন্ধ করুন ✕
              </button>
            )}
          </div>
        </div>
      </header>

      {/* INTERACTIVE MODE SEARCH & CATEGORY BAR (Hidden on print) */}
      <div className="no-print bg-white border-b border-gray-200 py-4 px-4 sticky top-[61px] z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto space-y-3">
          {/* Search Input & Category Pills */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                placeholder="পণ্য বা কোড দিয়ে খুঁজুন (e.g. রম্পার, ZYN-RMP-101)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl text-xs bg-[#F8F8F8] focus:bg-white focus:ring-2 focus:ring-[#FF2D2D]/30 focus:border-[#FF2D2D] outline-none transition"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>

            <div className="text-xs text-gray-500 font-medium">
              মোট ক্যাটাগরি: <b className="text-black">{CATALOG_CATEGORIES.length}টি</b> | মোট পণ্য:{' '}
              <b className="text-[#FF2D2D]">{filteredProducts.length}টি</b>
            </div>
          </div>

          {/* 8 Main Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition cursor-pointer border ${
                selectedCategory === 'all'
                  ? 'bg-[#000000] text-white border-[#000000]'
                  : 'bg-[#F8F8F8] text-gray-700 hover:bg-gray-200 border-gray-200'
              }`}
            >
              সকল কালেকশন ({CATALOG_PRODUCTS.length})
            </button>

            {CATALOG_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition cursor-pointer border flex items-center gap-1.5 ${
                  selectedCategory === cat.key
                    ? 'bg-[#FF2D2D] text-white border-[#FF2D2D] shadow-xs'
                    : 'bg-[#F8F8F8] text-gray-700 hover:bg-gray-200 border-gray-200'
                }`}
              >
                <span>{cat.nameBn}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CATALOG MAIN CONTAINER */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* ==================== 1. COVER PAGE ==================== */}
        <section className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden mb-12 p-6 sm:p-12 relative print-page-break border-t-8 border-t-[#FF2D2D]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF2D2D]/5 rounded-bl-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/5 rounded-tr-full pointer-events-none" />

          <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
            {/* Main Brand Logo */}
            <div className="flex justify-center mb-4">
              <div className="w-56 h-28 relative">
                <Image
                  src="/zynora-logo.svg"
                  alt="ZYNORA ONLINE SHOP Logo"
                  width={220}
                  height={110}
                  className="object-contain mx-auto"
                  priority
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-2 bg-[#FF2D2D]/10 text-[#FF2D2D] font-bold text-xs px-4 py-1.5 rounded-full border border-[#FF2D2D]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>প্রিমিয়াম বেবি প্রোডাক্ট ক্যাটালগ</span>
            </div>

            {/* Catalog Main Title */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#000000] tracking-tight leading-tight">
              {CATALOG_HEADER_INFO.catalogTitleBn}
            </h1>

            {/* Catalog Subtitle */}
            <p className="text-base sm:text-xl font-semibold text-gray-600 max-w-xl mx-auto leading-relaxed">
              &quot;{CATALOG_HEADER_INFO.catalogSubtitleBn}&quot;
            </p>

            {/* Red & Black Accent Line */}
            <div className="w-24 h-1 bg-[#FF2D2D] mx-auto rounded-full my-6" />

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-4 text-left">
              {CATALOG_HEADER_INFO.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8F8F8] border border-gray-200 p-3 rounded-2xl flex flex-col justify-between hover:border-[#FF2D2D] transition shadow-2xs"
                >
                  <div className="flex items-center gap-1.5 text-[#FF2D2D] font-bold text-xs mb-1">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>✓ {feat.text}</span>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium leading-tight">{feat.desc}</p>
                </div>
              ))}
            </div>

            {/* Category Directory List */}
            <div className="mt-8 pt-6 border-t border-gray-200 text-left">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 text-center sm:text-left">
                ক্যাটালগ ক্যাটাগরি সূচিপত্র:
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold text-gray-800">
                {CATALOG_CATEGORIES.map((cat, idx) => (
                  <div
                    key={cat.key}
                    className="flex items-center gap-1.5 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#FF2D2D] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="truncate">{cat.nameBn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 2. CATEGORY & PRODUCTS GRID ==================== */}
        <div className="space-y-12">
          {CATALOG_CATEGORIES.filter(
            (cat) => selectedCategory === 'all' || selectedCategory === cat.key
          ).map((category) => {
            const categoryProducts = filteredProducts.filter(
              (p) => p.categoryKey === category.key
            );

            if (categoryProducts.length === 0) return null;

            return (
              <section key={category.key} className="space-y-6 print-page-break">
                {/* Category Header Banner */}
                <div className="bg-gradient-to-r from-[#000000] to-gray-900 text-white p-4 sm:p-6 rounded-2xl shadow-sm border-l-4 border-l-[#FF2D2D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#FF2D2D] text-white font-black text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        ক্যাটাগরি
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                        {category.nameBn}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300">{category.descBn}</p>
                  </div>

                  <span className="text-xs font-bold text-gray-300 bg-white/10 border border-white/20 px-3 py-1 rounded-full shrink-0">
                    {categoryProducts.length}টি এক্সক্লুসিভ আইটেম
                  </span>
                </div>

                {/* Product Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categoryProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row group border-l-2 hover:border-l-[#FF2D2D]"
                    >
                      {/* Product Image Section */}
                      <div className="sm:w-1/2 relative bg-gray-50 aspect-4/3 sm:aspect-auto min-h-[200px] overflow-hidden shrink-0">
                        <Image
                          src={product.image}
                          alt={product.nameBn}
                          fill
                          className="object-cover group-hover:scale-105 transition duration-500"
                        />

                        {/* Promotional Badge */}
                        {product.badgeBn && (
                          <div className="absolute top-2 left-2 z-10">
                            <span className="bg-[#FF2D2D] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-xs uppercase tracking-wider flex items-center gap-1">
                              <Tag className="w-3 h-3" />
                              <span>{product.badgeBn}</span>
                            </span>
                          </div>
                        )}

                        {/* SKU Tag */}
                        <div className="absolute bottom-2 left-2 z-10 bg-black/80 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded">
                          {product.sku}
                        </div>
                      </div>

                      {/* Product Details Section */}
                      <div className="sm:w-1/2 p-4 flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          {/* Title */}
                          <h3 className="font-extrabold text-sm sm:text-base text-[#000000] leading-snug group-hover:text-[#FF2D2D] transition">
                            {product.nameBn}
                          </h3>

                          {/* Short Description */}
                          <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                            {product.shortDescBn}
                          </p>

                          {/* Sizes & Colors Specification */}
                          <div className="space-y-1.5 pt-1 border-t border-gray-100 text-xs">
                            <div className="flex items-start gap-1.5">
                              <span className="font-bold text-gray-700 shrink-0">উপলব্ধ সাইজ:</span>
                              <div className="flex flex-wrap gap-1">
                                {product.sizesBn.map((sz, idx) => (
                                  <span
                                    key={idx}
                                    className="bg-[#F8F8F8] border border-gray-200 text-gray-800 text-[10px] font-medium px-1.5 py-0.5 rounded"
                                  >
                                    {sz}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-start gap-1.5">
                              <span className="font-bold text-gray-700 shrink-0">উপলব্ধ রং:</span>
                              <span className="text-gray-600 text-[11px] font-medium">
                                {product.colorsBn.join(', ')}
                              </span>
                            </div>
                          </div>

                          {/* Feature Checkmarks */}
                          <div className="flex flex-wrap gap-1 pt-1">
                            {product.featuresBn.map((ft, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5"
                              >
                                ✓ {ft}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Price & Action Buttons */}
                        <div className="pt-2 border-t border-gray-100 space-y-2">
                          <div className="flex items-baseline gap-2">
                            <span className="font-black text-lg text-[#FF2D2D]">
                              ৳ {product.price.toLocaleString('bn-BD')}
                            </span>
                            {product.originalPrice && (
                              <span className="text-xs text-gray-400 line-through">
                                ৳ {product.originalPrice.toLocaleString('bn-BD')}
                              </span>
                            )}
                          </div>

                          {/* Action Buttons (Hidden on print) */}
                          <div className="no-print grid grid-cols-2 gap-2 pt-1">
                            <button
                              onClick={() => handleProductAction(product, false)}
                              className="bg-black hover:bg-gray-800 text-white font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>কার্টে যোগ করুন</span>
                            </button>

                            <button
                              onClick={() => handleProductAction(product, true)}
                              className="bg-[#FF2D2D] hover:bg-red-700 text-white font-bold text-xs py-2 rounded-xl transition shadow-xs flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Zap className="w-3.5 h-3.5 fill-white" />
                              <span>অর্ডার করুন</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* ==================== 3. CATALOG FOOTER ==================== */}
        <footer className="mt-16 bg-white border border-gray-200 rounded-3xl p-6 sm:p-10 shadow-sm print-page-break">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-gray-200 pb-8">
            {/* Logo & Brand statement */}
            <div className="space-y-3 text-center md:text-left">
              <div className="w-44 h-16 relative mx-auto md:mx-0">
                <Image
                  src="/zynora-logo.svg"
                  alt="ZYNORA ONLINE SHOP"
                  width={180}
                  height={80}
                  className="object-contain"
                />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                শিশুর প্রথম পোশাকের রাজকীয় অনুভূতি। জাইনোরা অনলাইন শপে আপনি পাচ্ছেন ১০০% আসল সুতি ও কেমিক্যাল-ফ্রি প্রিমিয়াম বেবি ফ্যাশন ড্রেস।
              </p>
            </div>

            {/* Contact & Social Information */}
            <div className="space-y-2 text-xs font-semibold text-gray-800 border-y md:border-y-0 md:border-x border-gray-200 py-4 md:py-0 md:px-6">
              <h4 className="font-extrabold text-sm text-[#000000] mb-2 uppercase tracking-wider">
                যোগাযোগ ও অর্ডার হটলাইন:
              </h4>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FF2D2D]" />
                <span>ফোন: {CATALOG_HEADER_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>হোয়াটসঅ্যাপ: {CATALOG_HEADER_INFO.whatsapp}</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600" />
                <span>ওয়েবসাইট: {CATALOG_HEADER_INFO.website}</span>
              </p>
              <p className="flex items-center gap-2">
                <Facebook className="w-4 h-4 text-blue-700" />
                <span>ফেসবুক পেজ: {CATALOG_HEADER_INFO.facebook}</span>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-pink-600" />
                <span>ইনস্টাগ্রাম: {CATALOG_HEADER_INFO.instagram}</span>
              </p>
            </div>

            {/* QR Code & Order Guide */}
            <div className="flex flex-col items-center justify-center text-center space-y-2">
              <div className="p-3 bg-white border-2 border-dashed border-[#FF2D2D] rounded-2xl shadow-xs">
                {/* SVG Visual QR Code */}
                <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
                  <rect width="100" height="100" fill="white" />
                  <path
                    d="M10 10h30v30H10zM15 15v20h20V15zM22 22h6v6h-6zM60 10h30v30H60zM65 15v20h20V15zM72 22h6v6h-6zM10 60h30v30H10zM15 65v20h20V65zM22 72h6v6h-6zM45 10h10v10H45zM45 30h10v10H45zM45 50h10v10H45zM45 70h10v20H45zM60 50h10v10H60zM80 50h10v10H80zM60 70h20v10H60zM70 80h20v10H70z"
                    fill="#000000"
                  />
                  <rect x="42" y="42" width="16" height="16" rx="3" fill="#FF2D2D" />
                  <text
                    x="50"
                    y="53"
                    fontSize="9"
                    fontWeight="bold"
                    fill="white"
                    textAnchor="middle"
                  >
                    Z
                  </text>
                </svg>
              </div>
              <span className="text-[11px] font-bold text-gray-700">
                স্ক্যান করে সরাসরি ক্যাশ অন ডেলিভারিতে অর্ডার করুন
              </span>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-gray-500 font-medium">
            <p>© ২০২৬ ZYNORA ONLINE SHOP. সর্বস্বত্ব সংরক্ষিত।</p>
            <p className="text-[#FF2D2D] font-bold">
              ১০০% কোয়ালিটি গ্যারান্টিসহ দ্রুততম ক্যাশ অন ডেলিভারি
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
