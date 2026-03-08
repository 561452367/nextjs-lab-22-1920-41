'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);


  useEffect(() => {
    setIsClient(true);
  }, []);

  const fakeLogin = () => {
    if (!isClient) return;
    document.cookie = "auth-token=demo-logged-in; path=/; max-age=3600";
    alert("Fake login successful! Cookie set.");
    router.push('/');
  };

 

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center space-y-8">
        <h1 className="text-4xl font-bold text-gray-900">Login</h1>

       

        <div className="space-y-4 mt-8">
          <button
            onClick={fakeLogin}
            className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Login (Set Cookie)
          </button>

         
        </div>

        
      </div>
    </div>
  );
}