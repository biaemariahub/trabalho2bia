import Link from 'next/link';
import {
  HiOutlineCodeBracket,
  HiOutlineHeart,
  HiOutlineShieldCheck,
} from 'react-icons/hi2';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-violet-200 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 text-violet-700">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2">
              <div className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 p-2 text-white shadow-lg shadow-violet-300/40">
                <HiOutlineShieldCheck className="h-5 w-5" />
              </div>

              <h2 className="text-xl font-semibold text-violet-950">
                Gestão de Currículos
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-violet-700">
              Plataforma moderna para gerenciamento de currículos com foco em
              experiência do usuário, validação inteligente e design responsivo.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full border border-violet-200 bg-white/70 px-4 py-2 text-sm font-medium text-violet-700 transition hover:bg-violet-100 hover:text-violet-950"
            >
              Home
            </Link>

            <Link
              href="/sistema/paginas/curriculos"
              className="rounded-full border border-violet-200 bg-white/70 px-4 py-2 text-sm font-medium text-violet-700 transition hover:bg-violet-100 hover:text-violet-950"
            >
              Currículos
            </Link>

            <Link
              href="/sistema/paginas/curriculos/novo"
              className="rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-300/40 transition hover:scale-[1.03]"
            >
              Novo cadastro
            </Link>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-300 to-transparent" />

        <div className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-violet-700">
            © 2026 Gestão de Currículos. Todos os direitos reservados.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-violet-600">
            <span className="inline-flex items-center gap-2">
              <HiOutlineCodeBracket className="h-4 w-4" />
              Next.js + Tailwind CSS
            </span>

            <span className="inline-flex items-center gap-2">
              <HiOutlineHeart className="h-4 w-4 text-fuchsia-500" />
              React Hook Form + Yup
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}