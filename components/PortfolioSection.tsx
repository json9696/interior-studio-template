export default function PortfolioSection() {
  const projects = [
    { title: "The Obsidian House", location: "Kyoto, Japan", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80" },
    { title: "Tribeca Loft", location: "New York, NY", image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80" },
    { title: "Casa Silente", location: "Ibiza, Spain", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80" },
  ];

  return (
    <section className="py-24 px-8 bg-stone-900 text-stone-100">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-stone-800 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-serif">Selected Works</span>
            <h2 className="text-4xl font-serif font-light mt-2">Editorial Projects</h2>
          </div>
          <span className="text-sm text-stone-400 mt-4 md:mt-0 font-light">2023 — 2026</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group relative overflow-hidden bg-stone-950 aspect-[4/5] cursor-pointer">
              <img
                src={p.image}
                alt={p.title}
                className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs uppercase tracking-widest text-stone-400">{p.location}</span>
                <h3 className="text-2xl font-serif font-light mt-1">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
