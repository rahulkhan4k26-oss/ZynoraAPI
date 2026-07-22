'use client';

import React, { useState } from 'react';
import {
  X,
  Star,
  CheckCircle,
  Shield,
  Truck,
  Zap,
  ShoppingBag,
  MessageSquare,
  Info,
  Heart,
  Sparkles,
  ChevronRight,
  Calculator,
  MapPin,
  ZoomIn
} from 'lucide-react';
import { Product, Review } from '../types/ecommerce';
import { CustomerReviews } from './CustomerReviews';
import { MOCK_PRODUCTS } from '../data/mockProducts';

interface ProductQuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  lang: 'bn' | 'en';
  allProducts?: Product[];
  isWishlisted?: boolean;
  initialTab?: 'details' | 'reviews';
  onToggleWishlist?: (p: Product) => void;
  onSelectProduct?: (p: Product) => void;
  onQuickCheckout: (p: Product, option?: string) => void;
  onAddToCart: (p: Product, option?: string) => void;
  onAddReview?: (productId: string, newReview: Review) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  lang,
  allProducts = MOCK_PRODUCTS,
  isWishlisted = false,
  initialTab = 'details',
  onToggleWishlist,
  onSelectProduct,
  onQuickCheckout,
  onAddToCart,
  onAddReview,
}) => {
  const [overrideProduct, setOverrideProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>(initialTab);
  const [prevProductKey, setPrevProductKey] = useState(`${product?.id}-${initialTab}-${isOpen}`);

  const currentProductKey = `${product?.id}-${initialTab}-${isOpen}`;
  if (prevProductKey !== currentProductKey) {
    setPrevProductKey(currentProductKey);
    setActiveTab(initialTab);
    setOverrideProduct(null);
  }

  const currentProduct = overrideProduct || product;

  // Option selection per product
  const [selectedOptionsMap, setSelectedOptionsMap] = useState<{ [productId: string]: string }>({});

  const sizeOpt = currentProduct?.options?.find((o) =>
    o.name.toLowerCase().includes('size')
  );
  const defaultOption = sizeOpt ? sizeOpt.values[0] : currentProduct?.options?.[0]?.values[0] || '';
  const selectedOption = (currentProduct && selectedOptionsMap[currentProduct.id]) || defaultOption;

  const setSelectedOption = (val: string) => {
    if (currentProduct) {
      setSelectedOptionsMap((prev) => ({
        ...prev,
        [currentProduct.id]: val,
      }));
    }
  };

  // Additional reviews per product
  const [newReviewsMap, setNewReviewsMap] = useState<{ [productId: string]: Review[] }>({});

  // Delivery charge calculator state
  const [deliveryZone, setDeliveryZone] = useState<'dhaka' | 'outside'>('dhaka');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ঢাকা');

  // Hover-to-zoom state for product image
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - left) / width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - top) / height) * 100));
    setZoomPos({ x, y });
  };

  if (!isOpen || !currentProduct) return null;

  const productReviews = [
    ...(newReviewsMap[currentProduct.id] || []),
    ...(currentProduct.reviews || []),
  ];

  const reviewCount = productReviews.length || currentProduct.reviewCount || 0;

  const handleAddReview = (productId: string, newRev: Review) => {
    setNewReviewsMap((prev) => ({
      ...prev,
      [productId]: [newRev, ...(prev[productId] || [])],
    }));
    if (onAddReview) {
      onAddReview(productId, newRev);
    }
  };

  // Filter Related Products based on same category
  const sameCategoryProducts = allProducts.filter(
    (p) => p.category === currentProduct.category && p.id !== currentProduct.id
  );

  const displayedRelated =
    sameCategoryProducts.length >= 2
      ? sameCategoryProducts.slice(0, 3)
      : allProducts.filter((p) => p.id !== currentProduct.id).slice(0, 3);

  const handleSwitchToRelated = (relProduct: Product) => {
    setOverrideProduct(relProduct);
    setActiveTab('details');
    if (onSelectProduct) onSelectProduct(relProduct);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-100 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <div className="flex items-center gap-2">
            <span className="bg-[#FF2D2C] text-white text-xs font-bold px-2.5 py-0.5 rounded">
              {currentProduct.categoryBn}
            </span>
            <span className="text-xs text-gray-500 font-mono">SKU: {currentProduct.sku}</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-gray-200 bg-white px-4 pt-2 gap-2">
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-2.5 px-3 text-xs md:text-sm font-bold border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'details'
                ? 'border-[#FF2D2C] text-[#FF2D2C]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>{lang === 'bn' ? 'পণ্য বিবরণী' : 'Product Details'}</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-2.5 px-3 text-xs md:text-sm font-bold border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'reviews'
                ? 'border-[#FF2D2C] text-[#FF2D2C]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>
              {lang === 'bn' ? `কাস্টমার রিভিউ (${reviewCount})` : `Customer Reviews (${reviewCount})`}
            </span>
            <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-1.5 py-0.2 rounded-full">
              ★ {currentProduct.rating}
            </span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 md:p-6 overflow-y-auto space-y-5">
          {activeTab === 'details' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Image with Hover-to-Zoom */}
                <div
                  onMouseEnter={() => setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onMouseMove={handleMouseMove}
                  className="aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-100 relative group cursor-zoom-in select-none"
                >
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.titleBn}
                    className="w-full h-full object-cover transition-transform duration-150 ease-out pointer-events-none"
                    style={{
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      transform: isZoomed ? 'scale(2.3)' : 'scale(1)',
                    }}
                  />

                  {/* Hover to Zoom Badge Hint */}
                  <div
                    className={`absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5 transition-opacity duration-200 pointer-events-none ${
                      isZoomed ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                    <span>{lang === 'bn' ? 'জুম করতে কার্সার আনুন' : 'Hover to Zoom'}</span>
                  </div>

                  <button
                    onClick={() => setActiveTab('reviews')}
                    className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-lg text-xs font-bold text-gray-800 shadow border border-gray-200 flex items-center gap-1.5 hover:bg-white z-10"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{currentProduct.rating} ({reviewCount} রিভিউ)</span>
                  </button>
                </div>

                {/* Info */}
                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                    {currentProduct.titleBn}
                  </h2>

                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-[#FF2D2C]">
                      ৳ {currentProduct.price.toLocaleString('bn-BD')}
                    </span>
                    {currentProduct.originalPrice > currentProduct.price && (
                      <span className="text-sm text-gray-400 line-through">
                        ৳ {currentProduct.originalPrice.toLocaleString('bn-BD')}
                      </span>
                    )}

                    {/* Live Viewing Tracker */}
                    <div className="ml-auto flex items-center gap-1.5 bg-rose-50 text-[#FF2D2C] px-2.5 py-1 rounded-full text-xs font-extrabold border border-rose-200">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF2D2C]"></span>
                      </span>
                      <span>
                        {lang === 'bn' ? '🔥 ১৭ জন এই মুহূর্তে দেখছেন' : '🔥 17 viewing right now'}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    {currentProduct.descriptionBn}
                  </p>

                  {/* Options Selection (Size Selection) */}
                  {currentProduct.options && currentProduct.options.length > 0 && (
                    <div className="space-y-2 pt-1 border-t border-gray-100">
                      <div className="flex items-center justify-between text-xs font-bold text-gray-800">
                        <span>{currentProduct.options[0].nameBn}:</span>
                        <span className="text-[#FF2D2C] font-extrabold">
                          {selectedOption}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {currentProduct.options[0].values.map((val) => {
                          const isSelected = selectedOption === val;
                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() => setSelectedOption(val)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                                isSelected
                                  ? 'bg-[#FF2D2C] text-white border-[#FF2D2C] shadow-xs scale-[1.02]'
                                  : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                              }`}
                            >
                              {val}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Feature Checklist */}
                  <div className="bg-gray-50 p-3 rounded-xl space-y-1.5 text-xs text-gray-700 border border-gray-100">
                    <p className="font-bold text-gray-900 mb-1">
                      {lang === 'bn' ? 'বিশেষ সুবিধাসমূহ:' : 'Key Features:'}
                    </p>
                    {currentProduct.featuresBn.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-[#FF2D2C] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Charge Calculator */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-slate-800">
                        <Calculator className="w-4 h-4 text-[#FF2D2C]" />
                        <span>{lang === 'bn' ? 'ডেলিভারি চার্জ ক্যালকুলেটর' : 'Delivery Charge Calculator'}</span>
                      </div>
                      <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        {lang === 'bn' ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setDeliveryZone('dhaka');
                          setSelectedDistrict('ঢাকা');
                        }}
                        className={`flex items-center justify-between p-2 rounded-lg text-xs font-bold border transition ${
                          deliveryZone === 'dhaka'
                            ? 'bg-white border-[#FF2D2C] text-[#FF2D2C] shadow-xs'
                            : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#FF2D2C]" />
                          <span>{lang === 'bn' ? 'ইনসাইড ঢাকা' : 'Inside Dhaka'}</span>
                        </div>
                        <span className="font-extrabold text-[#FF2D2C]">৳৮০</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setDeliveryZone('outside');
                          if (selectedDistrict === 'ঢাকা') setSelectedDistrict('চট্টগ্রাম');
                        }}
                        className={`flex items-center justify-between p-2 rounded-lg text-xs font-bold border transition ${
                          deliveryZone === 'outside'
                            ? 'bg-white border-[#FF2D2C] text-[#FF2D2C] shadow-xs'
                            : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Truck className="w-3.5 h-3.5 text-slate-600" />
                          <span>{lang === 'bn' ? 'ঢাকার বাহিরে' : 'Outside Dhaka'}</span>
                        </div>
                        <span className="font-extrabold">৳১৫০</span>
                      </button>
                    </div>

                    {/* District Selector Dropdown */}
                    <div className="flex items-center gap-2">
                      <label className="text-[11px] font-bold text-slate-600 shrink-0">
                        {lang === 'bn' ? 'জেলা বেছে নিন:' : 'Select District:'}
                      </label>
                      <select
                        value={selectedDistrict}
                        onChange={(e) => {
                          const dist = e.target.value;
                          setSelectedDistrict(dist);
                          if (dist === 'ঢাকা') {
                            setDeliveryZone('dhaka');
                          } else {
                            setDeliveryZone('outside');
                          }
                        }}
                        className="flex-1 bg-white border border-slate-300 rounded-lg text-xs font-bold px-2 py-1 text-slate-800 focus:outline-none focus:border-[#FF2D2C]"
                      >
                        <option value="ঢাকা">ঢাকা (Dhaka) - ৳৮০</option>
                        <option value="চট্টগ্রাম">চট্টগ্রাম (Chittagong) - ৳১৫০</option>
                        <option value="সিলেট">সিলেট (Sylhet) - ৳১৫০</option>
                        <option value="রাজশাহী">রাজশাহী (Rajshahi) - ৳১৫০</option>
                        <option value="খুলনা">খুলনা (Khulna) - ৳১৫০</option>
                        <option value="বরিশাল">বরিশাল (Barisal) - ৳১৫০</option>
                        <option value="রংপুর">রংপুর (Rangpur) - ৳১৫০</option>
                        <option value="ময়মনসিংহ">ময়মনসিংহ (Mymensingh) - ৳১৫০</option>
                        <option value="কুমিল্লা">কুমিল্লা (Comilla) - ৳১৫০</option>
                        <option value="গাজীপুর">গাজীপুর (Gazipur) - ৳১৫০</option>
                        <option value="নারায়ণগঞ্জ">নারায়ণগঞ্জ (Narayanganj) - ৳১৫০</option>
                        <option value="বগুড়া">বগুড়া (Bogra) - ৳১৫০</option>
                      </select>
                    </div>

                    {/* Dynamic Price Breakdown */}
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-xs space-y-1">
                      <div className="flex justify-between text-slate-600">
                        <span>{lang === 'bn' ? 'পণ্যের দাম:' : 'Product Price:'}</span>
                        <span className="font-bold">৳ {currentProduct.price.toLocaleString('bn-BD')}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>{lang === 'bn' ? 'ডেলিভারি চার্জ:' : 'Delivery Charge:'}</span>
                        <span className="font-bold text-[#FF2D2C]">
                          + ৳ {(deliveryZone === 'dhaka' ? 80 : 150).toLocaleString('bn-BD')}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-900 font-extrabold pt-1 border-t border-slate-100 text-sm">
                        <span>{lang === 'bn' ? 'সর্বমোট আনুমানিক খরচ:' : 'Estimated Total:'}</span>
                        <span className="text-[#FF2D2C]">
                          ৳ {(currentProduct.price + (deliveryZone === 'dhaka' ? 80 : 150)).toLocaleString('bn-BD')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Products Section */}
              {displayedRelated.length > 0 && (
                <div className="pt-5 border-t border-gray-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#FF2D2C]" />
                      <h3 className="font-extrabold text-sm md:text-base text-gray-900">
                        {lang === 'bn' ? 'সম্পর্কিত অন্যান্য পোশাক' : 'Related Products'}
                      </h3>
                    </div>
                    <span className="text-[11px] font-bold text-[#FF2D2C] bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                      {currentProduct.categoryBn}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {displayedRelated.map((relItem) => (
                      <div
                        key={relItem.id}
                        onClick={() => handleSwitchToRelated(relItem)}
                        className="bg-gray-50 hover:bg-white rounded-xl p-2.5 border border-gray-200 hover:border-[#FF2D2C]/40 shadow-2xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-2"
                      >
                        <div className="relative aspect-square rounded-lg overflow-hidden bg-white border border-gray-100">
                          <img
                            src={relItem.image}
                            alt={relItem.titleBn}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute top-1 left-1 bg-[#FF2D2C] text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded shadow-xs">
                            ৳ {relItem.price.toLocaleString('bn-BD')}
                          </span>
                        </div>

                        <div>
                          <p className="font-bold text-xs text-gray-800 line-clamp-1 group-hover:text-[#FF2D2C] transition-colors">
                            {relItem.titleBn}
                          </p>
                          <div className="flex items-center justify-between mt-1 text-[10px] text-gray-500">
                            <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              {relItem.rating}
                            </span>
                            <span className="text-[#FF2D2C] font-extrabold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                              {lang === 'bn' ? 'দেখুন' : 'View'}
                              <ChevronRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <CustomerReviews
              product={{ ...currentProduct, reviews: productReviews }}
              lang={lang}
              onAddReview={handleAddReview}
            />
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleWishlist && onToggleWishlist(currentProduct)}
            className={`p-3 rounded-xl border font-bold transition flex items-center justify-center shrink-0 ${
              isWishlisted
                ? 'bg-red-50 border-red-200 text-red-600'
                : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
            }`}
            title={isWishlisted ? 'উইশলিস্ট থেকে মুছুন' : 'উইশলISTে সেভ করুন'}
          >
            <Heart
              className={`w-5 h-5 ${
                isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'
              }`}
            />
          </button>

          <button
            onClick={() => {
              onClose();
              onQuickCheckout(currentProduct, selectedOption);
            }}
            className="flex-1 bg-[#FF2D2C] hover:bg-[#D91F1E] text-white font-bold py-3 px-3 rounded-xl shadow-lg shadow-[#FF2D2C]/20 transition flex items-center justify-center gap-1.5 text-xs sm:text-sm"
          >
            <Zap className="w-4 h-4 fill-white shrink-0" />
            <span>{lang === 'bn' ? 'এখনই অর্ডার' : 'Direct Order'}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onAddToCart(currentProduct, selectedOption);
            }}
            className="flex-1 bg-gray-900 hover:bg-black text-white font-bold py-3 px-3 rounded-xl transition flex items-center justify-center gap-1.5 text-xs sm:text-sm"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>{lang === 'bn' ? 'কার্টে দিন' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
