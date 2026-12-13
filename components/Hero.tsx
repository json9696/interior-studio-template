"use client";

import { useState } from "react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-stone-950 text-stone-100">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

      <div className="relative z-10 max-w-4xl px-6 text-center space-y-6">
        <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-serif">Editorial Interior Architecture</span>
        <h1 className="text-5xl md:text-7xl font-serif font-light tracking-wide leading-tight">
          Spaces crafted for the soul.
        </h1>
        <p className="max-w-xl mx-auto text-stone-300 font-sans font-light tracking-wide text-sm md:text-base leading-relaxed">
          We design sanctuary-like residential and commercial environments rooted in tactile materiality, quiet luxury, and timeless form.
        </p>
        <div className="pt-4 flex justify-center gap-6">
          <Link href="/portfolio" className="border border-stone-300 px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-stone-100 hover:text-stone-950 transition duration-300">
            Explore Portfolio
          </Link>
          <Link href="/contact" className="bg-stone-100 text-stone-950 px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-stone-300 transition duration-300">
            Inquire Now
          </Link>
        </div>
      </div>
    </section>
  );
}
