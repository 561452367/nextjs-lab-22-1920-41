'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="mt-12 p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg text-center max-w-md mx-auto border border-gray-200">
      <h2 className="text-4xl text-black font-bold mb-8">
        Count: <span className="text-blue-600">{count}</span>
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => setCount(c => Math.max(0, c - 1))}
          className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition"
        >
          –
        </button>
        <button
          onClick={() => setCount(c => c + 1)}
          className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition"
        >
          +
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-8 py-4 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}