const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

const LOREM_2 =
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.";

export default function AboutPage() {
  return (
    <main className="pt-40 pb-32 px-8 max-w-7xl mx-auto space-y-32">
      <div className="max-w-2xl space-y-6">
        <span className="text-xs uppercase tracking-[0.4em] text-stone-400 font-serif">About Us</span>
        <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight">About Us</h1>
        <p className="text-stone-600 font-light leading-relaxed text-xl max-w-xl pt-4">
          {LOREM}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <img
          src="/placeholder.svg"
          alt="Your picture here"
          className="aspect-[4/5] w-full object-cover bg-stone-200"
        />

        <div className="space-y-8">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-serif">Lorem Ipsum</span>
          <h2 className="text-4xl font-serif font-light">Lorem Ipsum Dolor Sit Amet</h2>
          <div className="space-y-6 text-stone-600 font-light leading-relaxed text-base">
            <p>{LOREM}</p>
            <p>{LOREM_2}</p>
            <p>{LOREM}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-stone-200 pt-16">
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-light">Lorem Ipsum</h3>
          <p className="text-stone-600 font-light leading-relaxed text-sm">{LOREM_2}</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-light">Dolor Sit Amet</h3>
          <p className="text-stone-600 font-light leading-relaxed text-sm">{LOREM}</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-light">Consectetur Adipiscing</h3>
          <p className="text-stone-600 font-light leading-relaxed text-sm">{LOREM_2}</p>
        </div>
      </div>
    </main>
  );
}
