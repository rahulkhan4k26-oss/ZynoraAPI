import { NextRequest, NextResponse } from 'next/server';
import {
  normalizeStoreUrl,
  getWooCommerceAuthHeader,
  mapZynoraOrderToWooCommerce,
} from '../../../../lib/woocommerceApi';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { order, storeUrl: reqUrl, consumerKey: reqKey, consumerSecret: reqSecret } = body;

    const storeUrl = normalizeStoreUrl(
      reqUrl || process.env.WOOCOMMERCE_STORE_URL || ''
    );
    const consumerKey = (
      reqKey || process.env.WOOCOMMERCE_CONSUMER_KEY || ''
    ).trim();
    const consumerSecret = (
      reqSecret || process.env.WOOCOMMERCE_CONSUMER_SECRET || ''
    ).trim();

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order data is missing.' },
        { status: 400 }
      );
    }

    if (!storeUrl || !consumerKey || !consumerSecret) {
      return NextResponse.json(
        {
          success: false,
          message: 'WooCommerce API Credentials missing.',
        },
        { status: 400 }
      );
    }

    const wcOrderPayload = mapZynoraOrderToWooCommerce(order);
    const endpoint = `${storeUrl}/wp-json/wc/v3/orders`;
    const headers = getWooCommerceAuthHeader(consumerKey, consumerSecret);

    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(wcOrderPayload),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        {
          success: false,
          message: `WooCommerce order creation failed (HTTP ${res.status}).`,
          details: errText.slice(0, 300),
        },
        { status: res.status }
      );
    }

    const createdWcOrder = await res.json();

    return NextResponse.json({
      success: true,
      message: `Order successfully posted to WooCommerce!`,
      wcOrderId: createdWcOrder.id,
      wcOrderNumber: createdWcOrder.number || createdWcOrder.id,
      wcStatus: createdWcOrder.status,
      wcOrderUrl: `${storeUrl}/wp-admin/post.php?post=${createdWcOrder.id}&action=edit`,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Failed to submit order to WooCommerce.',
      },
      { status: 500 }
    );
  }
}
