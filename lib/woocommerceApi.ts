import { Product, Order } from '../types/ecommerce';

export interface WooCommerceConfig {
  storeUrl: string;
  consumerKey: string;
  consumerSecret: string;
  facebookPixelId?: string;
  isLiveMode?: boolean;
  autoSyncOrders?: boolean;
}

// Clean and normalize store URL
export function normalizeStoreUrl(url: string): string {
  if (!url) return '';
  let cleaned = url.trim().replace(/\/+$/, '');
  if (!cleaned.startsWith('http://') && !cleaned.startsWith('https://')) {
    cleaned = `https://${cleaned}`;
  }
  return cleaned;
}

// Create Authorization headers for WooCommerce REST API
export function getWooCommerceAuthHeader(key: string, secret: string) {
  const token = Buffer.from(`${key}:${secret}`).toString('base64');
  return {
    Authorization: `Basic ${token}`,
    'Content-Type': 'application/json',
    'User-Agent': 'Zynora-Online-Shop-App/1.0',
  };
}

// Map WooCommerce REST API product object to Zynora Product
export function mapWooCommerceProductToZynora(wcProduct: any): Product {
  const regularPrice = parseFloat(wcProduct.regular_price || wcProduct.price || '0');
  const salePrice = parseFloat(wcProduct.sale_price || wcProduct.price || '0');
  const price = salePrice > 0 ? salePrice : regularPrice;
  const originalPrice = regularPrice > price ? regularPrice : Math.round(price * 1.2);

  const mainImage =
    wcProduct.images && wcProduct.images.length > 0
      ? wcProduct.images[0].src
      : 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop';

  const galleryImages =
    wcProduct.images && wcProduct.images.length > 0
      ? wcProduct.images.map((img: any) => img.src)
      : [mainImage];

  const categoryObj =
    wcProduct.categories && wcProduct.categories.length > 0
      ? wcProduct.categories[0]
      : { name: 'সাধারন ক্যাটাগরি', slug: 'general' };

  // Strip HTML tags for description
  const rawDesc = wcProduct.description || wcProduct.short_description || '';
  const cleanDesc = rawDesc.replace(/<[^>]*>?/gm, '').trim() || 'উচ্চমানের সেরা কোয়ালিটির প্রিমিয়াম প্রোডাক্ট।';

  return {
    id: `wc-${wcProduct.id}`,
    sku: wcProduct.sku || `WC-${wcProduct.id}`,
    title: wcProduct.name || 'Zynora Product',
    titleBn: wcProduct.name || 'জাইনোরা স্পেশাল প্রোডাক্ট',
    category: categoryObj.slug || 'general',
    categoryBn: categoryObj.name || 'সাধারন প্রোডাক্টস',
    price: price || 990,
    originalPrice: originalPrice || 1200,
    rating: parseFloat(wcProduct.average_rating || '4.8'),
    reviewCount: parseInt(wcProduct.rating_count || '12', 10),
    salesCount: parseInt(wcProduct.total_sales || '45', 10),
    image: mainImage,
    images: galleryImages,
    stockStatus: wcProduct.stock_status === 'instock' ? 'in_stock' : 'out_of_stock',
    isHot: wcProduct.featured || false,
    isFeatured: wcProduct.featured || false,
    descriptionBn: cleanDesc,
    featuresBn: [
      '১০০% আসল ও অরজিনাল কোয়ালিটি গ্যারান্টি',
      'ক্যাশ অন ডেলিভারি সারা বাংলাদেশে',
      'পণ্য হাতে পেয়ে চেক করে নেওয়ার সুবিধা',
    ],
    options: wcProduct.attributes && wcProduct.attributes.length > 0
      ? wcProduct.attributes.map((attr: any) => ({
          name: attr.name,
          nameBn: attr.name,
          values: attr.options || [],
        }))
      : [
          {
            name: 'Size / Color',
            nameBn: 'সাইজ / কালার',
            values: ['Standard', 'Medium', 'Large'],
          },
        ],
  };
}

// Map Zynora Order to WooCommerce REST API Order payload
export function mapZynoraOrderToWooCommerce(order: Order) {
  const lineItems = order.items.map((item) => {
    // If productId starts with wc-123, extract numeric id
    const cleanWcId = item.productId.replace(/^wc-/, '');
    const numId = parseInt(cleanWcId, 10);

    return {
      product_id: isNaN(numId) ? undefined : numId,
      name: item.titleBn,
      quantity: item.quantity,
      price: item.price.toString(),
      total: (item.price * item.quantity).toString(),
      meta_data: item.option ? [{ key: 'Option / Size', value: item.option }] : [],
    };
  });

  const paymentTitleMap = {
    cod: 'Cash on Delivery (ক্যাশ অন ডেলিভারি)',
    bkash: `bKash Mobile Banking (TxID: ${order.paymentTxId || 'Pending'})`,
    nagad: `Nagad Mobile Banking (TxID: ${order.paymentTxId || 'Pending'})`,
  };

  return {
    payment_method: order.paymentMethod,
    payment_method_title: paymentTitleMap[order.paymentMethod] || 'Cash on Delivery',
    set_paid: order.paymentMethod !== 'cod',
    billing: {
      first_name: order.customer.name,
      last_name: '',
      address_1: order.customer.address,
      city: order.customer.district,
      state: order.customer.district,
      postcode: '1200',
      country: 'BD',
      email: `${order.customer.phone.replace(/[^0-9]/g, '')}@zynorashop.local`,
      phone: order.customer.phone,
    },
    shipping: {
      first_name: order.customer.name,
      last_name: '',
      address_1: order.customer.address,
      city: order.customer.district,
      state: order.customer.district,
      postcode: '1200',
      country: 'BD',
    },
    line_items: lineItems,
    shipping_lines: [
      {
        method_id: 'flat_rate',
        method_title: order.customer.district === 'ঢাকা' ? 'Inside Dhaka Delivery' : 'Outside Dhaka Courier',
        total: order.deliveryCharge.toString(),
      },
    ],
    customer_note: order.customer.notes || `District: ${order.customer.district}`,
    meta_data: [
      { key: '_zynora_order_id', value: order.id },
      { key: '_zynora_district', value: order.customer.district },
      { key: '_payment_tx_id', value: order.paymentTxId || 'COD' },
    ],
  };
}
