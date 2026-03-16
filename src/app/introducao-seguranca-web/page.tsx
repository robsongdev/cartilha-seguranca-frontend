import { Layout } from "../../components/Layout";

export default function IntroducaoSegurancaWebPage() {
  return (
    <Layout>
      <section aria-labelledby="introducao-seguranca-web-titulo">
        <h1
          id="introducao-seguranca-web-titulo"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Introdução à Segurança Web
        </h1>

        <p className="mt-4">
          Segurança web é o conjunto de práticas, ferramentas e decisões de
          arquitetura que ajudam a proteger aplicações, dados e pessoas
          usuárias. Mesmo projetos pequenos podem expor informações sensíveis se
          não forem planejados com esse cuidado desde o início.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Por que se preocupar com segurança desde o frontend?
        </h2>
        <p className="mt-3">
          O frontend é a parte da aplicação que está mais exposta. Qualquer
          pessoa com um navegador consegue inspecionar o código, testar
          comportamentos inesperados e tentar explorar falhas. Pensar em
          segurança no frontend significa validar entradas, tratar erros com
          responsabilidade e evitar expor segredos no código.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Conceitos que você vai encontrar nos próximos capítulos
        </h2>
        <p className="mt-3">
          Nos próximos módulos, vamos falar sobre vulnerabilidades comuns como
          XSS, CSRF e problemas de autenticação, sempre com o foco em como
          pessoas desenvolvedoras frontend podem identificá-las e reduzi-las no
          dia a dia do projeto.
        </p>
      </section>
    </Layout>
  );
}

