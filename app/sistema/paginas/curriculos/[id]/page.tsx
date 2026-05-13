'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import {
  HiArrowLeft,
  HiOutlineBriefcase,
  HiAcademicCap,
  HiOutlineEnvelope,
  HiPhone,
  HiUser,
} from 'react-icons/hi2';

import { Card } from '@/components/ui/card';
import { getCurriculoById } from '@/lib/storage';

import type { Curriculo } from '@/types/curriculo';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function CurriculoDetalhePage({
  params,
}: PageProps) {
  const [curriculo, setCurriculo] =
    useState<Curriculo | null>(null);

  const [id, setId] = useState('');

  useEffect(() => {
    async function loadParams() {
      const resolvedParams = await params;

      setId(resolvedParams.id);

      const saved = getCurriculoById(
        resolvedParams.id
      );

      if (saved) {
        setCurriculo(saved);
      }
    }

    loadParams();
  }, [params]);

  if (!curriculo) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="rounded-3xl border border-violet-200 bg-white/90 p-10 text-center shadow-2xl shadow-violet-100">
          <p className="text-lg font-semibold text-violet-950">
            Currículo não encontrado
          </p>

          <p className="mt-2 text-violet-700">
            Verifique o ID ou retorne à lista de
            currículos.
          </p>

          <Link
            href="/sistema/paginas/curriculos"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
          >
            Voltar à lista
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/sistema/paginas/curriculos"
          className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 transition hover:text-fuchsia-600"
        >
          <HiArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
      </div>

      <Card className="overflow-hidden rounded-[2rem] border border-violet-200 bg-white/90 shadow-2xl shadow-violet-100">
        <div className="grid gap-0 lg:grid-cols-[320px_1fr]">
          <aside className="bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-8 text-white">
            <div className="flex flex-col items-center text-center">
              <div className="mb-5 h-36 w-36 overflow-hidden rounded-full border-4 border-white/30 shadow-2xl">
                <Image
                  src={curriculo.foto}
                  alt={curriculo.nome}
                  width={144}
                  height={144}
                  className="h-full w-full object-cover"
                />
              </div>

              <h1 className="text-2xl font-bold">
                {curriculo.nome}
              </h1>

              <p className="mt-2 text-violet-100">
                {curriculo.cargo}
              </p>
            </div>

            <div className="mt-10 space-y-4 rounded-3xl bg-white/10 p-5 backdrop-blur">
              <div className="flex items-center gap-3 text-sm">
                <HiOutlineEnvelope className="h-5 w-5 text-fuchsia-200" />
                <span>{curriculo.email}</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <HiPhone className="h-5 w-5 text-fuchsia-200" />
                <span>{curriculo.telefone}</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <HiUser className="h-5 w-5 text-fuchsia-200" />
                <span>CPF: {curriculo.cpf}</span>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-violet-100">
                Habilidades
              </h2>

              <div className="flex flex-wrap gap-2">
                {curriculo.competencias.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white backdrop-blur"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-8 p-8">
            <section>
              <h2 className="text-xl font-bold text-violet-950">
                Resumo profissional
              </h2>

              <p className="mt-4 leading-8 text-violet-700">
                {curriculo.resumo}
              </p>
            </section>

            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-violet-100 p-3">
                  <HiOutlineBriefcase className="h-5 w-5 text-violet-700" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-violet-950">
                    Experiências profissionais
                  </h2>

                  <p className="text-sm text-violet-600">
                    Histórico profissional do candidato
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {curriculo.experiencias.map(
                  (item, index) => (
                    <div
                      key={`${item.empresa}-${index}`}
                      className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-fuchsia-50 p-6 shadow-sm"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-violet-950">
                            {item.cargo}
                          </h3>

                          <p className="text-violet-700">
                            {item.empresa}
                          </p>
                        </div>

                        <span className="rounded-full bg-violet-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-800">
                          {item.periodo}
                        </span>
                      </div>

                      <p className="mt-4 leading-7 text-violet-700">
                        {item.atividades}
                      </p>
                    </div>
                  )
                )}
              </div>
            </section>

            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-fuchsia-100 p-3">
                  <HiAcademicCap className="h-5 w-5 text-fuchsia-700" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-violet-950">
                    Formação acadêmica
                  </h2>

                  <p className="text-sm text-violet-600">
                    Cursos e instituições
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {curriculo.formacoes.map(
                  (item, index) => (
                    <div
                      key={`${item.instituicao}-${index}`}
                      className="rounded-3xl border border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-purple-50 p-6 shadow-sm"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-violet-950">
                            {item.curso}
                          </h3>

                          <p className="text-violet-700">
                            {item.instituicao}
                          </p>
                        </div>

                        <span className="rounded-full bg-fuchsia-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-fuchsia-800">
                          {item.periodo}
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>
            </section>

            <div className="pt-4">
              <Link
                href="/sistema/paginas/curriculos"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-300/30 transition-all duration-300 hover:scale-[1.02]"
              >
                Voltar à lista
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}