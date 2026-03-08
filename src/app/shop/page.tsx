'use client';

import { useCart } from '@/lib/cart-context';

const products = [
  { id: 1, name: 'Fortnite', price: 2900.99 },
  { id: 2, name: 'Apple', price: 12.99 },
  { id: 3, name: 'Pen', price: 129.99 },
];

export default function ShopPage() {
  const { addItem } = useCart(); 

  return (
    <div className="py-10 md:py-16">
      <h1 className="text-4xl text-white md:text-5xl font-bold text-center mb-12 md:mb-16 text-gray-900">
        Shop
      </h1>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {products.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-7 flex flex-col"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {product.name}
              </h3>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-2xl font-bold text-green-700">
                  ${product.price.toFixed(2)}
                </span>
                <button
                  onClick={() => addItem(product)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}