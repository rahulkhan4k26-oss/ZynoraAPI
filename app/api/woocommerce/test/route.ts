import { NextRequest, NextResponse } from 'next/server';
import { normalizeStoreUrl, getWooCommerceAuthHeader } from '../../../../lib/woocommerceApi';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const storeUrl = normalizeStoreUrl(
      body.storeUrl || process.env.WOOCOMMERCE_STORE_URL || ''
    );
    const consumerKey = (
      body.consumerKey || process.env.WOOCOMMERCE_CONSUMER_KEY || ''
    ).trim();
    const consumerSecret = (
      body.consumerSecret || process.env.WOOCOMMERCE_CONSUMER_SECRET || ''
    ).trim();

    if (!storeUrl || !consumerKey || !consumerSecret) {
      return NextResponse.json(
        {
          success: false,
          message: 'WooCommerce Store URL, Consumer Key, and Consumer Secret are required.',
        },
        { status: 400 }
      );
    }

    const testEndpoint = `${storeUrl}/wp-json/wc/v3/system_status`;
    const fallbackEndpoint = `${storeUrl}/wp-json/wc/v3/products?per_page=1`;

    const headers = getWooCommerceAuthHeader(consumerKey, consumerSecret);

    // Attempt system status endpoint or fallback products endpoint
    let res = await fetch(testEndpoint, { headers, cache: 'no-store' });

    if (!res.ok) {
      // Try products endpoint fallback
      res = await fetch(fallbackEndpoint, { headers, cache: 'no-store' });
    }

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        {
          success: false,
          message: `WooCommerce API returned HTTP ${res.status}: ${res.statusText}. Please verify URL and Consumer Keys.`,
          details: errText.slice(0, 300),
        },
        { status: res.status }
      );
    }

    const data = await res.json();
    const totalProducts = res.headers.get('x-wp-total') || 'Unknown';

    return NextResponse.json({
      success: true,
      message: 'Successfully connected to WooCommerce REST API!',
      storeUrl,
      totalProducts,
      wcVersion: data.environment?.woocommerce_version || 'v3 REST API',
      storeName: data.environment?.site_title || storeUrl,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Failed to reach WooCommerce store server.',
      },
      { status: 500 }
    );
  }
}
