'use client';

import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { Product } from '../types/ecommerce';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onClearWishlist: () => void;
  onAddToCart: (product: Product) => void;
  onQuickCheckout: (product: Product) => void;
  lang: 'bn' | 'en';
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onClearWishlist,
  onAddToCart,
  onQuickCheckout,
  lang,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#FFF0F0] text-[#FF2D2C] flex items-center justify-center">
                <Heart className="w-4 h-4 fill-[#FF2D2C]" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900 text-base flex items-center gap-2">
                  <span>{lang === 'bn' ? 'পছন্দের উইশলিস্ট' : 'Saved Wishlist'}</span>
                  <span className="bg-[#FF2D2C] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {wishlistProducts.length}
                  </span>
                </h2>
                <p className="text-[11px] text-gray-500">
                  {lang === 'bn'
                    ? 'আপনার সেভ করে রাখা ফেভারিট প্রোডাক্টসমূহ'
                    : 'Your saved favorite items across sessions'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {wishlistProducts.length > 0 && (
                <button
                  onClick={onClearWishlist}
                  className="text-xs text-gray-400 hover:text-red-600 font-semibold px-2 py-1 rounded hover:bg-gray-100 transition"
                  title="সব খালি করুন"
                >
                  {lang === 'bn' ? 'খালি করুন' : 'Clear All'}
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {wishlistProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-rose-400" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-gray-900 text-base">
                    {lang === 'bn' ? 'আপনার উইশলিস্ট খালি!' : 'Your Wishlist is empty!'}
                  </h3>
                  <p className="text-xs text-gray-500 max-w-xs">
                    {lang === 'bn'
                      ? 'পছন্দের বেবি ড্রেস, ফ্রক ও বয়েজ আউটফিটের ওপর হার্ট (❤️) আইকনে ক্লিক করে পরবর্তীতে দেখার জন্য সেভ করে রাখুন।'
                      : 'Click the heart icon on any product to save it to your wishlist.'}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#FF2D2C] text-white text-xs font-bold rounded-xl shadow-md hover:bg-red-600 transition flex items-center gap-2"
                >
                  <span>{lang === 'bn' ? 'প্রোডাক্ট ক্যাটালগ দেখুন' : 'Browse Products'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              wishlistProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-gray-200 hover:border-gray-300 p-3 rounded-2xl flex items-center justify-between gap-3 shadow-2xs transition"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.titleBn}
                      className="w-16 h-16 object-cover rounded-xl border border-gray-100 shrink-0"
                    />
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-[10px] font-bold text-[#FF2D2C] bg-[#FFF0F0] px-1.5 py-0.2 rounded">
                        {product.categoryBn}
                      </span>
                      <h4 className="font-bold text-xs text-gray-900 truncate">
                        {product.titleBn}
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm text-[#FF2D2C]">
                          ৳ {product.price.toLocaleString('bn-BD')}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-[11px] text-gray-400 line-through">
                            ৳ {product.originalPrice.toLocaleString('bn-BD')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <button
                      onClick={() => onRemoveFromWishlist(product.id)}
                      className="text-gray-400 hover:text-red-500 p-1 rounded-md transition"
                      title="উইশলিস্ট থেকে মুছুন"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        onAddToCart(product);
                      }}
                      className="px-2.5 py-1 bg-gray-900 hover:bg-black text-white text-[11px] font-bold rounded-lg transition flex items-center gap-1 shadow-2xs"
                    >
                      <ShoppingBag className="w-3 h-3 text-[#FF2D2C]" />
                      <span>{lang === 'bn' ? 'কার্টে দিন' : 'Add to Cart'}</span>
                    </button>

                    <button
                      onClick={() => {
                        onQuickCheckout(product);
                      }}
                      className="px-2.5 py-1 bg-[#FF2D2C] hover:bg-red-600 text-white text-[11px] font-bold rounded-lg transition flex items-center gap-1 shadow-2xs"
                    >
                      <Zap className="w-3 h-3 fill-white" />
                      <span>{lang === 'bn' ? 'অর্ডার' : 'Order'}</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {wishlistProducts.length > 0 && (
            <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-600 font-medium">
                <span>{lang === 'bn' ? 'মোট উইশলিস্ট আইটেম:' : 'Total Saved Items:'}</span>
                <span className="font-bold text-gray-900 text-sm">
                  {wishlistProducts.length} {lang === 'bn' ? 'টি' : 'items'}
                </span>
              </div>
              <p className="text-[11px] text-emerald-700 bg-emerald-50 p-2 rounded-lg border border-emerald-200 flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {lang === 'bn'
                    ? 'আপনার ব্রাউজারের localStorage-এ উইশলিস্ট নিরাপদ আছে।'
                    : 'Saved persistently in your browser localStorage.'}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
