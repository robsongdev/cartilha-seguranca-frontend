import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { ContentContainer } from "./ContentContainer";

// Layout base da cartilha digital
// Organiza Header, Sidebar fixa e área central de conteúdo
type LayoutProps = {
  children: React.ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <div className="mx-auto flex w-full max-w-5xl flex-1 gap-8 px-4 pb-10 pt-6">
        <Sidebar />
        <ContentContainer>{children}</ContentContainer>
      </div>
    </div>
  );
}

