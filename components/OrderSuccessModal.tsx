'use client';

import React from 'react';
import { CheckCircle2, PhoneCall, Copy, MessageSquare, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Order } from '../types/ecommerce';

interface OrderSuccessModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  lang: 'bn' | 'en';
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 text-center space-y-5 shadow-2xl border border-gray-100 max-h-[90vh] overflow-y-auto">
        
        {/* Animated Check Icon */}
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-bounce" />
        </div>

        <div>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
            {lang === 'bn' ? 'অর্ডার সফলভাবে প্রাপ্ত হয়েছে!' : 'Order Placed Successfully!'}
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-2">
            {lang === 'bn' ? 'ধন্যবাদ! আপনার অর্ডারটি কনফার্ম করা হয়েছে।' : 'Thank you for your order!'}
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            {lang === 'bn'
              ? 'আমাদের প্রতিনিধি খুব শীঘ্রই কল দিয়ে অর্ডারটি কনফার্ম করবেন।'
              : 'Our executive will call you shortly to verify order details.'}
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-gray-50 p-4 rounded-xl text-left text-xs space-y-2 border border-gray-200">
          <div className="flex justify-between items-center pb-2 border-b font-mono">
            <span className="text-gray-500 font-sans font-bold">অর্ডার নম্বর:</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900 text-sm bg-white px-2 py-0.5 rounded border">
                {order.id}
              </span>
              {order.wcOrderId && (
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-200" title="WooCommerce Order ID">
                  WooCommerce #{order.wcOrderId}
                </span>
              )}
            </div>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">গ্রাহকের নাম:</span>
            <span className="font-semibold text-gray-900">{order.customer.name}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">মোবাইল নম্বর:</span>
            <span className="font-semibold text-gray-900">{order.customer.phone}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">ডেলিভারি ঠিকানা:</span>
            <span className="font-semibold text-gray-900 text-right max-w-[200px]">
              {order.customer.address}, {order.customer.upazila ? `${order.customer.upazila}, ` : ''}{order.customer.district}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">পেমেন্ট মেথড:</span>
            <span className="font-bold uppercase text-[#FF2D2C]">{order.paymentMethod}</span>
          </div>

          <div className="flex justify-between pt-2 border-t text-sm font-extrabold text-gray-900">
            <span>সর্বমোট বিল:</span>
            <span className="text-[#FF2D2C]">৳ {order.total.toLocaleString('bn-BD')}</span>
          </div>
        </div>

        {/* WhatsApp & Hotline Action */}
        <div className="space-y-2">
          <a
            href={`https://wa.me/8801700000000?text=Hello%20I%20have%20an%20order%20${order.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-md"
          >
            <MessageSquare className="w-4 h-4" />
            <span>
              {lang === 'bn' ? 'হোয়াটসঅ্যাপে অর্ডারের আপডেট জানুন' : 'Check Order Update on WhatsApp'}
            </span>
          </a>

          <button
            onClick={onClose}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bn' ? 'আরও কেনাকাটা করুন' : 'Continue Shopping'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
