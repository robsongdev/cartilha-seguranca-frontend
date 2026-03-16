import { Layout } from "../components/Layout";

export default function Home() {
  return (
    <Layout>
      <section aria-labelledby="home-titulo">
        <h1
          id="home-titulo"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Cartilha Digital de Segurança Frontend
        </h1>

        <p className="mt-4 text-zinc-700 dark:text-zinc-200">
          Esta cartilha foi criada para apoiar pessoas desenvolvedoras,
          estudantes e equipes técnicas a entender os riscos mais comuns em
          aplicações web e como evitá-los desde as primeiras linhas de código.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          O que você vai encontrar aqui
        </h2>
        <p className="mt-3">
          Organizamos o conteúdo em capítulos curtos, com foco em exemplos
          práticos, linguagem simples e sugestões de boas práticas que podem ser
          aplicadas em projetos reais, independentemente do nível de
          conhecimento técnico.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Como navegar pela cartilha
        </h2>
        <p className="mt-3">
          Use a navegação lateral para avançar pelos capítulos. Você pode ler na
          ordem sugerida ou ir diretamente para o tema que for mais relevante no
          momento, como vulnerabilidades comuns ou conceitos básicos de
          segurança web.
        </p>
      </section>
    </Layout>
  );
}

