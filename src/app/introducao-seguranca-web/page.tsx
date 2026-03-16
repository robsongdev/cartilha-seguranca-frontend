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
          Segurança em aplicações web é o esforço para garantir que o sistema se
          comporte do jeito esperado, mesmo quando alguém tenta usá-lo de forma
          maliciosa. Isso envolve proteger dados, impedir acessos indevidos e
          reduzir ao máximo as chances de uma falha ser explorada.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Por que vulnerabilidades acontecem?
        </h2>
        <p className="mt-3">
          Vulnerabilidades costumam surgir de combinações de fatores: prazos
          apertados, falta de conhecimento em segurança, decisões de arquitetura
          apressadas e até detalhes pequenos, como validações ausentes ou
          tratamentos de erro incompletos. Muitas vezes não é “um grande erro”,
          mas vários pequenos descuidos somados.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Por que desenvolvedores frontend precisam entender segurança?
        </h2>
        <p className="mt-3">
          O frontend é a parte da aplicação que está mais exposta. Qualquer
          pessoa com um navegador consegue inspecionar o código, testar
          comportamentos inesperados e tentar explorar falhas. Quem desenvolve
          interfaces toma decisões importantes sobre como dados serão exibidos,
          validados e enviados ao servidor, e isso tem impacto direto na
          segurança da aplicação como um todo.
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

