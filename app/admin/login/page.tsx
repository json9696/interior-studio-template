"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setMessage("Login successful");
        localStorage.setItem("admin_token", data.token ?? "");
        router.push("/admin");
      } else {
        setStatus("error");
        setMessage(data.error ?? "Invalid credentials");
      }
    } catch (err) {
      setStatus("error");
      setMessage("An error occurred");
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen text-stone-900 selection:bg-stone-900 selection:text-stone-50">
      <div className="pt-40 pb-32 px-8 max-w-md mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-serif">Admin Login</span>
        <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight">Admin Login</h1>
        <p className="text-lg text-stone-600 font-light leading-relaxed mt-4">
          Enter your credentials to access the admin dashboard.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6 mt-8">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-stone-400 font-serif">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              className="w-full bg-transparent border-b border-stone-400 py-2 outline-none focus:border-stone-900 transition font-light"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-stone-400 font-serif">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              className="w-full bg-transparent border-b border-stone-400 py-2 outline-none focus:border-stone-900 transition font-light"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-stone-900 text-white py-4 text-xs uppercase tracking-widest hover:opacity-70 transition disabled:opacity-50"
          >
            {status === "loading" ? "Signing in…" : "Sign In"}
          </button>

          {status === "error" && (
            <p className="text-rose-500 text-xs uppercase tracking-widest font-medium">
              {message}
            </p>
          )}
        </form>

        <p className="mt-8 text-center text-xs uppercase tracking-widest text-stone-400">
          <Link href="/" className="hover:opacity-70 transition">Return to website</Link>
        </p>
      </div>
    </div>
  );
}
