import { Layout } from "../../components/Layout";

export default function XssPage() {
  return (
    <Layout>
      <section aria-labelledby="xss-titulo">
        <h1 id="xss-titulo" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Prevenção de XSS
        </h1>

        <p className="mt-4">
          XSS (Cross-Site Scripting) ocorre quando conteúdo malicioso é executado no navegador da
          vítima dentro da sua aplicação. No frontend, isso geralmente acontece ao renderizar
          entrada de usuário sem sanitização ou ao inserir HTML bruto sem controle.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">Boas práticas de prevenção</h2>
        <p className="mt-3">
          Prefira renderização declarativa com componentes React, evite uso de{" "}
          <code>dangerouslySetInnerHTML</code> e nunca confie em conteúdo vindo de formulários,
          parâmetros de URL ou APIs sem validação. Sempre trate dados externos como potencialmente
          não confiáveis.
        </p>
      </section>
    </Layout>
  );
}

