"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Brain, Menu, X, User, LogOut } from "lucide-react";

import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Navbar() {
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  /* ================= AUTH LISTENER ================= */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoadingAuth(false);
    });

    return () => unsub();
  }, []);
  /* ================================================= */

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  /* ================= AUTH BUTTONS ================= */

  const AuthButtons = ({ mobile = false }) => {
    if (loadingAuth) {
      return (
        <div className={`${mobile ? "w-full" : ""}`}>
          <div className="h-10 w-32 bg-gray-100 animate-pulse rounded-lg"></div>
        </div>
      );
    }

    if (user) {
      return (
        <div
          className={`flex ${
            mobile ? "flex-col space-y-3 w-full" : "items-center space-x-3"
          }`}
        >
          <div
            className={`flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-200 rounded-lg ${
              mobile && "w-full justify-center"
            }`}
          >
            <User className="w-4 h-4 text-black" />
            <span className="text-sm font-semibold text-black">
              {user.displayName || user.email}
            </span>
          </div>

          <button
            onClick={() => router.push("/game")}
            className={`px-6 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-lg font-semibold ${
              mobile && "w-full"
            }`}
          >
            Take test
          </button>

          <button
            onClick={handleLogout}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-gray-300 rounded-lg font-semibold text-black hover:text-teal-600 hover:border-teal-500 ${
              mobile && "w-full"
            }`}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      );
    }

    return (
      <div className={`${mobile ? "w-full" : ""}`}>
        <Link href="/login">
          <button
            className={`px-6 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-lg font-semibold ${
              mobile && "w-full"
            }`}
          >
            Login / Sign Up
          </button>
        </Link>
      </div>
    );
  };

  /* ================= RENDER ================= */

  return (
    <nav className="bg-white/95 backdrop-blur-xl shadow-md sticky top-0 z-50 border-b border-teal-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-xl">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-black">
              NeuroSeva
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/dashboard" className="nav-link">Dashboard</Link>
            <Link href="/game" className="nav-link">Games</Link>
            <Link href="/how-it-works" className="nav-link">How It Works</Link>
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/contact" className="nav-link">Contact</Link>
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex">
            <AuthButtons />
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-teal-200"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-teal-100">
          <div className="px-4 py-4 space-y-3">
            <Link href="/dashboard" className="mobile-link">Dashboard</Link>
            <Link href="/game" className="mobile-link">Games</Link>
            <Link href="/how-it-works" className="mobile-link">How It Works</Link>
            <Link href="/about" className="mobile-link">About</Link>
            <Link href="/contact" className="mobile-link">Contact</Link>

            <div className="pt-4 border-t border-teal-100">
              <AuthButtons mobile />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ===== Tailwind helpers ===== */
const linkClass =
  "text-black font-medium hover:text-teal-600 transition-colors";

const mobileClass =
  "block px-4 py-2 text-black font-medium hover:bg-teal-50 rounded-lg";

const NavStyle = `
.nav-link { ${linkClass} }
.mobile-link { ${mobileClass} }
`;
