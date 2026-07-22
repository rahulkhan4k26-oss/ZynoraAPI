'use client';

import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types/ecommerce';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  lang: 'bn' | 'en';
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  lang,
}) => {
  if (!isOpen) return null;

  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl border-l border-gray-100">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#FF2D2C]" />
            <h2 className="font-bold text-gray-900 text-lg">
              {lang === 'bn' ? 'আপনার শপিং কার্ট' : 'Your Shopping Cart'}
            </h2>
            <span className="bg-[#FF2D2C] text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {items.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3 text-gray-400">
              <ShoppingBag className="w-12 h-12 mx-auto stroke-1" />
              <p className="text-sm font-medium">
                {lang === 'bn' ? 'আপনার কার্ট এখন খালি।' : 'Your cart is currently empty.'}
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 relative group"
              >
                <img
                  src={item.product.image}
                  alt={item.product.titleBn}
                  className="w-16 h-16 object-cover rounded-lg border bg-white"
                />

                <div className="flex-1 space-y-1">
                  <h4 className="font-bold text-xs sm:text-sm text-gray-900 line-clamp-1">
                    {item.product.titleBn}
                  </h4>
                  <p className="text-xs font-bold text-[#FF2D2C]">
                    ৳ {item.product.price.toLocaleString('bn-BD')}
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    {/* Qty Controller */}
                    <div className="flex items-center gap-2 border rounded-lg px-2 py-0.5 bg-white">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="text-xs font-bold text-gray-500 hover:text-black px-1"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="text-xs font-bold text-gray-500 hover:text-black px-1"
                      >
                        +
                      </button>
                    </div>

                    {/* Trash Remove */}
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-gray-400 hover:text-red-500 p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-3">
            <div className="flex justify-between items-center text-base font-extrabold text-gray-900">
              <span>{lang === 'bn' ? 'মোট মূল্য:' : 'Subtotal:'}</span>
              <span className="text-[#FF2D2C] text-xl">৳ {total.toLocaleString('bn-BD')}</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full bg-[#FF2D2C] hover:bg-[#D91F1E] text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-[#FF2D2C]/25 transition flex items-center justify-center gap-2 text-base"
            >
              <span>{lang === 'bn' ? 'অর্ডার সম্পন্ন করুন' : 'Proceed to Checkout'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
