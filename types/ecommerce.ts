export interface Review {
  id: string;
  reviewerName: string;
  rating: number; // 1 to 5
  date: string;
  location?: string;
  commentBn: string;
  verifiedPurchase?: boolean;
}

export interface Product {
  id: string;
  sku: string;
  title: string;
  titleBn: string;
  category: string;
  categoryBn: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  salesCount: number;
  image: string;
  images?: string[];
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
  isHot?: boolean;
  isFeatured?: boolean;
  descriptionBn: string;
  featuresBn: string[];
  reviews?: Review[];
  options?: {
    name: string;
    nameBn: string;
    values: string[];
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOption?: string;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  address: string;
  district: string;
  upazila?: string;
  thana?: string;
  notes?: string;
}

export interface Order {
  id: string;
  wcOrderId?: number;
  wcOrderUrl?: string;
  customer: OrderCustomer;
  items: {
    productId: string;
    titleBn: string;
    price: number;
    quantity: number;
    option?: string;
  }[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  paymentTxId?: string;
  status: 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
}

export interface CheckoutConfig {
  headlineBn: string;
  subheadlineBn: string;
  deliveryInsideDhaka: number;
  deliveryOutsideDhaka: number;
  primaryColor: string; // #FF2D2C
  enableBkash: boolean;
  enableNagad: boolean;
  enableCod: boolean;
  bkashNumber: string;
  nagadNumber: string;
  hotlinePhone: string;
  whatsappNumber: string;
}

export interface WooCommerceProductCSV {
  ID: string;
  Type: string;
  SKU: string;
  Name: string;
  Published: number;
  IsFeatured: number;
  VisibilityInCatalog: string;
  ShortDescription: string;
  Description: string;
  InStock: number;
  RegularPrice: number;
  SalePrice: number;
  Categories: string;
  Images: string;
}
