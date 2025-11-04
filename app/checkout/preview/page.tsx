'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { generateOrderId } from '@/utils/orderUtils';

export default function OrderPreviewPage() {
  const router = useRouter();
  const { items, getTotalPrice } = useCart();
  const [orderId, setOrderId] = useState<string>('');

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
      return;
    }
    setOrderId(generateOrderId());
  }, [items.length, router]);

  if (items.length === 0) {
    return null;
  }

  const subtotal = getTotalPrice();
  const shipping = 4.99;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Order Preview</h1>
          <p className="text-gray-600 mb-8">Review your order before proceeding to checkout</p>

          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-4 pb-4 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Order Details</h2>
              <span className="text-sm text-gray-600 font-mono">{orderId}</span>
            </div>

            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.sticker.id} className="flex items-center gap-4">
                  <div className="relative w-16 h-16 bg-gray-100 rounded flex items-center justify-center p-2">
                    <Image
                      src={item.sticker.image}
                      alt={item.sticker.name}
                      width={50}
                      height={50}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.sticker.name}</h3>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      ${(item.sticker.price * item.quantity).toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-600">
                      ${item.sticker.price.toFixed(2)} each
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t mt-6 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Shipping Information
            </h3>
            <p className="text-blue-800 text-sm">
              Shipping address and customer information will be collected during the checkout
              process using the embedded checkout solution.
            </p>
          </div>

          <div className="flex gap-4">
            <Link
              href="/cart"
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-3 px-6 rounded-lg text-center transition-colors duration-200"
            >
              Back to Cart
            </Link>
            <Link
              href={`/checkout?orderId=${orderId}`}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors duration-200"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
