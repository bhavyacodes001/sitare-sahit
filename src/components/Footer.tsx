import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/10 dark:border-white/10 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-600 dark:text-gray-300">
        <p>
          © {new Date().getFullYear()} Spectrum Skills. Built for accessible learning.
        </p>
        <nav aria-label="Footer" className="flex items-center gap-4">
          <Link className="hover:underline underline-offset-4" href="/games">Games</Link>
          <a className="hover:underline underline-offset-4" href="#about">About</a>
          <a className="hover:underline underline-offset-4" href="/api/games">API</a>
        </nav>
      </div>
    </footer>
  );
}


