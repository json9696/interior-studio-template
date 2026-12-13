import Navbar from "@/components/Navbar";

export default function PortfolioPage() {
  const projects = [
    {
      title: "The Obsidian House",
      location: "Kyoto, Japan",
      year: "2025",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      desc: "A minimalist sanctuary celebrating wabi-sabi aesthetics, charred cedar, and serene courtyard light."
    },
    {
      title: "Tribeca Loft",
      location: "New York, NY",
      year: "2025",
      image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      desc: "Industrial bones softened by warm Venetian plaster, brushed brass, and custom bleached oak millwork."
    },
    {
      title: "Casa Silente",
      location: "Ibiza, Spain",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      desc: "A sun-drenched coastal retreat featuring continuous microcement finishes and tactile organic linens."
    },
    {
      title: "Mayfair Townhouse",
      location: "London, UK",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      desc: "A moody, sophisticated Georgian restoration blending heritage moldings with contemporary Italian furniture."
    },
  ];

  return (
    <div className="bg-stone-950 min-h-screen text-stone-100 selection:bg-stone-100 selection:text-stone-950">
      <Navbar />
      <main className="pt-40 pb-32 px-8 max-w-7xl mx-auto space-y-24">
        <div className="max-w-xl space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-serif italic">Portfolio</span>
          <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight">Selected Works</h1>
          <p className="text-stone-400 font-light leading-relaxed text-lg border-l border-stone-800 pl-6 py-2">
            An archive of completed residential and commercial spaces defined by uncompromising attention to detail and enduring elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {projects.map((p, i) => (
            <div key={i} className={`group space-y-8 ${i % 2 === 1 ? "md:mt-32" : ""}`}>
              <div className="relative overflow-hidden bg-stone-900 aspect-[4/5]">
                <div className="absolute inset-0 bg-stone-950/20 z-10 group-hover:bg-transparent transition-colors duration-700" />
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                />
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-baseline border-b border-stone-800 pb-4">
                  <h3 className="text-3xl font-serif font-light tracking-wide">{p.title}</h3>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-sans">{p.year}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between gap-6">
                  <p className="text-stone-400 font-light text-sm leading-relaxed max-w-xs">{p.desc}</p>
                  <span className="text-xs uppercase tracking-widest text-stone-500 italic shrink-0">{p.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
