// Contêiner central para o conteúdo da página.
// Responsável por limitar a largura e aplicar estilos de leitura confortável.
type ContentContainerProps = {
  children: React.ReactNode;
};

export function ContentContainer({ children }: ContentContainerProps) {
  return (
    <main className="flex-1 px-6 py-8">
      <div className="mx-auto max-w-[780px] space-y-6 text-base leading-7 text-zinc-700 dark:text-zinc-200">
        {children}
      </div>
    </main>
  );
}

