import Link from 'next/link';
import { HiShieldCheck } from 'react-icons/hi';
import { Nav } from './nav';

export function Header() {
  return (
    <header className="border-b border-violet-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-semibold text-violet-950 transition hover:text-fuchsia-600"
          >
            <HiShieldCheck className="h-6 w-6 text-violet-600" />
            Gestão de Currículos
          </Link>

          <span className="rounded-full border border-purple-200 bg-gradient-to-r from-violet-100 to-fuchsia-100 px-3 py-1 text-xs font-medium text-violet-700 shadow-sm">
            App Router
          </span>
        </div>

        <Nav />
      </div>
    </header>
  );
}