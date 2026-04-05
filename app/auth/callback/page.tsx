'use client';

import { useEffect } from 'react';

export default function AuthCallback() {
  useEffect(() => {
    if (window.opener) {
      // Send the full URL (which contains the access token in the hash) back to the main window
      window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', url: window.location.href }, '*');
      window.close();
    } else {
      window.location.href = '/dashboard';
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans" dir="rtl">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-2">بە سەرکەوتوویی بەسترایەوە!</h2>
        <p className="text-gray-500">ئێستا ئەم پەنجەرەیە دادەخرێت و دەگەڕێیتەوە بۆ داشبۆرد...</p>
      </div>
    </div>
  );
}
