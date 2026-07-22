import { Product } from '../types/ecommerce';

export function generateWooCommerceCSV(products: Product[]): string {
  const headers = [
    'ID',
    'Type',
    'SKU',
    'Name',
    'Published',
    'Is featured?',
    'Visibility in catalog',
    'Short description',
    'Description',
    'In stock?',
    'Regular price',
    'Sale price',
    'Categories',
    'Images'
  ];

  const rows = products.map((p, idx) => {
    return [
      idx + 1001,
      'simple',
      p.sku,
      `"${p.titleBn.replace(/"/g, '""')}"`,
      1,
      p.isFeatured ? 1 : 0,
      'visible',
      `"${p.descriptionBn.replace(/"/g, '""')}"`,
      `"${p.descriptionBn.replace(/"/g, '""')} - ${p.featuresBn.join(', ')}"`,
      p.stockStatus === 'in_stock' || p.stockStatus === 'low_stock' ? 1 : 0,
      p.originalPrice,
      p.price,
      `"${p.categoryBn}"`,
      `"${p.image}"`
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

export function generateWordPressCheckoutPhpSnippet(options: {
  primaryColor?: string;
  bkashNumber?: string;
  nagadNumber?: string;
  insideDhakaFee?: number;
  outsideDhakaFee?: number;
}): string {
  const color = options.primaryColor || '#FF2D2C';
  const bkash = options.bkashNumber || '01700-000000';
  const nagad = options.nagadNumber || '01800-000000';
  const insideFee = options.insideDhakaFee || 80;
  const outsideFee = options.outsideDhakaFee || 150;

  return `<?php
/**
 * Plugin Name: Zynora - Express Checkout & WooCommerce Red Theme
 * Description: Custom 1-Page Express Checkout for WooCommerce with Bangladeshi Districts & Upazilas, Phone Validation, bKash/Nagad options, and #FF2D2C Theme Styling for Zynora Online Shop.
 * Version: 1.0.0
 * Author: Zynora Online Shop Studio
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

// 1. Enqueue Hind Siliguri Font & Primary Red CSS Styling
add_action( 'wp_enqueue_scripts', 'bd_express_checkout_enqueue_styles' );
function bd_express_checkout_enqueue_styles() {
    wp_enqueue_style( 'google-font-hind-siliguri', 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap', array(), null );
    
    $custom_css = "
        :root {
            --primary-red: ${color};
            --primary-red-hover: #D91F1E;
        }
        body, button, input, select, textarea {
            font-family: 'Hind Siliguri', sans-serif !important;
        }
        /* Custom Express Checkout Styles */
        .woocommerce-checkout .button#place_order, 
        .bd-express-checkout-btn {
            background-color: ${color} !important;
            color: #ffffff !important;
            font-size: 18px !important;
            font-weight: 700 !important;
            padding: 14px 28px !important;
            border-radius: 8px !important;
            border: none !important;
            width: 100% !important;
            box-shadow: 0 4px 12px rgba(255, 45, 44, 0.25) !important;
            transition: all 0.2s ease-in-out !important;
        }
        .woocommerce-checkout .button#place_order:hover {
            background-color: #D91F1E !important;
            transform: translateY(-1px);
        }
        .bd-trust-badge {
            display: flex;
            align-items: center;
            gap: 8px;
            background: #FFF0F0;
            border: 1px solid ${color};
            padding: 10px 14px;
            border-radius: 6px;
            margin-bottom: 15px;
            font-weight: 600;
            color: ${color};
        }
        .bd-bkash-box {
            background-color: #E2136E;
            color: #ffffff;
            padding: 12px 16px;
            border-radius: 8px;
            margin-top: 10px;
        }
        .bd-nagad-box {
            background-color: #F7921E;
            color: #ffffff;
            padding: 12px 16px;
            border-radius: 8px;
            margin-top: 10px;
        }
    ";
    wp_add_inline_style( 'woocommerce-inline', $custom_css );
}

// 2. Add Bangladeshi Districts Dropdown in WooCommerce Checkout
add_filter( 'woocommerce_states', 'bd_custom_bangladesh_districts' );
function bd_custom_bangladesh_districts( $states ) {
    $states['BD'] = array(
        'DH'  => 'ঢাকা (Dhaka)',
        'CTG' => 'চট্টগ্রাম (Chittagong)',
        'SYL' => 'সিলেট (Sylhet)',
        'RAJ' => 'রাজশাহী (Rajshahi)',
        'KHL' => 'খুলনা (Khulna)',
        'BAR' => 'বরিশাল (Barisal)',
        'RNG' => 'রংপুর (Rangpur)',
        'MYM' => 'ময়মনসিংহ (Mymensingh)',
        'GZP' => 'গাজীপুর (Gazipur)',
        'NRG' => 'নারায়ণগঞ্জ (Narayanganj)',
        'CML' => 'কুমিল্লা (Comilla)',
        'CXB' => 'কক্সবাজার (Cox\'s Bazar)',
        'OTH' => 'অন্যান্য জেলা (Other Districts)',
    );
    return $states;
}

// 3. Dynamic Shipping Fee (Inside Dhaka ৳${insideFee}, Outside Dhaka ৳${outsideFee})
add_action( 'woocommerce_package_rates', 'bd_custom_shipping_rates_by_district', 10, 2 );
function bd_custom_shipping_rates_by_district( $rates, $package ) {
    $destination_state = isset( $package['destination']['state'] ) ? $package['destination']['state'] : '';
    $inside_fee = ${insideFee};
    $outside_fee = ${outsideFee};

    foreach ( $rates as $rate_id => $rate ) {
        if ( 'DH' === $destination_state ) {
            $rates[$rate_id]->cost = $inside_fee;
        } else {
            $rates[$rate_id]->cost = $outside_fee;
        }
    }
    return $rates;
}

// 4. Custom Mobile Phone Validation (01XXXXXXXXX)
add_action('woocommerce_checkout_process', 'bd_custom_checkout_phone_validation');
function bd_custom_checkout_phone_validation() {
    if ( isset($_POST['billing_phone']) ) {
        $phone = sanitize_text_field($_POST['billing_phone']);
        if ( ! preg_match('/^01[3-9]\\d{8}$/', $phone) ) {
            wc_add_notice( __( 'দয়া করে একটি সঠিক ১১ ডিজিটের বাংলাদেশী মোবাইল নম্বর লিখুন। (যেমন: 01700000000)' ), 'error' );
        }
    }
}

// 5. Add bKash & Nagad Payment Notice Below Payment Gateway Selection
add_action( 'woocommerce_review_order_after_payment', 'bd_add_payment_instructions' );
function bd_add_payment_instructions() {
    echo '<div class="bd-trust-badge">
        <span>🚚 পণ্য হাতে পেয়ে মুল্য পরিশোধ করুন (ক্যাশ অন ডেলিভারি)</span>
    </div>';
    echo '<div style="font-size: 13px; color: #555; margin-top: 10px;">
        <p><strong>বিকাশ সেন্ড মানি:</strong> ${bkash}</p>
        <p><strong>নগদ সেন্ড মানি:</strong> ${nagad}</p>
    </div>';
}
`;
}
