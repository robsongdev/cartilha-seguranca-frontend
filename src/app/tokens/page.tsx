import { Layout } from "../../components/Layout";

export default function TokensPage() {
  return (
    <Layout>
      <section aria-labelledby="tokens-titulo">
        <h1 id="tokens-titulo" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Armazenamento de Tokens
        </h1>

        <p className="mt-4">
          Tokens de autenticação representam a sessão da pessoa usuária e, por isso, exigem cuidado
          no armazenamento. Quando ficam expostos em lugares inseguros, o impacto de outras falhas,
          como XSS, aumenta significativamente.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">Onde não armazenar e por quê</h2>
        <p className="mt-3">
          Guardar tokens em <code>localStorage</code> ou <code>sessionStorage</code> pode facilitar
          acesso indevido por scripts injetados. Em muitos cenários, a alternativa mais segura é
          usar cookies com atributos como <code>HttpOnly</code>, <code>Secure</code> e{" "}
          <code>SameSite</code>, definidos no backend.
        </p>
      </section>
    </Layout>
  );
}

