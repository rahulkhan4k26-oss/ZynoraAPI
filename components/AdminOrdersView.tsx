'use client';

import React, { useState } from 'react';
import { X, ShieldCheck, Phone, MapPin, Search, Filter, Printer, Download, CheckCircle, Clock, Truck } from 'lucide-react';
import { Order } from '../types/ecommerce';

interface AdminOrdersViewProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  lang: 'bn' | 'en';
}

export const AdminOrdersView: React.FC<AdminOrdersViewProps> = ({
  isOpen,
  onClose,
  orders,
  onUpdateOrderStatus,
  lang,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = filterStatus === 'All' || o.status === filterStatus;
    const matchesSearch =
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer.phone.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-5xl w-full my-6 overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-amber-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-amber-200" />
            <div>
              <h2 className="font-bold text-lg">
                {lang === 'bn' ? 'স্টোর অর্ডার ম্যানেজার ও ড্যাশবোর্ড' : 'Store Orders Manager'}
              </h2>
              <p className="text-xs text-amber-100">
                {lang === 'bn' ? `মোট প্রাপ্ত অর্ডার: ${orders.length} টি` : `Total Orders Received: ${orders.length}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'প্রিন্ট লিস্ট' : 'Print List'}</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-amber-700 hover:bg-amber-800 text-white flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="p-4 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="অর্ডার ID বা ফোন নম্বর..."
              className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
          </div>

          {/* Filter Status Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs">
            {['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-lg font-bold border transition whitespace-nowrap ${
                  filterStatus === st
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {st === 'All' ? 'সকল' : st}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="p-4 overflow-y-auto flex-1">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-16 text-gray-400 space-y-2">
              <Clock className="w-10 h-10 mx-auto stroke-1" />
              <p className="text-sm">কোনো অর্ডার পাওয়া যায়নি।</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-3 text-xs sm:text-sm"
                >
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200">
                        {ord.id}
                      </span>
                      <span className="text-xs text-gray-500">{ord.createdAt}</span>
                    </div>

                    {/* Status Dropdown */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 font-medium">স্ট্যাটাস:</span>
                      <select
                        value={ord.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(ord.id, e.target.value as Order['status'])
                        }
                        className={`text-xs font-bold px-2 py-1 rounded-lg border focus:outline-none ${
                          ord.status === 'Pending'
                            ? 'bg-amber-100 text-amber-800 border-amber-300'
                            : ord.status === 'Confirmed'
                            ? 'bg-blue-100 text-blue-800 border-blue-300'
                            : ord.status === 'Shipped'
                            ? 'bg-purple-100 text-purple-800 border-purple-300'
                            : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        }`}
                      >
                        <option value="Pending">Pending (অপেক্ষমাণ)</option>
                        <option value="Confirmed">Confirmed (নিশ্চিত)</option>
                        <option value="Shipped">Shipped (কুরিয়ারে)</option>
                        <option value="Delivered">Delivered (সম্পন্ন)</option>
                      </select>
                    </div>
                  </div>

                  {/* Customer Info & Items */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Customer Info */}
                    <div className="space-y-1 text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <p className="font-bold text-gray-900 text-sm">{ord.customer.name}</p>
                      <p className="flex items-center gap-1 font-semibold text-emerald-700">
                        <Phone className="w-3.5 h-3.5" />
                        <a href={`tel:${ord.customer.phone}`} className="hover:underline">
                          {ord.customer.phone}
                        </a>
                      </p>
                      <p className="text-xs text-gray-600">
                        <MapPin className="w-3.5 h-3.5 inline mr-1 text-gray-400" />
                        {ord.customer.address}, {ord.customer.upazila ? `${ord.customer.upazila}, ` : ''}{ord.customer.district}
                      </p>
                      <div className="pt-1 flex items-center gap-2">
                        <span className="bg-gray-200 text-gray-800 font-bold px-2 py-0.5 rounded text-[10px] uppercase">
                          {ord.paymentMethod}
                        </span>
                        {ord.paymentTxId && (
                          <span className="font-mono text-[11px] text-pink-700 font-bold">
                            TrxID: {ord.paymentTxId}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Ordered Items */}
                    <div className="space-y-1.5">
                      <p className="font-bold text-gray-800 text-xs">আইটেমস:</p>
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between text-xs text-gray-700">
                          <span>
                            {it.titleBn} x {it.quantity} {it.option ? `(${it.option})` : ''}
                          </span>
                          <span className="font-bold">
                            ৳ {(it.price * it.quantity).toLocaleString('bn-BD')}
                          </span>
                        </div>
                      ))}

                      <div className="border-t pt-2 flex justify-between font-extrabold text-gray-900 text-sm">
                        <span>মোট বিল (ডেলিভারিসহ):</span>
                        <span className="text-[#FF2D2C]">৳ {ord.total.toLocaleString('bn-BD')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs py-2 px-4 rounded-lg"
          >
            বন্ধ করুন
          </button>
        </div>

      </div>
    </div>
  );
};
