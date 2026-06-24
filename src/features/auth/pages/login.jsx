import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { LoginForm } from "../components/LoginForm.jsx";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* LEFT SIDE */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <span className="inline-flex w-fit px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
            Welcome Back
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight">
            Sign in to continue your work.
          </h1>

          <p className="mt-6 text-slate-300 text-lg max-w-lg">
            Manage your projects, monitor activity, and access all features from
            one place.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          {/* LOGO */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Sign In</h2>

            <p className="text-slate-500 mt-2">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* CARD */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-8">
            <LoginForm />
          </div>

          {/* FOOTER */}
          <p className="text-center text-sm text-slate-500 mt-6">
            Don't have an account?{" "}
            <button className="font-semibold text-slate-900 hover:underline">
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
