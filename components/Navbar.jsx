"use client";
import React, { useState, useEffect } from 'react';
import { Brain, Menu, X, LogIn, LogOut, User } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInAnonymously, signOut } from 'firebase/auth';

// --- Firebase Configuration from .env file ---
// For a Next.js app, environment variables must be prefixed with NEXT_PUBLIC_
// to be exposed to the browser.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// --- Initialize Firebase ---
let app;
let auth;

// This check prevents the app from crashing if the Firebase config is missing.
if (firebaseConfig && firebaseConfig.apiKey) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
  } catch (e) {
    console.error("Error initializing Firebase:", e);
  }
} else {
  console.warn("Firebase configuration is missing from your .env.local file. Authentication features will be disabled.");
}

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    if (!auth) {
      setIsAuthReady(true);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    if (!auth) return;
    try {
      await signInAnonymously(auth);
    } catch (error) {
      console.error("Anonymous sign-in failed:", error);
    }
  };
  
  const handleGetStarted = async () => {
      if(user) {
          // If user is already logged in, redirect to the test page.
          window.location.href = '/game'; 
      } else {
          // If not logged in, sign in anonymously first.
          if (!auth) return;
          try {
              await signInAnonymously(auth);
              // After successful login, the onAuthStateChanged listener will update the user state,
              // and the user can then proceed. We'll redirect here as well for immediate action.
              window.location.href = '/game';
          } catch (error) {
              console.error("Anonymous sign-in failed:", error);
          }
      }
  };

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  const AuthButtons = ({ isMobile = false }) => {
     if (!isAuthReady) {
        return <div className="h-10"></div>; // Placeholder to prevent layout shift
     }
      
    if (user) {
      return (
        <div className={`flex items-center space-x-3 ${isMobile ? 'flex-col space-y-3 space-x-0 w-full' : ''}`}>
           <div className={`flex items-center space-x-2 px-4 py-2 bg-teal-50 border border-teal-200 rounded-lg ${isMobile ? 'w-full justify-center' : ''}`}>
             <User className="w-4 h-4 text-teal-600" />
             <span className="text-sm font-semibold text-teal-700">Signed In</span>
           </div>
           <button 
             onClick={() => window.location.href = '/game'}
             className={`px-6 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-lg hover:from-teal-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg font-semibold ${isMobile ? 'w-full' : ''}`}>
             Take Test
           </button>
           <button 
             onClick={handleLogout} 
             className={`flex items-center justify-center space-x-2 px-4 py-2.5 text-gray-700 hover:text-teal-600 font-semibold transition-colors border-2 border-gray-300 hover:border-teal-500 rounded-lg hover:bg-teal-50 ${isMobile ? 'w-full' : ''}`}>
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      );
    }

    return (
      <div className={`flex items-center space-x-3 ${isMobile ? 'flex-col space-y-3 space-x-0 w-full' : ''}`}>
        <button 
          onClick={handleLogin} 
          className={`flex items-center justify-center space-x-2 px-5 py-2.5 text-teal-600 hover:text-teal-700 font-semibold transition-colors border-2 border-teal-500 hover:border-teal-600 rounded-lg hover:bg-teal-50 ${isMobile ? 'w-full' : ''}`}>
            <LogIn className="w-4 h-4" />
            <span>Login</span>
        </button>
        <button 
          onClick={handleGetStarted} 
          className={`px-6 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-lg hover:from-teal-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg font-semibold ${isMobile ? 'w-full' : ''}`}>
          Get Started
        </button>
      </div>
    );
  };

  return (
    <nav className="bg-white/95 backdrop-blur-xl shadow-md sticky top-0 z-50 border-b-2 border-teal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.location.href = '/'}>
            <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-xl shadow-md">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              MindCare
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/dashboard" className="text-gray-700 hover:text-teal-600 transition-colors font-semibold hover:underline decoration-2 decoration-teal-500 underline-offset-4">Dashboard</a>
            <a href="/neurotwin" className="text-gray-700 hover:text-teal-600 transition-colors font-semibold hover:underline decoration-2 decoration-teal-500 underline-offset-4">NeuroTwin</a>
            <a href="/games/memory-match" className="text-gray-700 hover:text-teal-600 transition-colors font-semibold hover:underline decoration-2 decoration-teal-500 underline-offset-4">Games</a>
            <a href="#features" className="text-gray-700 hover:text-teal-600 transition-colors font-semibold hover:underline decoration-2 decoration-teal-500 underline-offset-4">Features</a>
            <a href="#how-it-works" className="text-gray-700 hover:text-teal-600 transition-colors font-semibold hover:underline decoration-2 decoration-teal-500 underline-offset-4">How It Works</a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center">
            {auth ? <AuthButtons /> : <span className="text-sm text-gray-500 font-medium">Login unavailable</span>}
          </div>


          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-teal-100 transition-colors border border-teal-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-teal-600" /> : <Menu className="w-6 h-6 text-teal-600" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t-2 border-teal-100 shadow-lg">
          <div className="px-4 py-4 space-y-3">
            <a href="/dashboard" className="block px-4 py-3 text-gray-700 hover:bg-teal-50 rounded-lg transition-colors font-semibold hover:text-teal-600 border border-transparent hover:border-teal-200">Dashboard</a>
            <a href="/neurotwin" className="block px-4 py-3 text-gray-700 hover:bg-teal-50 rounded-lg transition-colors font-semibold hover:text-teal-600 border border-transparent hover:border-teal-200">NeuroTwin</a>
            <a href="/games/memory-match" className="block px-4 py-3 text-gray-700 hover:bg-teal-50 rounded-lg transition-colors font-semibold hover:text-teal-600 border border-transparent hover:border-teal-200">Games</a>
            <a href="#features" className="block px-4 py-3 text-gray-700 hover:bg-teal-50 rounded-lg transition-colors font-semibold hover:text-teal-600 border border-transparent hover:border-teal-200">Features</a>
            <a href="#how-it-works" className="block px-4 py-3 text-gray-700 hover:bg-teal-50 rounded-lg transition-colors font-semibold hover:text-teal-600 border border-transparent hover:border-teal-200">How It Works</a>
            <div className="border-t-2 border-teal-100 pt-4">
              {auth ? <AuthButtons isMobile={true} /> : <span className="block text-center text-sm text-gray-500 font-medium py-2">Login unavailable</span>}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;