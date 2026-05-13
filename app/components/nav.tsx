'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HiOutlineHome,
  HiOutlineClipboardDocumentList,
  HiPlus,
} from 'react-icons/hi2';
import { cn } from '@/lib/utils';

const items = [
  { href: '/', label: 'Home', icon: HiOutlineHome },
  {
    href: '/sistema/paginas/curriculos',
    label: 'Currículos',
    icon: HiOutlineClipboardDocumentList,
  },
  {
    href: '/sistema/paginas/curriculos/novo',
    label: 'Cadastrar',
    icon: HiPlus,
  },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap items-center gap-3">
      {items.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
              active
                ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white shadow-lg shadow-violet-300/40'
                : 'border border-transparent text-violet-700 hover:border-violet-200 hover:bg-violet-100 hover:text-violet-950'
            )}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}