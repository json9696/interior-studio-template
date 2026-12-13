"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        e.currentTarget.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
      <div className="space-y-8">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-500 font-serif">Contact</span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-stone-900 leading-tight">
            Start a <br/> Conversation
          </h2>
        </div>
        <p className="text-stone-600 font-light leading-relaxed max-w-sm">
          We are currently accepting new projects for 2027. Tell us about your vision, and our team will get back to you within 48 hours.
        </p>
        <div className="space-y-2 pt-8">
          <p className="text-xs uppercase tracking-widest text-stone-400">Office</p>
          <p className="text-stone-900 font-light">128 Tribeca St. New York, NY 10013</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-stone-400">Name</label>
            <input name="name" required className="w-full bg-transparent border-b border-stone-300 py-2 outline-none focus:border-stone-900 transition font-light" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-stone-400">Email</label>
            <input name="email" type="email" required className="w-full bg-transparent border-b border-stone-300 py-2 outline-none focus:border-stone-900 transition font-light" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-stone-400">Project Type</label>
            <select name="project_type" className="w-full bg-transparent border-b border-stone-300 py-2 outline-none focus:border-stone-900 transition font-light appearance-none rounded-none">
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="hospitality">Hospitality</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-stone-400">Estimated Budget</label>
            <select name="budget" className="w-full bg-transparent border-b border-stone-300 py-2 outline-none focus:border-stone-900 transition font-light appearance-none rounded-none">
              <option value="50k-100k">$50k — $100k</option>
              <option value="100k-500k">$100k — $500k</option>
              <option value="500k-1m">$500k — $1M</option>
              <option value="1m+">$1M+</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-stone-400">Message</label>
          <textarea name="message" required className="w-full bg-transparent border-b border-stone-300 py-2 outline-none h-32 focus:border-stone-900 transition font-light resize-none" />
        </div>

        <button type="submit" disabled={status === "loading"} className="group flex items-center gap-4 text-xs uppercase tracking-[0.2em] font-medium pt-4 transition-opacity hover:opacity-70 disabled:opacity-50">
          {status === "loading" ? "Sending..." : "Submit Inquiry"}
          <svg width="20" height="10" viewBox="0 0 20 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform group-hover:translate-x-2">
            <path d="M15 1L19 5M19 5L15 9M19 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {status === "success" && <p className="text-stone-900 text-xs uppercase tracking-widest font-medium">Thank you. We will be in touch shortly.</p>}
        {status === "error" && <p className="text-rose-500 text-xs uppercase tracking-widest font-medium">An error occurred. Please try again.</p>}
      </form>
    </div>
  );
}
