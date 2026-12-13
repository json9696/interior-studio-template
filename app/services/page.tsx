import Navbar from "@/components/Navbar";

export default function ServicesPage() {
  const services = [
    {
      id: "01",
      title: "Interior Architecture",
      desc: "We approach space from a fundamental structural perspective. Our interior architecture services redefine interior volumes, enhance natural lighting, and optimize traffic flow.",
      features: [
        "Spatial planning & layout reconfiguration",
        "Custom millwork, cabinetry, and joinery design",
        "Material selection (natural stone, hardwood, plaster)",
        "Lighting design & architectural fixtures"
      ]
    },
    {
      id: "02",
      title: "FF&E & Curation",
      desc: "Furniture, Fixtures, and Equipment curation is where a space takes on distinct character. We source rare antiques, commission bespoke pieces, and curate gallery-grade artworks.",
      features: [
        "Bespoke furniture design & upholstery",
        "Vintage & antique procurement across Europe & Asia",
        "Textile, drape, and rug specification",
        "Fine art advisory & object staging"
      ]
    },
    {
      id: "03",
      title: "Full Project Management",
      desc: "Seamless execution from groundbreaking to the final placement of decor. We act as your single point of contact, ensuring every detail meets our uncompromising standards.",
      features: [
        "Contractor & artisan coordination",
        "Budget management & procurement tracking",
        "On-site quality control & supervision",
        "White-glove delivery & installation"
      ]
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen text-stone-900 selection:bg-stone-900 selection:text-stone-50">
      <Navbar />
      <main className="pt-40 pb-32 px-8 max-w-7xl mx-auto space-y-32">
        <div className="max-w-2xl space-y-6">
          <span className="text-xs uppercase tracking-[0.4em] text-stone-400 font-serif font-medium">Services</span>
          <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight leading-[1.1]">Capabilities & Expertise</h1>
          <p className="text-stone-600 font-light leading-relaxed text-xl max-w-xl pt-4">
            From initial spatial concept to white-glove styling, we provide comprehensive design solutions for private homes and refined commercial spaces.
          </p>
        </div>

        <div className="space-y-0 divide-y divide-stone-200 border-t border-stone-200">
          {services.map((s) => (
            <div key={s.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 py-20 group">
              <div className="md:col-span-1">
                <span className="text-xs font-mono text-stone-300 group-hover:text-stone-900 transition-colors duration-500 italic">{s.id}</span>
              </div>
              <div className="md:col-span-4">
                <h2 className="text-3xl md:text-4xl font-serif font-light">{s.title}</h2>
              </div>
              <div className="md:col-span-7 space-y-12">
                <p className="text-stone-600 font-light leading-relaxed text-lg">{s.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                  {s.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs uppercase tracking-widest text-stone-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-stone-300 group-hover:bg-stone-900 transition-colors duration-500" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-stone-900 text-stone-100 p-16 md:p-24 space-y-12 text-center overflow-hidden relative group">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=40')] opacity-10 grayscale scale-110 group-hover:scale-100 transition-transform duration-[3s]" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif font-light">Have a project in mind?</h2>
            <p className="text-stone-400 font-light leading-relaxed">
              We are now accepting inquiries for 2027 residential and commercial projects. Let's create something timeless together.
            </p>
            <div className="pt-4">
              <a href="/contact" className="inline-block bg-stone-100 text-stone-900 px-12 py-5 text-xs uppercase tracking-[0.3em] font-medium hover:bg-white transition-colors duration-300 shadow-xl shadow-black/10">
                Begin Inquiring
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
