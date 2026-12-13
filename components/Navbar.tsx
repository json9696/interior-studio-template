import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 py-6 font-serif text-sm tracking-widest text-zinc-900 dark:text-zinc-100 bg-stone-950/80 backdrop-blur-sm">
      <Link href="/" className="text-xl font-medium">STUDIO MARNI</Link>
      <div className="flex gap-4 sm:gap-8">
        {["Portfolio", "Services", "Studio", "Contact"].map((item) => (
          <Link key={item} href={`/${item.toLowerCase()}`} className="uppercase hover:opacity-60 transition">
            {item}
          </Link>
        ))}
      </div>
    </nav>
  );
}
