import Link from 'next/link';
import {
  HiArrowRight,
  HiOutlineBriefcase,
  HiShieldCheck,
  HiSparkles,
} from 'react-icons/hi2';
import { Card } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100 px-4 py-2 text-sm text-violet-700 shadow-sm">
            <HiShieldCheck className="h-4 w-4" />
            Experiência profissional e cadastro moderno
          </div>

          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-violet-950 sm:text-5xl">
              Transforme a gestão de currículos com um sistema simples e
              responsivo.
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-violet-700">
              Sistema construído em Next.js App Router, validado por Yup e
              projetado para ser acessível, responsivo e fácil de usar.
              Cadastre, visualize e filtre perfis com feedback instantâneo.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/sistema/paginas/curriculos"
              className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:scale-[1.02] hover:bg-fuchsia-600"
            >
              Ver currículos
            </Link>

            <Link
              href="/sistema/paginas/curriculos/novo"
              className="inline-flex items-center justify-center rounded-xl border border-purple-200 bg-purple-100 px-5 py-3 text-sm font-semibold text-purple-800 transition-all duration-300 hover:bg-purple-200"
            >
              Cadastrar novo
            </Link>
          </div>
        </div>

        <div className="space-y-4 rounded-[2rem] border border-violet-200 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 p-8 shadow-2xl shadow-violet-200/40">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-500">
            Benefícios
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: HiSparkles,
                title: 'Formulário dinâmico',
                description:
                  'Adicione experiências e formações com campos ajustáveis.',
              },
              {
                icon: HiOutlineBriefcase,
                title: 'Filtragem em tempo real',
                description:
                  'Busque currículos por nome ou cargo com atualização instantânea.',
              },
            ].map((item) => (
              <Card
                key={item.title}
                className="space-y-3 rounded-2xl border border-violet-200 bg-white/80 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-200/50"
              >
                <item.icon className="h-5 w-5 text-fuchsia-600" />

                <h2 className="text-base font-semibold text-violet-950">
                  {item.title}
                </h2>

                <p className="text-sm text-violet-700">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-6 rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 p-6 text-white shadow-xl">
            <p className="font-semibold">Comece agora</p>

            <p className="mt-2 text-sm text-violet-100">
              A interface oferece feedback em toast, validação rigorosa e
              design moderno.
            </p>

            <Link
              href="/sistema/paginas/curriculos/novo"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-violet-100"
            >
              Cadastrar currículo
              <HiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}