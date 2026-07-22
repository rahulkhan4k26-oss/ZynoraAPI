'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Code2,
  Download,
  Copy,
  Check,
  FileSpreadsheet,
  Settings2,
  Globe,
  Shield,
  RefreshCw,
  Zap,
  CheckCircle2,
  AlertCircle,
  Key,
  Link2,
  ShoppingBag,
  ExternalLink,
  Target,
  Activity,
  BarChart3,
  Flame,
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import { generateWooCommerceCSV, generateWordPressCheckoutPhpSnippet } from '../lib/woocommerceGenerator';
import { WooCommerceConfig } from '../lib/woocommerceApi';
import { CheckoutConfig, Product } from '../types/ecommerce';
import {
  initFacebookPixel,
  trackPageView,
  trackViewContent,
  trackAddToCart,
  trackInitiateCheckout,
  trackPurchase,
  generateMetaPixelWordPressPhpSnippet,
} from '../lib/facebookPixel';

interface WooCommerceSuiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'bn' | 'en';
  config: CheckoutConfig;
  onUpdateConfig: (newCfg: Partial<CheckoutConfig>) => void;
  wooConfig: WooCommerceConfig;
  onUpdateWooConfig: (newCfg: Partial<WooCommerceConfig>) => void;
  onProductsSynced?: (products: Product[]) => void;
}

