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
          Esta cartilha digital reúne conceitos básicos, exemplos e recomendações
          práticas sobre boas práticas de segurança no desenvolvimento web, com
          foco especial em aplicações frontend. A ideia é servir como um
          material de consulta rápida para quem está aprendendo ou ensinando.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          O que você vai encontrar aqui
        </h2>
        <p className="mt-3">
          Organizamos o conteúdo em capítulos curtos, com linguagem simples e
          exemplos próximos de situações reais de desenvolvimento. Ao longo dos
          textos, você encontrará explicações sobre por que falhas surgem e
          sugestões de como evitá-las no dia a dia do código.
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

