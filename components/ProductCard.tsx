'use client';

import React from 'react';
import { Star, ShoppingBag, Eye, Zap, MessageSquare, ShieldCheck, Heart } from 'lucide-react';
import { Product } from '../types/ecommerce';

interface ProductCardProps {
  product: Product;
  lang: 'bn' | 'en';
  isWishlisted?: boolean;
  onToggleWishlist?: (p: Product) => void;
  onQuickCheckout: (p: Product, option?: string) => void;
  onAddToCart: (p: Product, option?: string) => void;
  onQuickView: (p: Product, tab?: 'details' | 'reviews') => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isWishlisted = false,
  onToggleWishlist,
  onQuickCheckout,
  onAddToCart,
  onQuickView,
}) => {
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const totalReviewsCount = product.reviews?.length || product.reviewCount || 0;
  const topReview = product.reviews && product.reviews.length > 0 ? product.reviews[0] : null;

  // Option states for Card
  const sizeOption = product.options?.find((o) => o.name.toLowerCase().includes('size'));

  const [selectedSize, setSelectedSize] = React.useState<string>(
    sizeOption?.values[0] || ''
  );

  const combinedOption = selectedSize;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 hover:border-[#FF2D2C]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
      {/* Product Image & Badges */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.image}
          alt={product.titleBn}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute top-2.5 left-2.5 bg-[#FF2D2C] text-white text-[11px] font-extrabold px-2.5 py-1 rounded-md shadow">
            {discountPercent}% {lang === 'bn' ? 'ছাড়' : 'OFF'}
          </div>
        )}

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onToggleWishlist) onToggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition shadow-md ${
            isWishlisted
              ? 'bg-red-500 text-white scale-110'
              : 'bg-white/90 text-gray-600 hover:text-red-500 hover:bg-white'
          }`}
          title={isWishlisted ? 'উইশলিস্ট থেকে মুছুন' : 'উইশলিস্টে যুক্ত করুন'}
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'fill-white text-white' : 'text-gray-600 hover:text-red-500'
            }`}
          />
        </button>

        {/* Hot / Featured Badge */}
        {product.isHot && (
          <div className="absolute top-2.5 left-2.5 bg-amber-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider shadow">
            🔥 {lang === 'bn' ? 'হট সেল' : 'HOT'}
          </div>
        )}

        {/* Quick View Button Overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute inset-x-4 bottom-3 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-800 text-xs font-semibold py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-1.5 shadow"
        >
          <Eye className="w-4 h-4 text-gray-600" />
          <span>{lang === 'bn' ? 'বিস্তারিত ও রিভিউ দেখুন' : 'View Reviews & Details'}</span>
        </button>
      </div>

      {/* Content Section */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Interactive Rating */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
            <span className="font-medium text-[#FF2D2C] bg-[#FFF0F0] px-2 py-0.5 rounded text-[11px]">
              {product.categoryBn}
            </span>
            <button
              onClick={() => onQuickView(product, 'reviews')}
              className="flex items-center gap-1 font-semibold text-amber-600 hover:text-amber-700 hover:underline transition"
              title="কাস্টমার রিভিউ দেখুন"
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-[10px] text-gray-400 font-normal">
                ({totalReviewsCount})
              </span>
            </button>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-bold text-gray-900 text-sm md:text-base line-clamp-2 cursor-pointer hover:text-[#FF2D2C] transition-colors leading-snug"
            title={product.titleBn}
          >
            {product.titleBn}
          </h3>

          {/* Size Selection Chips */}
          {sizeOption && (
            <div className="mt-2 space-y-1.5 pt-1 border-t border-gray-100">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold text-gray-700">
                  <span>{sizeOption.nameBn}:</span>
                  <span className="text-[#FF2D2C]">{selectedSize}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {sizeOption.values.map((sVal) => (
                    <button
                      key={sVal}
                      type="button"
                      onClick={() => setSelectedSize(sVal)}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md border transition ${
                        selectedSize === sVal
                          ? 'bg-[#FF2D2C] text-white border-[#FF2D2C]'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {sVal}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Top Review Highlight Snippet */}
          {topReview && (
            <div
              onClick={() => onQuickView(product, 'reviews')}
              className="mt-2 bg-amber-50/60 hover:bg-amber-50 border border-amber-100 p-2 rounded-lg cursor-pointer transition flex items-start gap-1.5 text-[11px] text-gray-700"
            >
              <MessageSquare className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
              <p className="line-clamp-1 italic">
                &ldquo;{topReview.commentBn}&rdquo;
                <span className="font-bold text-gray-900 not-italic ml-1">
                  — {topReview.reviewerName}
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Pricing */}
        <div className="pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-xl md:text-2xl font-extrabold text-[#FF2D2C]">
              ৳ {product.price.toLocaleString('bn-BD')}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs md:text-sm text-gray-400 line-through">
                ৳ {product.originalPrice.toLocaleString('bn-BD')}
              </span>
            )}
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-0.5 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{lang === 'bn' ? 'ক্যাশ অন ডেলিভারি এভেইলএবল' : 'Cash on Delivery Available'}</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {/* Direct Express Order Button */}
          <button
            onClick={() => onQuickCheckout(product, combinedOption)}
            className="bg-[#FF2D2C] hover:bg-[#D91F1E] text-white font-bold text-xs md:text-sm py-2.5 px-2 rounded-xl transition shadow-md flex items-center justify-center gap-1.5 active:scale-[0.98]"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>{lang === 'bn' ? 'অর্ডার করুন' : 'Order Now'}</span>
          </button>

          {/* Add to Cart Button */}
          <button
            onClick={() => onAddToCart(product, combinedOption)}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-xs md:text-sm py-2.5 px-2 rounded-xl transition flex items-center justify-center gap-1"
          >
            <ShoppingBag className="w-4 h-4 text-gray-600" />
            <span>{lang === 'bn' ? 'কার্টে রাখুন' : 'Add Cart'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
