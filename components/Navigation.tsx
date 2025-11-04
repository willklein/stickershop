'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';

export default function Navigation() {
  const { getTotalItems } = useCart();
  const itemCount = getTotalItems();

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:text-gray-300">
            Sticker Shop
          </Link>
          <div className="flex items-center space-x-6">
            <Link href="/" className="hover:text-gray-300">
              Shop
            </Link>
            <Link href="/cart" className="relative hover:text-gray-300">
              Cart
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