export const WooCommerceSuiteModal: React.FC<WooCommerceSuiteModalProps> = ({
  isOpen,
  onClose,
  lang,
  config,
  onUpdateConfig,
  wooConfig,
  onUpdateWooConfig,
  onProductsSynced,
}) => {
  const [activeTab, setActiveTab] = useState<'api' | 'pixel' | 'php' | 'csv' | 'builder'>('api');
  const [copied, setCopied] = useState(false);
  const [copiedPixelCode, setCopiedPixelCode] = useState(false);
  const [pixelLogs, setPixelLogs] = useState<string[]>([]);

  // Connection testing state
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
    storeName?: string;
    wcVersion?: string;
    totalProducts?: string;
  } | null>(null);

  // Product Sync state
  const [isSyncingProducts, setIsSyncingProducts] = useState(false);
  const [syncedCount, setSyncedCount] = useState<number | null>(null);

  if (!isOpen) return null;

  const csvData = generateWooCommerceCSV(MOCK_PRODUCTS);
  const phpSnippet = generateWordPressCheckoutPhpSnippet({
    primaryColor: config.primaryColor,
    bkashNumber: config.bkashNumber,
    nagadNumber: config.nagadNumber,
    insideDhakaFee: config.deliveryInsideDhaka,
    outsideDhakaFee: config.deliveryOutsideDhaka,
  });

  const pixelIdToUse = wooConfig.facebookPixelId || '123456789012345';
  const metaPixelPhpCode = generateMetaPixelWordPressPhpSnippet(pixelIdToUse);

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPixelCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPixelCode(true);
    setTimeout(() => setCopiedPixelCode(false), 2000);
  };

  const handleFireTestPixelEvent = (eventName: string) => {
    initFacebookPixel(pixelIdToUse);
    const sampleProduct = MOCK_PRODUCTS[0];
    const timeStr = new Date().toLocaleTimeString();

    if (eventName === 'PageView') {
      trackPageView();
      setPixelLogs((prev) => [`[${timeStr}] ✅ fbq('track', 'PageView') fired for Pixel ID: ${pixelIdToUse}`, ...prev]);
    } else if (eventName === 'ViewContent') {
      trackViewContent(sampleProduct);
      setPixelLogs((prev) => [
        `[${timeStr}] ✅ fbq('track', 'ViewContent', { product: '${sampleProduct.title}', value: ${sampleProduct.price} BDT })`,
        ...prev,
      ]);
    } else if (eventName === 'AddToCart') {
      trackAddToCart(sampleProduct, 1);
      setPixelLogs((prev) => [
        `[${timeStr}] ✅ fbq('track', 'AddToCart', { product: '${sampleProduct.title}', value: ${sampleProduct.price} BDT })`,
        ...prev,
      ]);
    } else if (eventName === 'InitiateCheckout') {
      trackInitiateCheckout([{ product: sampleProduct, quantity: 1 }], sampleProduct.price + 80);
      setPixelLogs((prev) => [
        `[${timeStr}] ✅ fbq('track', 'InitiateCheckout', { total: ${sampleProduct.price + 80} BDT })`,
        ...prev,
      ]);
    } else if (eventName === 'Purchase') {
      const mockOrder: any = {
        id: 'ZYN-9988',
        wcOrderId: 1042,
        total: sampleProduct.price + 80,
        items: [{ productId: sampleProduct.id, quantity: 1 }],
      };
      trackPurchase(mockOrder);
      setPixelLogs((prev) => [
        `[${timeStr}] ✅ fbq('track', 'Purchase', { order_id: 'WC-1042', total: ${sampleProduct.price + 80} BDT })`,
        ...prev,
      ]);
    }
  };

  const handleDownloadCSV = () => {
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'woocommerce_products_zynora.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Test WooCommerce REST API Connection
  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);

    try {
      const res = await fetch('/api/woocommerce/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storeUrl: wooConfig.storeUrl,
          consumerKey: wooConfig.consumerKey,
          consumerSecret: wooConfig.consumerSecret,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setTestResult({
          success: true,
          message: data.message || 'উকমার্স REST API সফলভাবে কানেক্ট হয়েছে!',
          storeName: data.storeName,
          wcVersion: data.wcVersion,
          totalProducts: data.totalProducts,
        });
      } else {
        setTestResult({
          success: false,
          message: data.message || 'কানেকশন ব্যর্থ হয়েছে। ইউআরএল ও কী/সিক্রেট পরীক্ষা করুন।',
        });
      }
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || 'কানেক্ট করতে সমস্যা হচ্ছে। সার্ভার ট্রাই করুন।',
      });
    } finally {
      setIsTesting(false);
    }
  };

  // Sync Products from WooCommerce Live API
  const handleSyncProducts = async () => {
    setIsSyncingProducts(true);
    setSyncedCount(null);

    try {
      const res = await fetch('/api/woocommerce/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storeUrl: wooConfig.storeUrl,
          consumerKey: wooConfig.consumerKey,
          consumerSecret: wooConfig.consumerSecret,
          perPage: 50,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success && Array.isArray(data.products)) {
        setSyncedCount(data.products.length);
        if (onProductsSynced) {
          onProductsSynced(data.products);
        }
      } else {
        alert(data.message || 'প্রোডাক্ট সিঙ্ক করা যায়নি।');
      }
    } catch (err: any) {
      alert(`Error syncing products: ${err.message}`);
    } finally {
      setIsSyncingProducts(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-4xl w-full my-6 overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-gray-900 text-white p-4 flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#FF2D2C] text-white flex items-center justify-center font-bold">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
                <span>WordPress + WooCommerce Live Integration</span>
                <span className={`text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase ${wooConfig.isLiveMode ? 'bg-emerald-500' : 'bg-amber-500'}`}>
                  {wooConfig.isLiveMode ? 'LIVE API ACTIVE' : 'DEMO MODE'}
                </span>
              </h2>
              <p className="text-xs text-gray-400">
                {lang === 'bn'
                  ? 'আপনার উকমার্স সাইট থেকে অটোমেটিক প্রোডাক্ট সিঙ্ক এবং অর্ডার ট্র্যাকিং লিংকআপ'
                  : 'Automated WooCommerce REST API synchronization and 1-Page Express Order push'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-300 flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-gray-100 border-b border-gray-200 px-4 flex items-center gap-2 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab('api')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'api'
                ? 'border-[#FF2D2C] text-[#FF2D2C] bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Zap className="w-4 h-4 text-[#FF2D2C]" />
            <span>১. লাইভ এপিআই লিংকআপ (REST API)</span>
          </button>

          <button
            onClick={() => setActiveTab('pixel')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'pixel'
                ? 'border-[#FF2D2C] text-[#FF2D2C] bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Target className="w-4 h-4 text-blue-600" />
            <span>২. ফেসবুক পিক্সেল ও CAPI (Meta Pixel)</span>
          </button>

          <button
            onClick={() => setActiveTab('php')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'php'
                ? 'border-[#FF2D2C] text-[#FF2D2C] bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>৩. চেকআউট PHP স্নিপেট</span>
          </button>

          <button
            onClick={() => setActiveTab('csv')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'csv'
                ? 'border-[#FF2D2C] text-[#FF2D2C] bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>৪. প্রোডাক্ট CSV এক্সপোর্ট</span>
          </button>

          <button
            onClick={() => setActiveTab('builder')}
            className={`py-3 px-4 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition ${
              activeTab === 'builder'
                ? 'border-[#FF2D2C] text-[#FF2D2C] bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Settings2 className="w-4 h-4" />
            <span>৫. চেকআউট সেটিংস</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          
          {/* TAB 1: LIVE API LINKUP */}
          {activeTab === 'api' && (
            <div className="space-y-5 text-xs sm:text-sm">
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4 rounded-2xl shadow-md border border-gray-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <h3 className="font-bold text-base text-white">
                      {lang === 'bn' ? 'উকমার্স ডাইরেক্ট REST API কানেক্টর' : 'WooCommerce Direct REST API Connector'}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-300">
                    {lang === 'bn'
                      ? 'আপনার ওয়ার্ডপ্রেস উকমার্স সাইটের সাথে সরাসরি লিঙ্ক করে সকল ক্যাটালগ সিঙ্ক করুন এবং এক্সপ্রেস অর্ডার পাঠান।'
                      : 'Connect your live WordPress WooCommerce store to push orders and sync catalog automatically.'}
                  </p>
                </div>

                {/* Live Mode Toggle */}
                <div className="bg-gray-800/90 border border-gray-700 p-2.5 rounded-xl flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span className="block text-[11px] font-bold text-gray-300">
                      {lang === 'bn' ? 'লাইভ উকমার্স মোড:' : 'Live WooCommerce Mode:'}
                    </span>
                    <span className={`text-[10px] font-extrabold ${wooConfig.isLiveMode ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {wooConfig.isLiveMode ? 'অটো-পুশ সক্রিয়' : 'ডেমো ক্যাটালগ'}
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      onUpdateWooConfig({ isLiveMode: !wooConfig.isLiveMode, autoSyncOrders: true })
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      wooConfig.isLiveMode ? 'bg-emerald-500' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        wooConfig.isLiveMode ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* API Credentials Input Form */}
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl space-y-4">
                <h4 className="font-bold text-gray-800 text-sm flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-[#FF2D2C]" />
                  <span>{lang === 'bn' ? 'উকমার্স API ক্রিডেনশিয়ালস (WooCommerce REST Keys):' : 'WooCommerce REST API Credentials:'}</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">
                      Store URL (ওয়ার্ডপ্রেস সাইট লিংক):
                    </label>
                    <div className="relative">
                      <input
                        type="url"
                        placeholder="https://yourstore.com"
                        value={wooConfig.storeUrl}
                        onChange={(e) => onUpdateWooConfig({ storeUrl: e.target.value })}
                        className="w-full pl-8 pr-3 py-2 border rounded-xl font-mono text-xs bg-white focus:ring-2 focus:ring-red-200 outline-none"
                      />
                      <Link2 className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">
                      Consumer Key (<code>ck_...</code>):
                    </label>
                    <input
                      type="text"
                      placeholder="ck_xxxxxxxxxxxxxxxxxxxxxxxx"
                      value={wooConfig.consumerKey}
                      onChange={(e) => onUpdateWooConfig({ consumerKey: e.target.value })}
                      className="w-full px-3 py-2 border rounded-xl font-mono text-xs bg-white focus:ring-2 focus:ring-red-200 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">
                      Consumer Secret (<code>cs_...</code>):
                    </label>
                    <input
                      type="password"
                      placeholder="cs_xxxxxxxxxxxxxxxxxxxxxxxx"
                      value={wooConfig.consumerSecret}
                      onChange={(e) => onUpdateWooConfig({ consumerSecret: e.target.value })}
                      className="w-full px-3 py-2 border rounded-xl font-mono text-xs bg-white focus:ring-2 focus:ring-red-200 outline-none"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-3 border-t border-gray-200">
                  <button
                    onClick={handleTestConnection}
                    disabled={isTesting}
                    className="bg-gray-900 hover:bg-black text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow flex items-center gap-2 transition disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} />
                    <span>{isTesting ? 'কানেকশন টেস্ট হচ্ছে...' : '১. কানেকশন টেস্ট করুন (Test Connection)'}</span>
                  </button>

                  <button
                    onClick={handleSyncProducts}
                    disabled={isSyncingProducts}
                    className="bg-[#FF2D2C] hover:bg-[#D91F1E] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow flex items-center gap-2 transition disabled:opacity-50 cursor-pointer"
                  >
                    <ShoppingBag className={`w-3.5 h-3.5 ${isSyncingProducts ? 'animate-spin' : ''}`} />
                    <span>{isSyncingProducts ? 'প্রোডাক্ট লোড হচ্ছে...' : '২. উকমার্স থেকে প্রোডাক্টস সিঙ্ক করুন (Sync Products)'}</span>
                  </button>
                </div>

                {/* Test Result Feedback Card */}
                {testResult && (
                  <div
                    className={`p-3.5 rounded-xl border flex items-start gap-3 text-xs ${
                      testResult.success
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-red-50 border-red-200 text-red-900'
                    }`}
                  >
                    {testResult.success ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    )}

                    <div className="space-y-1">
                      <p className="font-bold text-sm">{testResult.message}</p>
                      {testResult.success && (
                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-emerald-800 font-medium">
                          <span>সাইটের নাম: <b>{testResult.storeName}</b></span>
                          <span>|</span>
                          <span>ভার্সন: <b>{testResult.wcVersion}</b></span>
                          <span>|</span>
                          <span>মোট উকমার্স প্রোডাক্ট: <b>{testResult.totalProducts} টি</b></span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Synced Products Success Banner */}
                {syncedCount !== null && (
                  <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl flex items-center justify-between text-xs text-blue-900">
                    <span className="font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      <span>সফলভাবে {syncedCount} টি লাইভ উকমার্স প্রোডাক্ট Zynora স্টোরফ্রন্টে ইমপোর্ট হয়েছে!</span>
                    </span>
                    <span className="bg-blue-600 text-white font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                      Updated
                    </span>
                  </div>
                )}
              </div>

              {/* Instructions on how to get API Keys */}
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs text-amber-900 space-y-2">
                <p className="font-bold flex items-center gap-2 text-amber-950">
                  <Shield className="w-4 h-4 text-amber-600" />
                  <span>কিভাবে উকমার্স REST API Key পাবেন (How to generate Consumer Key & Secret):</span>
                </p>
                <ol className="list-decimal list-inside space-y-1 text-amber-900 leading-relaxed pl-1">
                  <li>আপনার ওয়ার্ডপ্রেস ড্যাশবোর্ডে লগইন করে <b>WooCommerce ➔ Settings ➔ Advanced ➔ REST API</b> পেজে যান।</li>
                  <li><b>&quot;Add Key&quot;</b> বাটনটিতে ক্লিক করুন।</li>
                  <li>Description এ দিন: <code>Zynora Checkout Sync</code>, User এ Admin নির্বাচন করুন এবং Permissions দিন: <code>Read/Write</code>।</li>
                  <li><b>&quot;Generate API Key&quot;</b> বাটনে ক্লিক করলে প্রাপ্ত <code>ck_...</code> (Consumer Key) এবং <code>cs_...</code> (Consumer Secret) কপি করে উপরের বক্সে বসান।</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 2: META PIXEL & CAPI SETUP */}
          {activeTab === 'pixel' && (
            <div className="space-y-5 text-xs sm:text-sm">
              <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-4 rounded-2xl shadow-md border border-blue-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-400" />
                    <h3 className="font-bold text-base text-white">
                      Facebook Meta Pixel & WooCommerce Conversion Setup
                    </h3>
                  </div>
                  <p className="text-xs text-blue-200">
                    {lang === 'bn'
                      ? 'পিক্সেল আইডি ট্র্যাকিং, পেইজ ভিউ, এড টু কার্ট, চেকআউট ও পারচেজ ইভেন্ট ট্র্যাকিং সিস্টেম।'
                      : 'Real-time Facebook Meta Pixel tracking for PageView, ViewContent, AddToCart, InitiateCheckout & Purchase.'}
                  </p>
                </div>

                <div className="bg-blue-950/80 border border-blue-800 px-3 py-2 rounded-xl text-right shrink-0">
                  <span className="block text-[10px] text-blue-300 uppercase font-bold">Pixel Status</span>
                  <span className="font-bold text-emerald-400 text-xs flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    {wooConfig.facebookPixelId ? 'Active & Configured' : 'Ready to Connect'}
                  </span>
                </div>
              </div>

              {/* Meta Pixel ID Form */}
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl space-y-3">
                <label className="font-bold text-gray-800 text-sm block">
                  {lang === 'bn' ? 'ফেসবুক পিক্সেল আইডি (Meta Pixel ID):' : 'Facebook Meta Pixel ID:'}
                </label>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="e.g. 123456789012345"
                      value={wooConfig.facebookPixelId || ''}
                      onChange={(e) => onUpdateWooConfig({ facebookPixelId: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 border rounded-xl font-mono text-xs bg-white focus:ring-2 focus:ring-blue-200 outline-none"
                    />
                    <Target className="w-4 h-4 text-blue-500 absolute left-3 top-3" />
                  </div>

                  <button
                    onClick={() => handleFireTestPixelEvent('PageView')}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow flex items-center justify-center gap-2 transition cursor-pointer shrink-0"
                  >
                    <Activity className="w-4 h-4" />
                    <span>১. পিক্সেল টেস্ট করুন (Test PageView)</span>
                  </button>
                </div>
                <p className="text-[11px] text-gray-500">
                  * আপনার Facebook Meta Business Suite / Events Manager থেকে ১৫ ডিজিটের Pixel ID কপি করে বসান।
                </p>
              </div>

              {/* Test Event Buttons */}
              <div className="bg-white border border-gray-200 p-4 rounded-2xl space-y-3 shadow-xs">
                <h4 className="font-bold text-gray-800 text-xs sm:text-sm flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-blue-600" />
                  <span>লাইভ পিক্সেল ইভেন্ট সিমুলেশন ও টেস্ট (Live Event Simulator):</span>
                </h4>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleFireTestPixelEvent('PageView')}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs px-3 py-2 rounded-lg border border-gray-300 transition cursor-pointer"
                  >
                    🔍 PageView
                  </button>
                  <button
                    onClick={() => handleFireTestPixelEvent('ViewContent')}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs px-3 py-2 rounded-lg border border-gray-300 transition cursor-pointer"
                  >
                    🛍️ ViewContent
                  </button>
                  <button
                    onClick={() => handleFireTestPixelEvent('AddToCart')}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs px-3 py-2 rounded-lg border border-gray-300 transition cursor-pointer"
                  >
                    🛒 AddToCart
                  </button>
                  <button
                    onClick={() => handleFireTestPixelEvent('InitiateCheckout')}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs px-3 py-2 rounded-lg border border-gray-300 transition cursor-pointer"
                  >
                    💳 InitiateCheckout
                  </button>
                  <button
                    onClick={() => handleFireTestPixelEvent('Purchase')}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-2 rounded-lg shadow-xs transition cursor-pointer"
                  >
                    🎉 Purchase Order
                  </button>
                </div>

                {/* Pixel Live Log Console */}
                {pixelLogs.length > 0 && (
                  <div className="mt-2 bg-gray-900 text-emerald-400 p-3 rounded-xl font-mono text-[11px] max-h-[120px] overflow-y-auto space-y-1">
                    <p className="text-gray-400 text-[10px] font-sans font-bold border-b border-gray-800 pb-1">
                      Event Console Logs:
                    </p>
                    {pixelLogs.map((log, idx) => (
                      <p key={idx} className="leading-snug">
                        {log}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* WordPress & WooCommerce Meta Pixel Code Generator */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-gray-800 text-xs sm:text-sm">
                    ওয়ার্ডপ্রেস ও উকমার্স Meta Pixel PHP Plugin Snippet:
                  </h4>
                  <button
                    onClick={() => handleCopyPixelCode(metaPixelPhpCode)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow flex items-center gap-1 transition cursor-pointer"
                  >
                    {copiedPixelCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedPixelCode ? 'কপি হয়েছে!' : 'Pixel Plugin Code কপি করুন'}</span>
                  </button>
                </div>

                <pre className="bg-gray-900 text-blue-300 p-4 rounded-xl text-xs font-mono overflow-x-auto max-h-[220px] leading-relaxed border border-gray-800">
                  <code>{metaPixelPhpCode}</code>
                </pre>
              </div>
            </div>
          )}

          {/* TAB 2: PHP SNIPPET */}
          {activeTab === 'php' && (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-900 space-y-1">
                <p className="font-bold flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-amber-600" />
                  <span>কিভাবে আপনার ওয়ার্ডপ্রেস সাইটে ব্যবহার করবেন:</span>
                </p>
                <ol className="list-decimal list-inside space-y-1 text-amber-800">
                  <li>নিচের কপি কোড বাটনে ক্লিক করে পুরো PHP Snippet টি কপি করুন।</li>
                  <li>আপনার ওয়ার্ডপ্রেস ড্যাশবোর্ডে <b>Code Snippets</b> প্লাগইন ইনস্টল করে নতুন Snippet বানিয়ে পেস্ট করুন (অথবা <code>functions.php</code> ফাইলে যোগ করুন)।</li>
                  <li>আপনার উকমার্স চেকআউট পেজে <b>#FF2D2C</b> রেড থিম, জেলা সিলেক্ট ড্রপডাউন এবং বিকাশ/নগদ পেমেন্ট ইন্সট্রাকশন যুক্ত হয়ে যাবে!</li>
                </ol>
              </div>

              <div className="relative">
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <button
                    onClick={() => handleCopyCode(phpSnippet)}
                    className="bg-[#FF2D2C] hover:bg-[#D91F1E] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow flex items-center gap-1 transition cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'কপি হয়েছে!' : 'কোড কপি করুন'}</span>
                  </button>
                </div>

                <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-xs font-mono overflow-x-auto max-h-[360px] leading-relaxed">
                  <code>{phpSnippet}</code>
                </pre>
              </div>
            </div>
          )}

          {/* TAB 3: CSV EXPORT */}
          {activeTab === 'csv' && (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs text-emerald-900">
                <p className="font-bold">উকমার্স প্রোডাক্ট ইমপোর্ট গাইড:</p>
                <p className="mt-0.5">
                  নিচের CSV ফাইলটি ডাউনলোড করে আপনার WordPress Dashboard ➔ WooCommerce ➔ Products ➔ Import এ আপলোড করুন। সকল বাংলা টাইটেল, প্রাইস, ক্যাটাগরি এবং ইমেজ সরাসরি ইমপোর্ট হয়ে যাবে।
                </p>
              </div>

              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl border border-gray-200">
                <div>
                  <p className="font-bold text-sm text-gray-900">
                    জিনোরা অনলাইন শপ প্রোডাক্ট ডাটাবেস (CSV)
                  </p>
                  <p className="text-xs text-gray-500">
                    সকল প্রিমিয়াম ই-কমার্স প্রোডাক্টের সমস্ত ফিল্ড প্রস্তুত করা আছে।
                  </p>
                </div>

                <button
                  onClick={handleDownloadCSV}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow flex items-center gap-2 transition cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CSV</span>
                </button>
              </div>

              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-gray-100 px-4 py-2 font-bold text-xs text-gray-700 border-b">
                  CSV প্রিভিউ:
                </div>
                <pre className="bg-gray-900 text-emerald-400 p-3 text-[11px] font-mono overflow-x-auto max-h-[220px]">
                  {csvData}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 4: BUILDER & SETTINGS */}
          {activeTab === 'builder' && (
            <div className="space-y-5 text-xs sm:text-sm">
              <h3 className="font-bold text-gray-900 text-base">
                কাস্টম চেকআউট ফর্ম কনফিগারেশন:
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">
                    প্রাইমারি থিম কালার (Hex Code):
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={config.primaryColor}
                      onChange={(e) => onUpdateConfig({ primaryColor: e.target.value })}
                      className="w-10 h-10 rounded border cursor-pointer"
                    />
                    <input
                      type="text"
                      value={config.primaryColor}
                      onChange={(e) => onUpdateConfig({ primaryColor: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">হটলাইন ফোন নম্বর:</label>
                  <input
                    type="text"
                    value={config.hotlinePhone}
                    onChange={(e) => onUpdateConfig({ hotlinePhone: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">
                    ইনসাইড ঢাকা ডেলিভারি ফি (৳):
                  </label>
                  <input
                    type="number"
                    value={config.deliveryInsideDhaka}
                    onChange={(e) =>
                      onUpdateConfig({ deliveryInsideDhaka: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">
                    আউটসাইড ঢাকা ডেলিভারি ফি (৳):
                  </label>
                  <input
                    type="number"
                    value={config.deliveryOutsideDhaka}
                    onChange={(e) =>
                      onUpdateConfig({ deliveryOutsideDhaka: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">বিকাশ পারসোনাল নম্বর:</label>
                  <input
                    type="text"
                    value={config.bkashNumber}
                    onChange={(e) => onUpdateConfig({ bkashNumber: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700 block">নগদ পারসোনাল নম্বর:</label>
                  <input
                    type="text"
                    value={config.nagadNumber}
                    onChange={(e) => onUpdateConfig({ nagadNumber: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="bg-[#FFF0F0] border border-[#FF2D2C]/30 p-3 rounded-xl text-xs text-gray-800 space-y-1">
                <p className="font-bold text-[#FF2D2C]">লাইভ থিম কালার আপডেট:</p>
                <p>
                  আপনার পরিবর্তিত প্রাইমারি থিম কালার (<b>{config.primaryColor}</b>) অ্যাপ্লিকেশনের সমস্ত বাটন, ব্যাজ, ব্যাকগ্রাউন্ড ও উকমার্স PHP কোডে স্বয়ংক্রিয়ভাবে অ্যাপ্লাই হয়ে গেছে!
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Zynora WooCommerce Connector v2.0</span>
          </div>

          <button
            onClick={onClose}
            className="bg-gray-900 hover:bg-black text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl transition cursor-pointer"
          >
            বন্ধ করুন
          </button>
        </div>

      </div>
    </div>
  );
};
