'use client'; // Required for CartProvider (useState) and any client features

import "./globals.css";
import { CartProvider } from '@/lib/cart-context';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 antialiased">
        
        <nav className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <div className="text-2xl font-bold tracking-tight">Activity</div>
            <div className="space-x-8 text-lg">
              <a href="/" className="hover:text-blue-200 transition">Home</a>
              <a href="/posts" className="hover:text-blue-200 transition">Posts</a>
              <a href="/contact" className="hover:text-blue-200 transition">Contact</a>
              <a href="/shop" className="hover:text-blue-200 transition">Shop</a>
            </div>
          </div>
        </nav>

        
        <CartProvider>
          <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-10">
            {children}
          </main>

          <footer className="bg-gray-900 text-gray-400 text-center py-6">
            <p>© {year} Franc Jirah J.</p>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}