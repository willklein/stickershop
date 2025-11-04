'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { items, getTotalPrice } = useCart();
  const [orderId, setOrderId] = useState<string>('');

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
      return;
    }

    const orderIdFromParams = searchParams.get('orderId');
    if (orderIdFromParams) {
      setOrderId(orderIdFromParams);
    }
  }, [items.length, router, searchParams]);

  if (items.length === 0) {
    return null;
  }

  const total = getTotalPrice() + 4.99;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Checkout</h1>
          <p className="text-gray-600 mb-8">Order ID: {orderId}</p>

          <div className="bg-white rounded-lg shadow-md p-8 mb-6">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Order Total: ${total.toFixed(2)}
              </h2>
              <p className="text-gray-600">
                Complete your purchase using the embedded checkout form below.
              </p>
            </div>

            <div className="border-4 border-dashed border-blue-300 bg-blue-50 rounded-lg p-12 text-center">
              <div className="max-w-md mx-auto">
                <svg
                  className="w-16 h-16 mx-auto mb-4 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
                <h3 className="text-xl font-semibold text-blue-900 mb-2">
                  Embedded Checkout Integration
                </h3>
                <p className="text-blue-800 mb-4">
                  This is where your embedded checkout solution will be rendered.
                </p>
                <div className="text-left bg-white rounded p-4 mb-4">
                  <code className="text-sm text-gray-700">
                    <div className="mb-2 font-semibold">Integration Point:</div>
                    <div className="text-xs text-gray-600">
                      {`// Add your checkout component here`}
                      <br />
                      {`<YourEmbeddedCheckout`}
                      <br />
                      {`  orderId="${orderId}"`}
                      <br />
                      {`  amount={${total.toFixed(2)}}`}
                      <br />
                      {`  onSuccess={() => router.push('/confirmation?orderId=' + orderId)}`}
                      <br />
                      {`/>`}
                    </div>
                  </code>
                </div>
                <p className="text-sm text-blue-700">
                  After successful payment, the user will be redirected to the confirmation page.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <svg
                className="w-5 h-5 text-yellow-600 mr-2 mt-0.5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h4 className="font-semibold text-yellow-900 mb-1">Development Note</h4>
                <p className="text-sm text-yellow-800">
                  This is a placeholder for your embedded checkout solution. Replace the dashed
                  box with your actual checkout component.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => router.push(`/confirmation?orderId=${orderId}`)}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Demo: Skip to Confirmation
            </button>
            <p className="text-sm text-gray-500 mt-2">
              For testing purposes - remove this button in production
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
