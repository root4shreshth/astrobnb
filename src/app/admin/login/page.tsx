"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/lib/store";
import { SITE_NAME } from "@/lib/constants";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminLogin(password)) {
      router.push("/admin");
    } else {
      setError("Invalid password");
      setPassword("");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4" style={{ background: "#f8f9fb", color: "#1a1a2e" }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-xl font-bold" style={{ color: "#0072b5" }}>{SITE_NAME}</div>
          <p className="mt-2 text-sm" style={{ color: "#6b7280" }}>Admin Panel</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border p-8 shadow-sm"
          style={{ background: "#ffffff", borderColor: "#e5e7eb" }}
        >
          <h1 className="text-lg font-semibold mb-6" style={{ color: "#1f2937" }}>
            Sign In
          </h1>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter admin password"
                className="w-full rounded-xl border px-4 py-3 text-base outline-none focus:ring-2"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
                autoFocus
              />
              {error && (
                <p className="mt-1.5 text-xs text-red-500">{error}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full rounded-xl px-4 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
              style={{ background: "#0072b5" }}
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
