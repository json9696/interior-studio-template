import Navbar from "@/components/Navbar";

export default function StudioPage() {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-900 selection:bg-stone-900 selection:text-stone-50">
      <Navbar />
      <main className="pt-40 pb-32 px-8 max-w-7xl mx-auto space-y-32">
        <div className="max-w-2xl space-y-6">
          <span className="text-xs uppercase tracking-[0.4em] text-stone-400 font-serif font-medium">Studio</span>
          <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight leading-[1.1]">Quiet Luxury & Architectural Purity</h1>
          <p className="text-stone-600 font-light leading-relaxed text-xl max-w-xl pt-4">
            Founded in New York with an international outlook, Studio Marni approaches interior architecture as an exercise in atmosphere, emotion, and restraint.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/5] bg-stone-200 overflow-hidden relative">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80" alt="Marni Vance - Principal" className="w-full h-full object-cover grayscale contrast-125" />
          </div>
          <div className="space-y-8">
            <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-serif">Principal & Founder</span>
            <h2 className="text-4xl font-serif font-light">Marni Vance</h2>
            <div className="space-y-6 text-stone-600 font-light leading-relaxed text-base">
              <p>
                Marni's aesthetic was shaped by years living and working across Kyoto and Paris. Her spaces champion authenticity over trend, balancing monumental architectural volumes with delicate tactile finishes.
              </p>
              <p>
                Every project is approached as a bespoke collaboration with the client, ensuring the resulting environment serves as an authentic reflection of their lifestyle and collection.
              </p>
            </div>
            <div className="pt-4 grid grid-cols-2 gap-8 border-t border-stone-200">
              <div>
                <p className="text-3xl font-serif font-light">15+</p>
                <p className="text-xs uppercase tracking-widest text-stone-400 mt-1">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-light">40+</p>
                <p className="text-xs uppercase tracking-widest text-stone-400 mt-1">Global Projects</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
