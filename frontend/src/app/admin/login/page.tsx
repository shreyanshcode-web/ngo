"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { setToken, isAuthenticated } from "@/lib/auth";
import { apiUrl } from "@/lib/api";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // If already logged in, redirect
  if (typeof window !== "undefined" && isAuthenticated()) {
    router.replace("/admin/dashboard");
    return null;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(apiUrl("/api/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      setToken(data.token);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="/images/logo/logopng.png"
            alt="Triveni Sansthan"
            className="w-16 h-16 object-contain mx-auto mb-3"
          />
          <h1 className="font-display text-2xl font-semibold text-charcoal">
            Admin Login
          </h1>
          <p className="text-sm text-warm-gray mt-1">
            Sign in to manage your website
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl border border-sand/30 p-8 shadow-[0_8px_40px_rgba(0,0,0,0.06)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-charcoal mb-1.5"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@trivenisansthan.org"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 transition-all text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-charcoal mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-2.5 pr-10 rounded-xl bg-white/70 border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray hover:text-charcoal transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-500 bg-red-50 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-forest hover:bg-forest-dark text-white text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-[11px] text-warm-gray text-center">
            Authorized admin access only. Unauthorized access is prohibited.
          </p>
        </div>
      </div>
    </div>
  );
}
