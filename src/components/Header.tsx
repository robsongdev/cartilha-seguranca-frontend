// Header simples da cartilha digital
// Exibe o título principal no topo da página
export function Header() {
  return (
    <header className="border-b bg-background/80 px-6 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
            Projeto Extensionista
          </p>
          <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            Cartilha Digital de Segurança Frontend
          </h1>
        </div>
      </div>
    </header>
  );
}

