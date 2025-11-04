import { Sticker } from '@/types';
import StickerCard from '@/components/StickerCard';
import stickersData from '@/data/stickers.json';

const stickers: Sticker[] = stickersData;

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Programming Language Stickers
          </h1>
          <p className="text-xl text-gray-600">
            Show off your favorite languages with these high-quality stickers!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {stickers.map((sticker) => (
            <StickerCard key={sticker.id} sticker={sticker} />
          ))}
        </div>
      </div>
    </main>
  );
}
