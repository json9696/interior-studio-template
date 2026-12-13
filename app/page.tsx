import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PortfolioSection from "@/components/PortfolioSection";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-stone-950 min-h-screen selection:bg-stone-100 selection:text-stone-950">
      <Navbar />
      <main>
        <Hero />
        <PortfolioSection />

        {/* Philosophy Section */}
        <section className="py-32 px-8 bg-stone-50 text-stone-900">
          <div className="max-w-4xl mx-auto space-y-8 text-center">
             <span className="text-xs uppercase tracking-[0.3em] text-stone-500 font-serif">Philosophy</span>
             <h2 className="text-3xl md:text-5xl font-serif font-light leading-snug">
               Design is the quiet language of space. It speaks of the people who inhabit it, the light that touches it, and the history it holds.
             </h2>
             <div className="w-12 h-px bg-stone-900 mx-auto my-12" />
             <p className="max-w-2xl mx-auto font-sans font-light text-lg leading-relaxed text-stone-600">
               At Studio Marni, we believe in the power of restraint. Our approach is defined by an unwavering commitment to authenticity, a reverence for natural materials, and a pursuit of timeless harmony.
             </p>
          </div>
        </section>

        {/* Services Showcase */}
        <section className="py-32 px-8 bg-stone-900 text-stone-100">
          <div className="max-w-7xl mx-auto space-y-20">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-serif">Capabilities</span>
              <h2 className="text-4xl md:text-5xl font-serif font-light mt-4">Curated Services</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-stone-800 pt-16">
              <div className="space-y-4">
                <span className="text-xs font-mono text-stone-500">01</span>
                <h3 className="text-2xl font-serif font-light">Interior Architecture</h3>
                <p className="text-stone-400 font-light text-sm leading-relaxed">
                  Full-scale architectural design, spatial planning, material specification, and custom millwork detail tailored to your lifestyle.
                </p>
              </div>
              <div className="space-y-4">
                <span className="text-xs font-mono text-stone-500">02</span>
                <h3 className="text-2xl font-serif font-light">Turnkey Styling</h3>
                <p className="text-stone-400 font-light text-sm leading-relaxed">
                  Carefully sourced vintage and contemporary furniture, bespoke textiles, lighting curation, and art advisory services.
                </p>
              </div>
              <div className="space-y-4">
                <span className="text-xs font-mono text-stone-500">03</span>
                <h3 className="text-2xl font-serif font-light">Project Management</h3>
                <p className="text-stone-400 font-light text-sm leading-relaxed">
                  End-to-end contractor coordination, procurement, quality control, and white-glove installation management.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-32 px-8 bg-stone-50">
          <div className="max-w-5xl mx-auto">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="py-24 px-8 bg-stone-950 text-stone-400 border-t border-stone-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm font-light">
          <div className="space-y-4">
            <h3 className="text-stone-100 font-serif text-lg tracking-widest uppercase">Studio Marni</h3>
            <p className="leading-relaxed">Interior Architecture & Design</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-stone-200 uppercase tracking-widest text-xs">Inquiries</h4>
            <p>hello@studiomarni.com</p>
            <p>+1 (212) 555-0192</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-stone-200 uppercase tracking-widest text-xs">Studio</h4>
            <p>128 Tribeca St.</p>
            <p>New York, NY 10013</p>
          </div>
          <div className="space-y-4 text-xs uppercase tracking-widest">
            <p className="hover:text-stone-100 transition cursor-pointer">Instagram</p>
            <p className="hover:text-stone-100 transition cursor-pointer">Pinterest</p>
            <p className="hover:text-stone-100 transition cursor-pointer">LinkedIn</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 flex justify-between items-end text-[10px] uppercase tracking-[0.4em]">
          <span>© 2026 Studio Marni</span>
          <span>Built for Excellence</span>
        </div>
      </footer>
    </div>
  );
}
