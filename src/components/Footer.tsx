export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-zinc-800 text-zinc-400 py-12 px-4 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h4 className="font-serif text-2xl text-white mb-4">Rania Omari</h4>
        <p className="font-sans text-xs uppercase tracking-widest mb-8">
          Model &bull; Actress &bull; Creator
        </p>
        <p className="font-sans text-xs opacity-60">
          &copy; {new Date().getFullYear()} Rania Omari. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
