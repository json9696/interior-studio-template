import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 py-6 font-serif text-sm tracking-widest text-white bg-stone-950">
      <Link href="/" className="text-xl font-medium">STUDIO MARNI</Link>
      <div className="flex gap-4 sm:gap-8">
        <Link href="/portfolio" className="uppercase hover:opacity-60 transition">Portfolio</Link>
        <Link href="/services" className="uppercase hover:opacity-60 transition">Services</Link>
        <Link href="/about" className="uppercase hover:opacity-60 transition">About Us</Link>
        <Link href="/contact" className="uppercase hover:opacity-60 transition">Contact</Link>
      </div>
    </nav>
  );
}
