'use client';

import React, { useState } from 'react';
import {
  X,
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  AlertCircle,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Order } from '../types/ecommerce';

interface TrackOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  lang: 'bn' | 'en';
  hotlinePhone?: string;
  whatsappNumber?: string;
}

export const TrackOrderModal: React.FC<TrackOrderModalProps> = ({
  isOpen,
  onClose,
  orders,
  lang,
  hotlinePhone = '01700000000',
  whatsappNumber = '8801700000000',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  if (!isOpen) return null;

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    // Search by Order ID or Customer Phone Number
    const match = orders.find(
      (o) =>
        o.id.toLowerCase() === query ||
        o.customer.phone.replace(/\D/g, '').includes(query.replace(/\D/g, ''))
    );

    setFoundOrder(match || null);
    setHasSearched(true);
  };

  const getLifecycleStep = (status: Order['status']) => {
    switch (status) {
      case 'Pending':
      case 'Confirmed':
        return 1;
      case 'Processing':
        return 2;
      case 'Shipped':
        return 3;
      case 'Delivered':
        return 4;
      case 'Cancelled':
        return -1;
      default:
        return 2;
    }
  };

  const steps = [
    {
      id: 1,
      titleBn: 'অর্ডার গৃহীত',
      titleEn: 'Order Placed',
      descBn: 'অর্ডার সফলভাবে সিস্টেমে নথিবদ্ধ হয়েছে',
      descEn: 'Order successfully logged in system',
      icon: ShoppingBag,
    },
    {
      id: 2,
      titleBn: 'প্রসেসিং ও প্যাকিং',
      titleEn: 'Processing',
      descBn: 'মান নিয়ন্ত্রণ পরীক্ষা ও কোয়ালিটি প্যাক',
      descEn: 'Quality check and eco-pack underway',
      icon: Clock,
    },
    {
      id: 3,
      titleBn: 'কুরিয়ারে শিপড',
      titleEn: 'Shipped',
      descBn: 'স্টিডফাস্ট / পেপারফ্লাই কুরিয়ার ট্রানজিট',
      descEn: 'Handed over to delivery partner',
      icon: Truck,
    },
    {
      id: 4,
      titleBn: 'সফল ডেলিভারি',
      titleEn: 'Delivered',
      descBn: 'ড্রেস হস্তান্তরিত ও মূল্য পরিশোধিত',
      descEn: 'Item delivered and payment received',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-gray-900 to-gray-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FF2D2C] text-white flex items-center justify-center shadow-md shrink-0">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-2">
                <span>{lang === 'bn' ? 'অর্ডার ট্র্যাকিং সিস্টেম' : 'Live Order Tracking'}</span>
              </h2>
              <p className="text-xs text-gray-300 font-medium">
                {lang === 'bn'
                  ? 'আপনার অর্ডার আইডি বা মোবাইল নম্বর দিয়ে ডেলিভারি স্ট্যাটাস দেখুন'
                  : 'Track your package with your Order ID or registered phone number'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Search Box */}
          <form onSubmit={handleSearch} className="space-y-3">
            <label className="block text-xs font-bold text-gray-700">
              {lang === 'bn'
                ? 'অর্ডার ট্র্যাকিং আইডি অথবা ফোন নম্বর দিন:'
                : 'Enter Order ID or Mobile Number:'}
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'উদাহরণ: BD-789120 অথবা 01711002233'
                      : 'e.g. BD-789120 or 01711002233'
                  }
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-sm font-semibold text-gray-900 focus:bg-white focus:outline-none focus:border-[#FF2D2C] focus:ring-2 focus:ring-[#FF2D2C]/20 transition"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 bg-[#FF2D2C] hover:bg-red-600 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition shrink-0 flex items-center gap-1.5"
              >
                <span>{lang === 'bn' ? 'খুঁজুন' : 'Search'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Demo Order IDs suggestions */}
            {orders.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-gray-500">
                <span className="font-semibold text-gray-700">
                  {lang === 'bn' ? 'আপনার সাম্প্রতিক অর্ডার আইডি:' : 'Recent Orders:'}
                </span>
                {orders.slice(0, 3).map((ord) => (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => {
                      setSearchQuery(ord.id);
                      setFoundOrder(ord);
                      setHasSearched(true);
                    }}
                    className="bg-gray-100 hover:bg-red-50 hover:text-[#FF2D2C] font-mono font-bold text-[11px] px-2.5 py-1 rounded-lg border border-gray-200 transition"
                  >
                    #{ord.id}
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Results Area */}
          {hasSearched && !foundOrder && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">
                  {lang === 'bn' ? 'কোনো অর্ডার পাওয়া যায়নি' : 'No Order Found'}
                </h3>
                <p className="text-xs text-gray-600 mt-1 max-w-sm mx-auto">
                  {lang === 'bn'
                    ? 'দয়া করে অর্ডার আইডি বা ফোন নম্বরটি সঠিক আছে কিনা পুনরায় পরীক্ষা করুন অথবা আমাদের হেল্পলাইনে যোগাযোগ করুন।'
                    : 'Please double-check your Order ID or contact support.'}
                </p>
              </div>
            </div>
          )}

          {foundOrder && (
            <div className="space-y-6 animate-fadeIn">
              {/* Status Header Card */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                      {lang === 'bn' ? 'অর্ডার নম্বর' : 'Order ID'}
                    </span>
                    <span className="text-base font-black text-gray-900 font-mono">
                      #{foundOrder.id}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                      {lang === 'bn' ? 'অর্ডারের তারিখ' : 'Order Date'}
                    </span>
                    <span className="text-xs font-bold text-gray-800">
                      {foundOrder.createdAt}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                      {lang === 'bn' ? 'বর্তমান স্ট্যাটাস' : 'Current Status'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FF2D2C] text-white shadow-xs">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{foundOrder.status}</span>
                    </span>
                  </div>
                </div>

                {/* Progress Steps Timeline */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xs font-black uppercase tracking-wider text-gray-800 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#FF2D2C]" />
                      <span>{lang === 'bn' ? 'ডেলিভারি লাইভ ট্র্যাকিং স্ট্যাটাস' : 'Delivery Progress Timeline'}</span>
                    </h4>

                    {foundOrder.status !== 'Cancelled' && (
                      <span className="text-[10px] font-extrabold text-[#FF2D2C] bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                        {lang === 'bn'
                          ? `ধাপ ${getLifecycleStep(foundOrder.status)} / ৪`
                          : `Step ${getLifecycleStep(foundOrder.status)} of 4`}
                      </span>
                    )}
                  </div>

                  {foundOrder.status === 'Cancelled' ? (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center space-y-1">
                      <div className="text-red-600 font-bold text-sm">
                        {lang === 'bn' ? 'অর্ডারটি বাতিল করা হয়েছে' : 'This order was cancelled'}
                      </div>
                      <p className="text-xs text-gray-600">
                        {lang === 'bn'
                          ? 'পুনরায় অর্ডার করতে বা কোনো তথ্যের জন্য হেল্পলাইনে যোগাযোগ করুন।'
                          : 'Please contact support for further assistance.'}
                      </p>
                    </div>
                  ) : (
                    <div className="relative">
                      {/* Desktop Horizontal Stepper Track */}
                      <div className="hidden sm:block relative py-4">
                        {/* Connecting Track Line */}
                        <div className="absolute top-8 left-10 right-10 h-1.5 bg-gray-200 rounded-full -z-0" />
                        <div
                          className="absolute top-8 left-10 h-1.5 bg-gradient-to-r from-[#FF2D2C] to-red-500 rounded-full transition-all duration-700 ease-out -z-0"
                          style={{
                            width: `${
                              ((getLifecycleStep(foundOrder.status) - 1) / (steps.length - 1)) * 82
                            }%`,
                          }}
                        />

                        <div className="grid grid-cols-4 gap-2 relative z-10">
                          {steps.map((st) => {
                            const currentStep = getLifecycleStep(foundOrder.status);
                            const isCompleted = st.id < currentStep;
                            const isActive = st.id === currentStep;
                            const IconComp = st.icon;

                            return (
                              <div key={st.id} className="flex flex-col items-center text-center px-1">
                                <div
                                  className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                                    isCompleted
                                      ? 'bg-emerald-500 text-white shadow-md'
                                      : isActive
                                      ? 'bg-[#FF2D2C] text-white shadow-lg ring-4 ring-red-200 scale-110'
                                      : 'bg-gray-100 text-gray-400 border border-gray-200'
                                  }`}
                                >
                                  <IconComp className="w-5 h-5" />
                                </div>

                                <div className="mt-2 space-y-0.5">
                                  <span
                                    className={`inline-block text-[9px] font-black px-2 py-0.5 rounded-full ${
                                      isCompleted
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : isActive
                                        ? 'bg-red-100 text-[#FF2D2C]'
                                        : 'bg-gray-100 text-gray-400'
                                    }`}
                                  >
                                    {isCompleted
                                      ? lang === 'bn' ? 'সম্পন্ন' : 'Completed'
                                      : isActive
                                      ? lang === 'bn' ? 'চলমান' : 'In Progress'
                                      : lang === 'bn' ? 'অপেক্ষমাণ' : 'Pending'}
                                  </span>

                                  <p
                                    className={`text-xs font-bold leading-tight block ${
                                      isActive
                                        ? 'text-[#FF2D2C]'
                                        : isCompleted
                                        ? 'text-gray-900'
                                        : 'text-gray-400'
                                    }`}
                                  >
                                    {lang === 'bn' ? st.titleBn : st.titleEn}
                                  </p>

                                  <p className="text-[10px] text-gray-500 leading-tight line-clamp-2">
                                    {lang === 'bn' ? st.descBn : st.descEn}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Mobile Vertical Stepper View */}
                      <div className="sm:hidden space-y-3 relative pl-4 border-l-2 border-gray-200 ml-2 py-1">
                        {steps.map((st) => {
                          const currentStep = getLifecycleStep(foundOrder.status);
                          const isCompleted = st.id < currentStep;
                          const isActive = st.id === currentStep;
                          const IconComp = st.icon;

                          return (
                            <div key={st.id} className="relative pl-6">
                              {/* Connector Circle */}
                              <div
                                className={`absolute -left-[17px] top-0.5 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                                  isCompleted
                                    ? 'bg-emerald-500 text-white shadow-xs'
                                    : isActive
                                    ? 'bg-[#FF2D2C] text-white shadow-md ring-4 ring-red-100'
                                    : 'bg-gray-100 text-gray-400 border border-gray-300'
                                }`}
                              >
                                <IconComp className="w-4 h-4" />
                              </div>

                              <div
                                className={`p-2.5 rounded-xl border ${
                                  isActive
                                    ? 'bg-red-50/80 border-red-200 shadow-2xs'
                                    : 'bg-white border-gray-100'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <p
                                    className={`text-xs font-bold ${
                                      isActive ? 'text-[#FF2D2C]' : 'text-gray-800'
                                    }`}
                                  >
                                    {lang === 'bn' ? st.titleBn : st.titleEn}
                                  </p>
                                  <span
                                    className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-full ${
                                      isCompleted
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : isActive
                                        ? 'bg-red-100 text-[#FF2D2C]'
                                        : 'bg-gray-100 text-gray-400'
                                    }`}
                                  >
                                    {isCompleted
                                      ? lang === 'bn' ? 'সম্পন্ন' : 'Done'
                                      : isActive
                                      ? lang === 'bn' ? 'চলমান' : 'Active'
                                      : lang === 'bn' ? 'অপেক্ষমাণ' : 'Pending'}
                                  </span>
                                </div>
                                <p className="text-[11px] text-gray-500 mt-0.5">
                                  {lang === 'bn' ? st.descBn : st.descEn}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Order Items & Customer Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Customer Info */}
                <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-2.5">
                  <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                    <MapPin className="w-4 h-4 text-[#FF2D2C]" />
                    <span>{lang === 'bn' ? 'ডেলিভারি ঠিকানা' : 'Delivery Address'}</span>
                  </h4>
                  <div className="text-xs text-gray-700 space-y-1">
                    <p className="font-bold text-gray-900 text-sm">
                      {foundOrder.customer.name}
                    </p>
                    <p className="font-mono text-gray-800">
                      📱 {foundOrder.customer.phone}
                    </p>
                    <p className="text-gray-600">
                      📍 {foundOrder.customer.address}, {foundOrder.customer.upazila || ''}, {foundOrder.customer.district}
                    </p>
                    {foundOrder.customer.notes && (
                      <p className="text-[11px] text-amber-800 bg-amber-50 p-1.5 rounded border border-amber-200 mt-1">
                        নোট: {foundOrder.customer.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Items & Payment */}
                <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-2.5">
                  <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                    <ShoppingBag className="w-4 h-4 text-[#FF2D2C]" />
                    <span>{lang === 'bn' ? 'অর্ডারকৃত আইটেম' : 'Ordered Items'}</span>
                  </h4>

                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    {foundOrder.items.map((it, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-xs py-1 border-b border-gray-100 last:border-none"
                      >
                        <div>
                          <p className="font-bold text-gray-800 line-clamp-1">
                            {it.titleBn}
                          </p>
                          {it.option && (
                            <span className="text-[10px] bg-gray-100 text-gray-600 font-bold px-1.5 py-0.2 rounded">
                              {it.option}
                            </span>
                          )}
                        </div>
                        <span className="font-mono font-bold text-gray-900 shrink-0">
                          {it.quantity}x — ৳{(it.price * it.quantity).toLocaleString('bn-BD')}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 pt-2 space-y-1 text-xs font-medium text-gray-600">
                    <div className="flex justify-between">
                      <span>সাবটোটাল:</span>
                      <span className="font-mono">৳{foundOrder.subtotal.toLocaleString('bn-BD')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ডেলিভারি চার্জ:</span>
                      <span className="font-mono">৳{foundOrder.deliveryCharge.toLocaleString('bn-BD')}</span>
                    </div>
                    <div className="flex justify-between font-extrabold text-gray-900 text-sm pt-1 border-t border-gray-100">
                      <span>সর্বমোট:</span>
                      <span className="text-[#FF2D2C] font-mono">৳{foundOrder.total.toLocaleString('bn-BD')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Courier Note */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between text-xs text-emerald-800 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'স্টিডফাস্ট / পেপারফ্লাই কুরিয়ার হোম ডেলিভারি: ডেলিভারিম্যানের সামনে ড্রেস চেক করে মূল্য পরিশোধ করুন।'
                      : 'Home Delivery via Courier: Inspect item before paying cash.'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Contact Support Assistance */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <p className="font-bold text-xs text-gray-900">
                {lang === 'bn' ? 'অর্ডার সংক্রান্ত যেকোনো সাহায্যের জন্য:' : 'Need help with your order?'}
              </p>
              <p className="text-[11px] text-gray-500">
                {lang === 'bn'
                  ? 'আমাদের সাপোর্ট টিম সকাল ৯টা - রাত ১১টা পর্যন্ত খোলা থাকে'
                  : 'Call or WhatsApp our support desk'}
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <a
                href={`tel:${hotlinePhone}`}
                className="flex-1 sm:flex-none px-3.5 py-2 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF2D2C]" />
                <span>{hotlinePhone}</span>
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>হোয়াটসঅ্যাপ</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
