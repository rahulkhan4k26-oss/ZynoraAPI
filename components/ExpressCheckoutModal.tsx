'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Truck, Phone, MapPin, User, Zap, AlertCircle } from 'lucide-react';
import { CartItem, CheckoutConfig, Order, Product } from '../types/ecommerce';
import { BANGLADESH_DISTRICTS_DATA, getDistrictFormattedName } from '../data/bangladeshLocations';

interface ExpressCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  directProduct?: { product: Product; option?: string; quantity: number } | null;
  config: CheckoutConfig;
  lang: 'bn' | 'en';
  onOrderPlaced: (newOrder: Order) => void;
}

export const ExpressCheckoutModal: React.FC<ExpressCheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  directProduct,
  config,
  lang,
  onOrderPlaced,
}) => {
  // Active items for this checkout
  const activeItems: { product: Product; quantity: number; option?: string }[] = directProduct
    ? [{ product: directProduct.product, quantity: directProduct.quantity, option: directProduct.option }]
    : items.map((item) => ({
        product: item.product,
        quantity: item.quantity,
        option: item.selectedOption,
      }));

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    activeItems.forEach((it) => {
      init[it.product.id] = it.quantity;
    });
    return init;
  });

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [selectedDistrictName, setSelectedDistrictName] = useState('ঢাকা');
  const [selectedUpazila, setSelectedUpazila] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState<'inside' | 'outside'>('inside');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad'>('cod');
  const [bkashTxId, setBkashTxId] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  // Selected district object
  const currentDistrictObj =
    BANGLADESH_DISTRICTS_DATA.find(
      (d) => d.nameBn === selectedDistrictName || d.nameEn.toLowerCase() === selectedDistrictName.toLowerCase()
    ) || BANGLADESH_DISTRICTS_DATA[0];

  // Upazilas for selected district
  const availableUpazilas = currentDistrictObj.upazilasBn;

  // Quantities calculation
  const subtotal = activeItems.reduce((acc, it) => {
    const qty = quantities[it.product.id] || it.quantity;
    return acc + it.product.price * qty;
  }, 0);

  const deliveryCharge =
    deliveryLocation === 'inside' ? config.deliveryInsideDhaka : config.deliveryOutsideDhaka;

  const totalAmount = subtotal + deliveryCharge;

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + delta);
      return { ...prev, [productId]: updated };
    });
  };

  const handleDistrictChange = (distName: string) => {
    setSelectedDistrictName(distName);
    const dist = BANGLADESH_DISTRICTS_DATA.find((d) => d.nameBn === distName);
    if (dist && dist.upazilasBn.length > 0) {
      setSelectedUpazila(dist.upazilasBn[0]);
    } else {
      setSelectedUpazila('');
    }

    if (distName === 'ঢাকা' || distName.toLowerCase() === 'dhaka') {
      setDeliveryLocation('inside');
    } else {
      setDeliveryLocation('outside');
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate phone number (Bangladeshi 11-digit regex: 01XXXXXXXXX)
    const cleanPhone = phone.trim().replace(/\s+/g, '');
    const phoneRegex = /^01[3-9]\d{8}$/;

    if (!phoneRegex.test(cleanPhone)) {
      setPhoneError(
        lang === 'bn'
          ? 'সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 01700000000)'
          : 'Please enter a valid 11-digit BD phone number (e.g., 01700000000)'
      );
      return;
    }

    setPhoneError('');
    setIsSubmitting(true);

    setTimeout(() => {
      const formattedDistrict = getDistrictFormattedName(currentDistrictObj);
      const newOrder: Order = {
        id: `BD-${Math.floor(100000 + Math.random() * 900000)}`,
        customer: {
          name: customerName,
          phone: cleanPhone,
          address: address,
          district: formattedDistrict,
          upazila: selectedUpazila,
        },
        items: activeItems.map((it) => ({
          productId: it.product.id,
          titleBn: it.product.titleBn,
          price: it.product.price,
          quantity: quantities[it.product.id] || it.quantity,
          option: it.option,
        })),
        subtotal,
        deliveryCharge,
        total: totalAmount,
        paymentMethod,
        paymentTxId: paymentMethod !== 'cod' ? bkashTxId : undefined,
        status: 'Pending',
        createdAt: new Date().toLocaleString('bn-BD', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      };

      setIsSubmitting(false);
      onOrderPlaced(newOrder);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-3xl w-full my-6 overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
        
        {/* Header */}
        <div className="bg-[#FF2D2C] text-white p-4 flex items-center justify-between">
          <div>
            <span className="bg-white/20 text-white text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded">
              {lang === 'bn' ? '১-পৃষ্ঠার কুইক অর্ডার' : '1-Page Express Checkout'}
            </span>
            <h2 className="text-lg sm:text-xl font-bold mt-0.5">
              {lang === 'bn' ? 'অর্ডারটি কনফার্ম করতে নিচের তথ্যগুলো দিন' : 'Fill details to confirm order'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmitOrder} className="p-4 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Section 1: Order Product Summary */}
          <div className="bg-[#FFF0F0] border border-[#FF2D2C]/30 p-4 rounded-xl space-y-3">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#FF2D2C]" />
              <span>{lang === 'bn' ? 'আপনার নির্বাচিত প্রোডাক্টসমূহ:' : 'Selected Items:'}</span>
            </h3>

            <div className="space-y-2">
              {activeItems.map((item) => {
                const qty = quantities[item.product.id] || item.quantity;
                return (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between gap-3 bg-white p-2.5 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.titleBn}
                        className="w-12 h-12 object-cover rounded-md border"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-xs sm:text-sm text-gray-900 line-clamp-1">
                          {item.product.titleBn}
                        </p>
                        <p className="text-xs text-gray-500 font-medium">
                          ৳ {item.product.price.toLocaleString('bn-BD')} {item.option ? `| ${item.option}` : ''}
                        </p>

                        {/* Options Selector in Express Checkout */}
                        {item.product.options && item.product.options.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            {item.product.options.map((optGroup) => (
                              <div key={optGroup.name} className="flex items-center gap-1 text-[11px]">
                                <span className="font-bold text-gray-700">{optGroup.nameBn}:</span>
                                <select
                                  value={
                                    item.option?.includes(optGroup.values.find((v) => item.option?.includes(v)) || '')
                                      ? optGroup.values.find((v) => item.option?.includes(v))
                                      : optGroup.values[0]
                                  }
                                  onChange={(e) => {
                                    const newVal = e.target.value;
                                    // Update item option in state or combined string
                                    item.option = newVal;
                                  }}
                                  className="bg-gray-50 border border-gray-300 rounded px-1.5 py-0.5 text-[11px] font-bold text-gray-800 focus:outline-none focus:border-[#FF2D2C]"
                                >
                                  {optGroup.values.map((v) => (
                                    <option key={v} value={v}>
                                      {v}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 border rounded-lg px-2 py-1 bg-gray-50">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item.product.id, -1)}
                        className="w-6 h-6 text-xs font-bold text-gray-600 hover:bg-gray-200 rounded"
                      >
                        -
                      </button>
                      <span className="font-bold text-xs w-4 text-center">{qty}</span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item.product.id, 1)}
                        className="w-6 h-6 text-xs font-bold text-gray-600 hover:bg-gray-200 rounded"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Shipping Address & Customer Details */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 text-base border-b pb-2 flex items-center gap-2">
              <User className="w-4 h-4 text-[#FF2D2C]" />
              <span>{lang === 'bn' ? 'কাস্টমার ও ডেলিভারি তথ্য' : 'Shipping Information'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name Input */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 block">
                  {lang === 'bn' ? 'আপনার নাম *' : 'Full Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'bn' ? 'যেমন: মোহাম্মদ রহিম' : 'e.g., John Doe'}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#FF2D2C] focus:ring-1 focus:ring-[#FF2D2C]"
                />
              </div>

              {/* Phone Input */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 block">
                  {lang === 'bn' ? 'মোবাইল নম্বর (১১ ডিজিট) *' : 'Mobile Number (11 digits) *'}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (phoneError) setPhoneError('');
                  }}
                  placeholder="01XXXXXXXXX"
                  className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none ${
                    phoneError
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:border-[#FF2D2C] focus:ring-1 focus:ring-[#FF2D2C]'
                  }`}
                />
                {phoneError && (
                  <p className="text-xs text-red-600 flex items-center gap-1 font-semibold">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{phoneError}</span>
                  </p>
                )}
              </div>
            </div>

            {/* District & Upazila Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 block">
                  {lang === 'bn' ? 'জেলা নির্বাচন করুন (৬৪ টি জেলা) *' : 'Select District (All 64) *'}
                </label>
                <select
                  value={selectedDistrictName}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:border-[#FF2D2C]"
                >
                  {BANGLADESH_DISTRICTS_DATA.map((d) => (
                    <option key={d.nameBn} value={d.nameBn}>
                      {d.nameBn} ({d.nameEn}) - {d.divisionBn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Upazila Selection */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 block">
                  {lang === 'bn' ? 'উপজেলা / থানা নির্বাচন করুন *' : 'Select Upazila / Thana *'}
                </label>
                <select
                  value={selectedUpazila}
                  onChange={(e) => setSelectedUpazila(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:border-[#FF2D2C]"
                >
                  {availableUpazilas.length > 0 ? (
                    availableUpazilas.map((upz) => (
                      <option key={upz} value={upz}>
                        {upz}
                      </option>
                    ))
                  ) : (
                    <option value="সদর">সদর / উপজেলা</option>
                  )}
                </select>
              </div>
            </div>

            {/* Delivery Zone Radio Selection */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 block">
                {lang === 'bn' ? 'ডেলিভারি চার্জ এলাকা *' : 'Delivery Charge Zone *'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryLocation('inside')}
                  className={`p-2.5 rounded-lg border text-xs font-bold text-left transition ${
                    deliveryLocation === 'inside'
                      ? 'border-[#FF2D2C] bg-[#FFF0F0] text-[#FF2D2C]'
                      : 'border-gray-200 text-gray-700 bg-white'
                  }`}
                >
                  <span>ঢাকা সিটি (৳{config.deliveryInsideDhaka})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryLocation('outside')}
                  className={`p-2.5 rounded-lg border text-xs font-bold text-left transition ${
                    deliveryLocation === 'outside'
                      ? 'border-[#FF2D2C] bg-[#FFF0F0] text-[#FF2D2C]'
                      : 'border-gray-200 text-gray-700 bg-white'
                  }`}
                >
                  <span>ঢাকার বাইরে (৳{config.deliveryOutsideDhaka})</span>
                </button>
              </div>
            </div>

            {/* Full Address Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 block">
                {lang === 'bn' ? 'সম্পূর্ণ ডেলিভারি ঠিকানা (বাসা/রোড/এলাকা) *' : 'Full Shipping Address *'}
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'যেমন: বাসা নং ১২, রোড ৫, সেক্টর ৩, এলাকা...'
                    : 'e.g. House 12, Road 5, Sector 3, Area...'
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#FF2D2C] focus:ring-1 focus:ring-[#FF2D2C]"
              />
            </div>
          </div>

          {/* Section 3: Payment Method */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 text-base border-b pb-2 flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#FF2D2C]" />
              <span>{lang === 'bn' ? 'পেমেন্ট মেথড নির্বাচন করুন' : 'Select Payment Method'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* COD */}
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-3.5 rounded-xl border flex flex-col items-center justify-center text-center transition ${
                  paymentMethod === 'cod'
                    ? 'border-[#FF2D2C] bg-[#FFF0F0] ring-2 ring-[#FF2D2C]/30 shadow-xs'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <span className="text-2xl mb-1">💵</span>
                <span className="text-xs font-bold text-gray-900">ক্যাশ অন ডেলিভারি</span>
                <span className="text-[10px] text-gray-500 mt-0.5">পণ্য হাতে পেয়ে টাকা দিন</span>
              </button>

              {/* bKash */}
              <button
                type="button"
                onClick={() => setPaymentMethod('bkash')}
                className={`p-3.5 rounded-xl border flex flex-col items-center justify-center text-center transition ${
                  paymentMethod === 'bkash'
                    ? 'border-[#E2136E] bg-pink-50 ring-2 ring-[#E2136E]/30 shadow-xs'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <img src="/bkash.svg" alt="bKash Logo" className="h-7 w-auto mb-1.5 object-contain" />
                <span className="text-xs font-bold text-[#E2136E]">বিকাশ (bKash)</span>
                <span className="text-[10px] text-gray-500 mt-0.5">সেন্ড মানি করুন</span>
              </button>

              {/* Nagad */}
              <button
                type="button"
                onClick={() => setPaymentMethod('nagad')}
                className={`p-3.5 rounded-xl border flex flex-col items-center justify-center text-center transition ${
                  paymentMethod === 'nagad'
                    ? 'border-[#E01E26] bg-red-50 ring-2 ring-[#E01E26]/30 shadow-xs'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <img src="/nagad.svg" alt="Nagad Logo" className="h-7 w-auto mb-1.5 object-contain" />
                <span className="text-xs font-bold text-[#E01E26]">নগদ (Nagad)</span>
                <span className="text-[10px] text-gray-500 mt-0.5">সেন্ড মানি করুন</span>
              </button>
            </div>

            {/* bKash/Nagad Instructions */}
            {paymentMethod !== 'cod' && (
              <div className="bg-gray-50 border border-gray-200 p-3.5 rounded-xl space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <img
                    src={paymentMethod === 'bkash' ? '/bkash.svg' : '/nagad.svg'}
                    alt="Payment logo"
                    className="h-5 w-auto object-contain"
                  />
                  <p className="font-bold text-gray-900 text-sm">
                    {paymentMethod === 'bkash' && `বিকাশ নম্বর: ${config.bkashNumber} (Personal)`}
                    {paymentMethod === 'nagad' && `নগদ নম্বর: ${config.nagadNumber} (Personal)`}
                  </p>
                </div>
                <p className="text-gray-600">
                  দয়া করে উপরে উল্লিখিত নম্বরে ৳{totalAmount.toLocaleString('bn-BD')} সেন্ড মানি করুন এবং
                  নিচে ট্রানজেকশন আইডি (TrxID) লিখুন:
                </p>
                <input
                  type="text"
                  value={bkashTxId}
                  onChange={(e) => setBkashTxId(e.target.value)}
                  placeholder="TrxID (যেমন: 9J382XKL1)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-mono text-sm uppercase"
                />
              </div>
            )}
          </div>

          {/* Section 4: Price Summary Table */}
          <div className="bg-gray-50 p-4 rounded-xl space-y-2 text-sm border border-gray-200">
            <div className="flex justify-between text-gray-600">
              <span>{lang === 'bn' ? 'প্রোডাক্ট সাব টোটাল:' : 'Subtotal:'}</span>
              <span className="font-semibold">৳ {subtotal.toLocaleString('bn-BD')}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>{lang === 'bn' ? 'ডেলিভারি চার্জ:' : 'Delivery Fee:'}</span>
              <span className="font-semibold">৳ {deliveryCharge.toLocaleString('bn-BD')}</span>
            </div>
            <div className="flex justify-between text-gray-900 font-extrabold text-base pt-2 border-t border-gray-200">
              <span>{lang === 'bn' ? 'সর্বমোট প্রদেয় বিল:' : 'Grand Total:'}</span>
              <span className="text-[#FF2D2C]">৳ {totalAmount.toLocaleString('bn-BD')}</span>
            </div>
          </div>

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#FF2D2C] hover:bg-[#D91F1E] text-white font-black text-lg py-4 px-6 rounded-xl shadow-xl shadow-[#FF2D2C]/30 transition transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>অর্ডার প্রসেসিং হচ্ছে...</span>
            ) : (
              <>
                <span>
                  {lang === 'bn'
                    ? `অর্ডার কনফার্ম করুন (৳ ${totalAmount.toLocaleString('bn-BD')})`
                    : `Confirm Order (৳ ${totalAmount.toLocaleString('bn-BD')})`}
                </span>
                <CheckCircle2 className="w-6 h-6 text-white" />
              </>
            )}
          </button>

          {/* Bottom Trust Badges */}
          <div className="flex items-center justify-center gap-4 text-xs text-gray-500 pt-1">
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#FF2D2C]" />
              <span>১০০% নিরাপদ ডেলিভারি</span>
            </div>
            <span>•</span>
            <div>৭ দিনের সহজ রিটার্ন</div>
          </div>

        </form>
      </div>
    </div>
  );
};
