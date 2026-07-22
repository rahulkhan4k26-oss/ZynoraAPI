'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroBanner } from '../components/HeroBanner';
import { ProductCard } from '../components/ProductCard';
import { ProductQuickViewModal } from '../components/ProductQuickViewModal';
import { ExpressCheckoutModal } from '../components/ExpressCheckoutModal';
import { CartDrawer } from '../components/CartDrawer';
import { WishlistDrawer } from '../components/WishlistDrawer';
import { OrderSuccessModal } from '../components/OrderSuccessModal';
import { WooCommerceSuiteModal } from '../components/WooCommerceSuiteModal';
import { AdminOrdersView } from '../components/AdminOrdersView';
import { TrackOrderModal } from '../components/TrackOrderModal';
import { BabyCatalogView } from '../components/BabyCatalogView';
import { SocialProofToast } from '../components/SocialProofToast';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import { CartItem, CheckoutConfig, Order, Product } from '../types/ecommerce';
import { WooCommerceConfig } from '../lib/woocommerceApi';
import {
  initFacebookPixel,
  trackPageView,
  trackViewContent,
  trackAddToCart,
  trackInitiateCheckout,
  trackPurchase,
} from '../lib/facebookPixel';
import { ShoppingBag, MessageSquare, PhoneCall, Sparkles, Code2, ShieldCheck, Zap, Heart } from 'lucide-react';

