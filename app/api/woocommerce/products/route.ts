import { NextRequest, NextResponse } from 'next/server';
import {
  normalizeStoreUrl,
  getWooCommerceAuthHeader,
  mapWooCommerceProductToZynora,
} from '../../../../lib/woocommerceApi';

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
          message: 'WooCommerce credentials missing.',
        },
        { status: 400 }
      );
    }

    const perPage = body.perPage || 40;
    const endpoint = `${storeUrl}/wp-json/wc/v3/products?per_page=${perPage}&status=publish`;
    const headers = getWooCommerceAuthHeader(consumerKey, consumerSecret);

    const res = await fetch(endpoint, { headers, cache: 'no-store' });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        {
          success: false,
          message: `Failed to fetch WooCommerce products (HTTP ${res.status}).`,
          details: errText.slice(0, 300),
        },
        { status: res.status }
      );
    }

    const wcProducts = await res.json();
    const mappedProducts = Array.isArray(wcProducts)
      ? wcProducts.map(mapWooCommerceProductToZynora)
      : [];

    return NextResponse.json({
      success: true,
      count: mappedProducts.length,
      products: mappedProducts,
      rawCount: res.headers.get('x-wp-total') || mappedProducts.length,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Failed to sync WooCommerce products.',
      },
      { status: 500 }
    );
  }
}
