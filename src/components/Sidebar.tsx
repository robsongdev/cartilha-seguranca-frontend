 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Sidebar fixa para navegação entre capítulos da cartilha
// Usa rotas do Next.js e destaca a página ativa
type NavItem = {
  label: string;
  href: string;
};

type SidebarProps = {
  items?: NavItem[];
};

const defaultItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Introdução à Segurança Web", href: "/introducao-seguranca-web" },
  { label: "Segurança para Iniciantes", href: "/seguranca-para-iniciantes" },
  { label: "Vulnerabilidades Comuns", href: "/vulnerabilidades-comuns" },
  { label: "Sobre o Projeto", href: "/sobre" },
];

export function Sidebar({ items = defaultItems }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-[4.5rem] h-[calc(100vh-4.5rem)] w-64 shrink-0 border-r bg-background/80 px-4 py-6">
      <nav className="space-y-3 text-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
          Capítulos
        </p>
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    "block rounded-md px-2 py-1.5 transition-colors",
                    isActive
                      ? "bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

