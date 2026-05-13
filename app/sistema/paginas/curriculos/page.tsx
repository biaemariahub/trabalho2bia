'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { HiOutlineMagnifyingGlass, HiUsers } from 'react-icons/hi2';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { getSavedCurriculos } from '@/lib/storage';
import type { Curriculo } from '@/types/curriculo';

export default function CurriculosPage() {
  const [curriculos, setCurriculos] = useState<Curriculo[]>(() => getSavedCurriculos());
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(
      () => setDebouncedQuery(query.trim().toLowerCase()),
      250
    );

    return () => window.clearTimeout(timer);
  }, [query]);

  const filtered = useMemo(() => {
    if (!debouncedQuery) return curriculos;

    return curriculos.filter((item) => {
      return [item.nome, item.cargo].some((text) =>
        text.toLowerCase().includes(debouncedQuery)
      );
    });
  }, [curriculos, debouncedQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 p-6 shadow-2xl shadow-violet-100 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-600">
            Currículos
          </p>

          <h1 className="mt-3 text-3xl font-semibold text-violet-950">
            Lista de candidatos
          </h1>

          <p className="mt-2 text-violet-700">
            Filtre por nome ou cargo e acesse o perfil completo de cada
            candidato.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-400" />

            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nome ou cargo"
              className="max-w-sm rounded-xl border-violet-200 bg-white pl-10 text-violet-900 placeholder:text-violet-400 focus-visible:ring-violet-500"
            />
          </div>

          <Link
            href="/sistema/paginas/curriculos/novo"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-400/30 transition-all duration-300 hover:scale-[1.02] hover:opacity-95"
          >
            Novo currículo
          </Link>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.length === 0 ? (
          <Card className="col-span-full rounded-3xl border border-violet-200 bg-white/90 p-10 text-center shadow-lg shadow-violet-100">
            <HiUsers className="mx-auto h-12 w-12 text-fuchsia-600" />

            <p className="mt-4 text-violet-700">
              Nenhum currículo encontrado. Ajuste sua busca ou cadastre um
              novo perfil.
            </p>
          </Card>
        ) : (
          filtered.map((curriculo) => (
            <Card
              key={curriculo.id}
              className="space-y-4 rounded-3xl border border-violet-200 bg-white/90 p-6 shadow-lg shadow-violet-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-200"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-violet-950">
                    {curriculo.nome}
                  </h2>

                  <p className="text-sm text-violet-500">
                    {curriculo.cargo}
                  </p>
                </div>

                <div className="rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-700">
                  {curriculo.competencias.slice(0, 2).join(' • ')}
                </div>
              </div>

              <p className="text-sm leading-6 text-violet-700">
                {curriculo.resumo}
              </p>

              <div className="flex flex-wrap gap-2">
                {curriculo.competencias.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-purple-200 bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex justify-end">
                <Link
                  href={`/sistema/paginas/curriculos/${curriculo.id}`}
                  className="text-sm font-semibold text-fuchsia-600 transition hover:text-violet-700"
                >
                  Ver detalhes →
                </Link>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}