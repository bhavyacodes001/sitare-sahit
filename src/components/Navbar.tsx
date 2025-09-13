import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/70 backdrop-blur border-b border-black/10 dark:border-white/10">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Primary">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          <span className="text-blue-600">Spectrum</span> Skills
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/games" className="text-base font-medium hover:underline underline-offset-4">
            Games
          </Link>
          <Link href="#about" className="text-base font-medium hover:underline underline-offset-4">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}


