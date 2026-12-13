import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="bg-stone-50 min-h-screen text-stone-900 selection:bg-stone-900 selection:text-stone-50">
      <Navbar />
      <main className="pt-40 pb-32 px-8 max-w-5xl mx-auto space-y-16">
        <ContactForm />
      </main>
    </div>
  );
}
