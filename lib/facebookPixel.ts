import { Product, CartItem, Order } from '../types/ecommerce';

declare global {
  interface Window {
    fbq?: any;
    _fbq?: any;
  }
}

// Function to safely get or initialize Meta Pixel
export function initFacebookPixel(pixelId?: string) {
  if (typeof window === 'undefined' || !pixelId) return;

  const cleanPixelId = pixelId.trim();
  if (!cleanPixelId) return;

  if (window.fbq) {
    try {
      window.fbq('init', cleanPixelId);
      window.fbq('track', 'PageView');
    } catch (e) {
      console.warn('Facebook Pixel track error:', e);
    }
    return;
  }

  // Inject Meta Pixel Base Code
  (function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
    if (f.fbq) return;
    n = f.fbq = function (...args: any[]) {
      n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(
    window,
    document,
    'script',
    'https://connect.facebook.net/en_US/fbevents.js'
  );

  try {
    if (window.fbq) {
      window.fbq('init', cleanPixelId);
      window.fbq('track', 'PageView');
    }
  } catch (e) {
    console.warn('Facebook Pixel init error:', e);
  }
}

// Track PageView Event
export function trackPageView() {
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      window.fbq('track', 'PageView');
    } catch (e) {
      console.warn('Pixel PageView error:', e);
    }
  }
}

// Track ViewContent Event
export function trackViewContent(product: Product) {
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      window.fbq('track', 'ViewContent', {
        content_name: product.titleBn || product.title,
        content_category: product.categoryBn || product.category,
        content_ids: [product.id, product.sku],
        content_type: 'product',
        value: product.price,
        currency: 'BDT',
      });
    } catch (e) {
      console.warn('Pixel ViewContent error:', e);
    }
  }
}

// Track AddToCart Event
export function trackAddToCart(product: Product, quantity: number = 1) {
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      window.fbq('track', 'AddToCart', {
        content_name: product.titleBn || product.title,
        content_category: product.categoryBn || product.category,
        content_ids: [product.id, product.sku],
        content_type: 'product',
        value: product.price * quantity,
        currency: 'BDT',
        num_items: quantity,
      });
    } catch (e) {
      console.warn('Pixel AddToCart error:', e);
    }
  }
}

// Track InitiateCheckout Event
export function trackInitiateCheckout(items: CartItem[], total: number) {
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      window.fbq('track', 'InitiateCheckout', {
        content_ids: items.map((i) => i.product.id),
        content_type: 'product',
        value: total,
        currency: 'BDT',
        num_items: items.reduce((sum, i) => sum + i.quantity, 0),
      });
    } catch (e) {
      console.warn('Pixel InitiateCheckout error:', e);
    }
  }
}

// Track Purchase Event
export function trackPurchase(order: Order) {
  if (typeof window !== 'undefined' && window.fbq) {
    try {
      window.fbq('track', 'Purchase', {
        content_ids: order.items.map((i) => i.productId),
        content_type: 'product',
        value: order.total,
        currency: 'BDT',
        num_items: order.items.reduce((sum, i) => sum + i.quantity, 0),
        order_id: order.wcOrderId ? `WC-${order.wcOrderId}` : order.id,
      });
    } catch (e) {
      console.warn('Pixel Purchase error:', e);
    }
  }
}

// Generate WordPress / WooCommerce PHP Snippet including Facebook Meta Pixel & CAPI
export function generateMetaPixelWordPressPhpSnippet(pixelId: string = '123456789012345'): string {
  const cleanId = pixelId.trim() || '123456789012345';
  return `<?php
/**
 * Facebook Meta Pixel & WooCommerce Conversions Integration
 * Auto-injects Meta Pixel (${cleanId}) on WordPress head and tracks PageView, ViewContent, AddToCart, & Purchase events.
 */

add_action('wp_head', 'zynora_add_facebook_pixel_script');
function zynora_add_facebook_pixel_script() {
    $pixel_id = '${cleanId}';
    if (empty($pixel_id)) return;
    ?>
    <!-- Meta Pixel Code -->
    <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '<?php echo esc_js($pixel_id); ?>');
    fbq('track', 'PageView');
    </script>
    <noscript>
      <img height="1" width="1" style="display:none" 
           src="https://www.facebook.com/tr?id=<?php echo esc_attr($pixel_id); ?>&ev=PageView&noscript=1"/>
    </noscript>
    <!-- End Meta Pixel Code -->
    <?php
}

// Track WooCommerce ViewContent, AddToCart & Purchase Events
add_action('woocommerce_after_single_product', 'zynora_track_wc_view_content');
function zynora_track_wc_view_content() {
    global $product;
    if (!$product) return;
    ?>
    <script>
    if (typeof fbq !== 'undefined') {
        fbq('track', 'ViewContent', {
            content_name: '<?php echo esc_js($product->get_name()); ?>',
            content_ids: ['<?php echo esc_js($product->get_id()); ?>'],
            content_type: 'product',
            value: <?php echo esc_js($product->get_price() ?: 0); ?>,
            currency: 'BDT'
        });
    }
    </script>
    <?php
}

add_action('woocommerce_thankyou', 'zynora_track_wc_purchase');
function zynora_track_wc_purchase($order_id) {
    if (!$order_id) return;
    $order = wc_get_order($order_id);
    if (!$order) return;
    ?>
    <script>
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Purchase', {
            content_type: 'product',
            value: <?php echo esc_js($order->get_total()); ?>,
            currency: 'BDT',
            order_id: '<?php echo esc_js($order_id); ?>'
        });
    }
    </script>
    <?php
}
`;
}
