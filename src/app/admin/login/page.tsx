"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Invalid credentials");
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <main className="min-h-screen bg-forest text-linen flex items-center justify-center px-5">
      <div className="w-full max-w-md rounded-3xl bg-linen text-forest p-8 md:p-10 shadow-2xl border border-sage/30">
        <div className="w-12 h-12 rounded-2xl bg-forest text-linen flex items-center justify-center mb-6">
          <Lock size={20} />
        </div>

        <h1 className="text-3xl font-black tracking-tight">Admin Login</h1>
        <p className="mt-1 text-sm text-forest/70">
          Sign in to manage your portfolio content.
        </p>

        {error && (
          <div className="mt-5 px-4 py-2.5 rounded-xl bg-forest text-linen text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-sage/60 border border-forest/15 text-sm font-medium focus:outline-none focus:border-forest"
              placeholder="admin@yourdomain.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-sage/60 border border-forest/15 text-sm font-medium focus:outline-none focus:border-forest"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full py-3.5 rounded-full bg-forest text-linen font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </main>
  );
}
