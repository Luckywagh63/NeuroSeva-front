"use client";
import { useState } from 'react';
import CognitiveFingerprintLogin from '@/components/CognitiveFingerprintLogin';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [showFingerprint, setShowFingerprint] = useState(false);

  const handleFingerprintSuccess = (userId) => {
    // Store user ID and redirect to dashboard
    if (typeof window !== 'undefined') {
      localStorage.setItem('userId', userId);
    }
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Choose your login method</p>
        </div>

        <div className="space-y-4">
          {!showFingerprint ? (
            <>
              <button
                onClick={() => setShowFingerprint(true)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl py-4 font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Login with Cognitive ID</span>
              </button>
              <div className="text-center text-gray-500 text-sm">
                or
              </div>
              <Link
                href="/dashboard"
                className="block w-full bg-white border-2 border-teal-500 text-teal-600 rounded-xl py-4 font-bold hover:bg-teal-50 transition-all text-center"
              >
                Continue as Guest
              </Link>
            </>
          ) : (
            <CognitiveFingerprintLogin onSuccess={handleFingerprintSuccess} />
          )}
        </div>
      </div>
    </div>
  );
}

