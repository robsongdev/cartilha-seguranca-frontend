// Sidebar fixa para navegação entre capítulos da cartilha
// Recebe a lista de capítulos e o capítulo ativo
type SidebarProps = {
  sections?: { id: string; label: string }[];
  activeId?: string;
};

const defaultSections: SidebarProps["sections"] = [
  { id: "introducao", label: "Introdução" },
  { id: "conceitos-basicos", label: "Conceitos básicos" },
  { id: "boas-praticas", label: "Boas práticas de segurança" },
  { id: "casos-uso", label: "Casos de uso" },
];

export function Sidebar({ sections = defaultSections, activeId }: SidebarProps) {
  return (
    <aside className="sticky top-[4.5rem] h-[calc(100vh-4.5rem)] w-64 shrink-0 border-r bg-background/80 px-4 py-6">
      <nav className="space-y-3 text-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
          Capítulos
        </p>
        <ul className="space-y-1">
          {sections.map((section) => {
            const isActive = section.id === activeId;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={[
                    "block rounded-md px-2 py-1.5 transition-colors",
                    isActive
                      ? "bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
                  ].join(" ")}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

