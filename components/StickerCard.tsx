'use client';

import Image from 'next/image';
import { Sticker } from '@/types';
import { useCart } from '@/contexts/CartContext';

interface StickerCardProps {
  sticker: Sticker;
}

export default function StickerCard({ sticker }: StickerCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 bg-gray-100 flex items-center justify-center p-6">
        <Image
          src={sticker.image}
          alt={sticker.name}
          width={120}
          height={120}
          className="object-contain"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{sticker.name}</h3>
        <p className="text-sm text-gray-600 mb-4">{sticker.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${sticker.price.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(sticker)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
