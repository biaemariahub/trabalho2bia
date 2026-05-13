import { initialCurriculos } from '@/lib/mockData';
import type { Curriculo } from '@/types/curriculo';

const STORAGE_KEY = 'curriculos-app';

export function getSavedCurriculos(): Curriculo[] {
  if (typeof window === 'undefined') {
    return initialCurriculos;
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return initialCurriculos;
  }

  try {
    return JSON.parse(stored) as Curriculo[];
  } catch {
    return initialCurriculos;
  }
}

export function saveCurriculos(curriculos: Curriculo[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculos));
}

export function getCurriculoById(id: string): Curriculo | undefined {
  return getSavedCurriculos().find((item) => item.id === id);
}