export default function HomePage() {
  // Application State
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);

  // Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('babu_clothing_wishlist');
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWishlistIds(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to parse wishlist from localStorage', e);
    }
  }, []);

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      let next: string[];
      if (prev.includes(product.id)) {
        next = prev.filter((id) => id !== product.id);
      } else {
        next = [...prev, product.id];
      }
      try {
        localStorage.setItem('babu_clothing_wishlist', JSON.stringify(next));
      } catch (e) {
        console.error('Failed to save wishlist to localStorage', e);
      }
      return next;
    });
  };

  const handleClearWishlist = () => {
    setWishlistIds([]);
    try {
      localStorage.removeItem('babu_clothing_wishlist');
    } catch (e) {
      console.error('Failed to clear wishlist in localStorage', e);
    }
  };

  // Cart & Orders State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [placedOrders, setPlacedOrders] = useState<Order[]>([
    {
      id: 'BD-789120',
      customer: {
        name: 'তানজিলা আক্তার',
        phone: '01711002233',
        address: 'বাসা ২৫, রোড ৭, সেক্টর ৪, উত্তরা',
        district: 'ঢাকা (Dhaka)',
        upazila: 'উত্তরা',
      },
      items: [
        {
          productId: 'babu-prod-101',
          titleBn: 'জাইনোরা ১০০% সফট কটন ফ্লোরাল বেবি গার্ল পার্টি ফ্রক',
          price: 890,
          quantity: 1,
          option: '১-২ বছর',
        },
      ],
      subtotal: 890,
      deliveryCharge: 80,
      total: 970,
      paymentMethod: 'cod',
      status: 'Confirmed',
      createdAt: '২১ জুলাই ২০২৬, ৩:৩০ অপরাহ্ন',
    },
  ]);

  // Modals visibility state
  const [productsList, setProductsList] = useState<Product[]>(MOCK_PRODUCTS);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewInitialTab, setQuickViewInitialTab] = useState<'details' | 'reviews'>('details');

  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [directCheckoutItem, setDirectCheckoutItem] = useState<{
    product: Product;
    option?: string;
    quantity: number;
  } | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  const [isWooCommerceSuiteOpen, setIsWooCommerceSuiteOpen] = useState(true);
  const [isAdminOrdersOpen, setIsAdminOrdersOpen] = useState(false);

  // Custom Checkout Config
  const [checkoutConfig, setCheckoutConfig] = useState<CheckoutConfig>({
    headlineBn: '১-পৃষ্ঠার কুইক এক্সপ্রেস অর্ডার',
    subheadlineBn: 'ক্যাশ অন ডেলিভারি | ঢাকা ৳৮০ | ঢাকা বাইরে ৳১৫০',
    deliveryInsideDhaka: 80,
    deliveryOutsideDhaka: 150,
    primaryColor: '#FF2D2C',
    enableBkash: true,
    enableNagad: true,
    enableCod: true,
    bkashNumber: '01700-000000',
    nagadNumber: '01800-000000',
    hotlinePhone: '01700-000000',
    whatsappNumber: '01700-000000',
  });

  // WooCommerce Live Config State
  const [wooConfig, setWooConfig] = useState<WooCommerceConfig>({
    storeUrl: process.env.NEXT_PUBLIC_WOOCOMMERCE_STORE_URL || '',
    consumerKey: '',
    consumerSecret: '',
    isLiveMode: false,
    autoSyncOrders: true,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('zynora_woo_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWooConfig((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.error('Failed to load wooConfig from localStorage', e);
    }
  }, []);

  const handleUpdateWooConfig = (newCfg: Partial<WooCommerceConfig>) => {
    setWooConfig((prev) => {
      const updated = { ...prev, ...newCfg };
      if (typeof window !== 'undefined') {
        localStorage.setItem('zynora_woo_config', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const handleProductsSynced = (syncedProducts: Product[]) => {
    if (syncedProducts.length > 0) {
      setProductsList(syncedProducts);
    }
  };

  // Initialize Facebook Meta Pixel
  useEffect(() => {
    const pixelId = wooConfig.facebookPixelId || '123456789012345';
    initFacebookPixel(pixelId);
  }, [wooConfig.facebookPixelId]);

  // Handlers
  const handleAddToCart = (product: Product, option?: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [...prev, { product, quantity: 1, selectedOption: option }];
    });
    trackAddToCart(product, 1);
    setIsCartOpen(true);
  };

  const handleQuickCheckout = (product: Product, option?: string) => {
    setDirectCheckoutItem({ product, option, quantity: 1 });
    trackInitiateCheckout([{ product, quantity: 1, selectedOption: option }], product.price);
    setIsCheckoutModalOpen(true);
  };

  const handleOpenCartCheckout = () => {
    if (cartItems.length === 0) return;
    setDirectCheckoutItem(null);
    const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    trackInitiateCheckout(cartItems, cartTotal);
    setIsCheckoutModalOpen(true);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const updatedQty = item.quantity + delta;
            return updatedQty > 0 ? { ...item, quantity: updatedQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleOrderPlaced = async (newOrder: Order) => {
    let finalOrder = { ...newOrder };

    if (wooConfig.isLiveMode && wooConfig.storeUrl && wooConfig.consumerKey && wooConfig.consumerSecret) {
      try {
        const res = await fetch('/api/woocommerce/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            order: newOrder,
            storeUrl: wooConfig.storeUrl,
            consumerKey: wooConfig.consumerKey,
            consumerSecret: wooConfig.consumerSecret,
          }),
        });
        const data = await res.json();
        if (res.ok && data.success && data.wcOrderId) {
          finalOrder.wcOrderId = data.wcOrderId;
          finalOrder.wcOrderUrl = data.wcOrderUrl;
        }
      } catch (e) {
        console.error('Failed to post order to WooCommerce:', e);
      }
    }

    trackPurchase(finalOrder);
    setPlacedOrders((prev) => [finalOrder, ...prev]);
    setLatestOrder(finalOrder);
    setIsCheckoutModalOpen(false);
    setCartItems([]);
    setIsSuccessModalOpen(true);
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setPlacedOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleOpenQuickView = (product: Product, tab: 'details' | 'reviews' = 'details') => {
    setQuickViewProduct(product);
    setQuickViewInitialTab(tab);
    setIsQuickViewOpen(true);
    trackViewContent(product);
  };

  const handleAddReview = (productId: string, newReview: any) => {
    setProductsList((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedReviews = [newReview, ...(p.reviews || [])];
          const totalRatingSum = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
          const newAvgRating = Number((totalRatingSum / updatedReviews.length).toFixed(1));
          return {
            ...p,
            reviews: updatedReviews,
            rating: newAvgRating,
            reviewCount: updatedReviews.length,
          };
        }
        return p;
      })
    );
  };

  // Filtered products list
  const filteredProducts = productsList.filter((prod) => {
    const matchesCategory =
      selectedCategory === 'all' || prod.category === selectedCategory;
    const matchesSearch =
      prod.titleBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.categoryBn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', nameBn: 'সব প্রোডাক্ট', nameEn: 'All Products' },
    { id: 'girls_clothing', nameBn: 'গার্লস ড্রেস ও ফ্রক', nameEn: 'Girls Clothing' },
    { id: 'boys_clothing', nameBn: 'বয়েজ আউটফিট ও পাঞ্জাবি', nameEn: 'Boys Clothing' },
    { id: 'baby_dress', nameBn: 'বেবি ড্রেস ও রম্পার', nameEn: 'Baby Dress & Rompers' },
  ];

  const wishlistProducts = productsList.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-['Hind_Siliguri',sans-serif]">
      {/* Header Navigation */}
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTrackOrder={() => setIsTrackOrderOpen(true)}
        onOpenCatalog={() => setIsCatalogOpen(true)}
        onOpenWooCommerceSuite={() => setIsWooCommerceSuiteOpen(true)}
        onOpenAdminOrders={() => setIsAdminOrdersOpen(true)}
        ordersCount={placedOrders.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        lang={lang}
        setLang={setLang}
        config={checkoutConfig}
      />

      {/* Hero Section */}
      <HeroBanner
        config={checkoutConfig}
        lang={lang}
        onOpenCatalog={() => setIsCatalogOpen(true)}
        onQuickOrderClick={() => {
          const el = document.getElementById('product-catalog');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Catalog Container */}
      <main id="product-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 space-y-6 w-full">
        
        {/* Category Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
              <span>{lang === 'bn' ? 'জনপ্রিয় বাবু পোশাক' : 'Popular Baby Clothing'}</span>
              <span className="text-xs font-semibold bg-[#FFF0F0] text-[#FF2D2C] px-2.5 py-0.5 rounded-full border border-[#FF2D2C]/20">
                {filteredProducts.length} {lang === 'bn' ? 'টি আইটেম' : 'items'}
              </span>
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {lang === 'bn'
                ? 'হোম ডেলিভারিতে যেকোনো পণ্য কিনতে ১-ক্লিকে সরাসরি অর্ডার করুন'
                : 'Direct 1-click express checkout on any product with home delivery'}
            </p>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#FF2D2C] text-white shadow-md shadow-[#FF2D2C]/20'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
                }`}
              >
                {lang === 'bn' ? cat.nameBn : cat.nameEn}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center text-gray-500 space-y-3 border border-gray-200">
            <p className="text-lg font-bold">
              {lang === 'bn' ? 'কোনো পণ্য পাওয়া যায়নি!' : 'No products found!'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="text-xs font-bold text-[#FF2D2C] hover:underline"
            >
              {lang === 'bn' ? 'সব ফিল্টার রিমুভ করুন' : 'Clear Search Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
                onQuickCheckout={(p, opt) => handleQuickCheckout(p, opt)}
                onAddToCart={(p, opt) => handleAddToCart(p, opt)}
                onQuickView={(p, tab) => handleOpenQuickView(p, tab)}
              />
            ))}
          </div>
        )}

        {/* WordPress & WooCommerce Promotion Banner */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold">
              <Code2 className="w-3.5 h-3.5" />
              <span>WordPress & WooCommerce Ready</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold">
              {lang === 'bn'
                ? 'আপনার ওয়ার্ডপ্রেস সাইটে এই রেড থিম ও কাস্টম চেকআউট সেটআপ করতে চান?'
                : 'Want this Red Theme & Express Checkout on your WordPress Store?'}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              {lang === 'bn'
                ? 'আমাদের সুইট টুল দিয়ে ১-ক্লিকে উকমার্স প্রোডাক্ট CSV এবং কাস্টম চেকআউট PHP কোড ডাউনলোড করে নিন।'
                : 'Export WooCommerce products CSV and custom checkout PHP code snippet in 1-click.'}
            </p>
          </div>

          <button
            onClick={() => setIsWooCommerceSuiteOpen(true)}
            className="bg-[#FF2D2C] hover:bg-[#D91F1E] text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition flex items-center gap-2 whitespace-nowrap text-sm"
          >
            <Sparkles className="w-4 h-4 fill-white" />
            <span>{lang === 'bn' ? 'ওয়ার্ডপ্রেস সুইট ওপেন করুন' : 'Open WooCommerce Suite'}</span>
          </button>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12 py-8 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/zynora-logo.svg"
              alt="Zynora - Online Shop"
              className="h-7 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="font-bold text-gray-900">Zynora - Online Shop</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-4 text-gray-600 font-medium">
            <span>ক্যাশ অন ডেলিভারি</span>
            <span>•</span>
            <span>বিকাশ/নগদ পেমেন্ট</span>
            <span>•</span>
            <span>ওয়ার্ডপ্রেস সাপোর্টেড</span>
          </div>
        </div>
      </footer>

      {/* Floating Sticky Mobile Quick Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 p-2.5 z-30 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href={`https://wa.me/880${checkoutConfig.whatsappNumber.replace(/-/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-emerald-600 text-white py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1"
        >
          <MessageSquare className="w-4 h-4" />
          <span>হোয়াটসঅ্যাপ</span>
        </a>

        <button
          onClick={() => setIsWishlistOpen(true)}
          className="flex-1 bg-rose-50 text-rose-700 border border-rose-200 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1"
        >
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span>উইশলিস্ট ({wishlistIds.length})</span>
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="flex-1 bg-gray-900 text-white py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1"
        >
          <ShoppingBag className="w-4 h-4 text-[#FF2D2C]" />
          <span>কার্ট ({cartItems.reduce((s, i) => s + i.quantity, 0)})</span>
        </button>
      </div>

      {/* Modals & Drawers */}
      <ProductQuickViewModal
        key={`${quickViewProduct?.id || 'quick-view'}-${quickViewInitialTab}`}
        product={quickViewProduct ? productsList.find((p) => p.id === quickViewProduct.id) || quickViewProduct : null}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        lang={lang}
        initialTab={quickViewInitialTab}
        allProducts={productsList}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        onQuickCheckout={(p, opt) => handleQuickCheckout(p, opt)}
        onAddToCart={(p, opt) => handleAddToCart(p, opt)}
        onAddReview={handleAddReview}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={(id) => {
          const prod = MOCK_PRODUCTS.find((p) => p.id === id);
          if (prod) handleToggleWishlist(prod);
        }}
        onClearWishlist={handleClearWishlist}
        onAddToCart={(p) => handleAddToCart(p)}
        onQuickCheckout={(p) => handleQuickCheckout(p)}
        lang={lang}
      />

      <ExpressCheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        items={cartItems}
        directProduct={directCheckoutItem}
        config={checkoutConfig}
        lang={lang}
        onOrderPlaced={handleOrderPlaced}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleOpenCartCheckout}
        lang={lang}
      />

      <OrderSuccessModal
        order={latestOrder}
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        lang={lang}
      />

      <WooCommerceSuiteModal
        isOpen={isWooCommerceSuiteOpen}
        onClose={() => setIsWooCommerceSuiteOpen(false)}
        lang={lang}
        config={checkoutConfig}
        onUpdateConfig={(cfg) => setCheckoutConfig((prev) => ({ ...prev, ...cfg }))}
        wooConfig={wooConfig}
        onUpdateWooConfig={handleUpdateWooConfig}
        onProductsSynced={handleProductsSynced}
      />

      <AdminOrdersView
        isOpen={isAdminOrdersOpen}
        onClose={() => setIsAdminOrdersOpen(false)}
        orders={placedOrders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        lang={lang}
      />

      <TrackOrderModal
        isOpen={isTrackOrderOpen}
        onClose={() => setIsTrackOrderOpen(false)}
        orders={placedOrders}
        lang={lang}
      />

      {/* ZYNORA ONLINE SHOP Baby Catalog Overlay Modal */}
      {isCatalogOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <BabyCatalogView
            onAddToCart={(prod, opt) => handleAddToCart(prod, opt)}
            onDirectCheckout={(prod, opt) => handleQuickCheckout(prod, opt)}
            onClose={() => setIsCatalogOpen(false)}
          />
        </div>
      )}

      <SocialProofToast
        lang={lang}
        onQuickViewProduct={(prod) => {
          setQuickViewProduct(prod);
          setIsQuickViewOpen(true);
        }}
      />
    </div>
  );
}
