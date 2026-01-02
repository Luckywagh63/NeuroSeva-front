"use client";

import React, { useState } from "react";
import {
  Brain,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

/* ================= LOGIN PAGE ================= */

export function LoginPage({ onSwitchToSignup }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      router.push("/");
    } catch (err) {
      alert(err.message);
    }
  };

  const googleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
        <div className="text-center mb-6">
          <div className="inline-flex bg-gradient-to-br from-teal-500 to-blue-600 p-3 rounded-2xl mb-4">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-gray-500">Sign in to NeuroSeva</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="font-semibold">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" />
              <input
                name="email"
                type="email"
                onChange={handleChange}
                className="w-full pl-10 py-3 border rounded-lg"
                required
              />
            </div>
          </div>

          <div>
            <label className="font-semibold">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" />
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                onChange={handleChange}
                className="w-full pl-10 pr-10 py-3 border rounded-lg"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white py-3 rounded-lg flex justify-center gap-2">
            Sign In <ArrowRight />
          </button>
        </form>

        <div className="my-5 text-center text-gray-400">OR</div>

        {/* GOOGLE LOGIN */}
        <button
          onClick={googleLogin}
          className="w-full flex items-center justify-center gap-3 border py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
        >
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path
              fill="#EA4335"
              d="M24 9.5c3.14 0 5.97 1.08 8.19 2.86l6.1-6.1C34.52 2.64 29.6 0 24 0 14.64 0 6.44 5.38 2.56 13.22l7.1 5.51C11.48 13.24 17.26 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.1 24.55c0-1.56-.14-3.05-.4-4.5H24v8.51h12.4c-.54 2.9-2.19 5.36-4.66 7.04l7.1 5.51c4.15-3.83 6.26-9.47 6.26-16.56z"
            />
            <path
              fill="#FBBC05"
              d="M9.66 28.73A14.5 14.5 0 0 1 9.5 24c0-1.63.28-3.2.77-4.73l-7.1-5.51A23.93 23.93 0 0 0 0 24c0 3.84.92 7.46 2.56 10.78l7.1-5.51z"
            />
            <path
              fill="#34A853"
              d="M24 48c5.6 0 10.52-1.84 14.03-4.99l-7.1-5.51c-1.97 1.32-4.49 2.1-6.93 2.1-6.74 0-12.52-3.74-15.34-9.23l-7.1 5.51C6.44 42.62 14.64 48 24 48z"
            />
          </svg>
          Continue with Google
        </button>

        <p className="mt-6 text-center">
          Don’t have an account?{" "}
          <button
            onClick={onSwitchToSignup}
            className="text-teal-600 font-semibold"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}

/* ================= SIGNUP PAGE ================= */

export function SignupPage({ onSwitchToLogin }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      await updateProfile(res.user, {
        displayName: formData.fullName,
      });

      router.push("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />
          <button className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white py-3 rounded-lg">
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center">
          Already have an account?{" "}
          <button
            onClick={onSwitchToLogin}
            className="text-teal-600 font-semibold"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}

/* ================= PAGE SWITCH ================= */

export default function AuthPages() {
  const [page, setPage] = useState("login");

  return page === "login" ? (
    <LoginPage onSwitchToSignup={() => setPage("signup")} />
  ) : (
    <SignupPage onSwitchToLogin={() => setPage("login")} />
  );
}
