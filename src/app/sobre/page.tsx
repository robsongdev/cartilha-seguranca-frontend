import { Layout } from "../../components/Layout";

export default function SobreProjetoPage() {
  return (
    <Layout>
      <section aria-labelledby="sobre-projeto-titulo">
        <h1
          id="sobre-projeto-titulo"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Sobre o Projeto
        </h1>

        <p className="mt-4">
          Esta cartilha digital faz parte de um projeto extensionista voltado a
          aproximar o tema de segurança frontend da prática cotidiana de
          desenvolvimento. A ideia é oferecer um material acessível, gratuito e
          fácil de consultar.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Público-alvo
        </h2>
        <p className="mt-3">
          O conteúdo foi pensado para pessoas que já possuem contato básico com
          desenvolvimento web, mas ainda não se sentem seguras ao falar sobre
          riscos, ataques e boas práticas de proteção. Também é útil para
          docentes, monitores e equipes técnicas que desejam materiais de apoio
          para atividades formativas.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Como este material pode ser usado
        </h2>
        <p className="mt-3">
          Você pode utilizar a cartilha como trilha de estudo individual,
          referência rápida durante o desenvolvimento de novos recursos ou base
          para oficinas e encontros sobre segurança web. À medida que o projeto
          evoluir, novos capítulos e exemplos práticos poderão ser adicionados.
        </p>
      </section>
    </Layout>
  );
}

