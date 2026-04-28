import { Layout } from "../../components/Layout";

export default function IntroducaoPage() {
  return (
    <Layout>
      <section aria-labelledby="introducao-titulo">
        <h1 id="introducao-titulo" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Introdução à Segurança
        </h1>

        <p className="mt-4">
          Segurança em aplicações web é o conjunto de cuidados que protege dados, funcionalidades
          e pessoas usuárias contra usos indevidos. Em vez de pensar apenas em ataques complexos,
          é importante entender que segurança começa em decisões simples de implementação.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">Por que falhas surgem em projetos reais?</h2>
        <p className="mt-3">
          Vulnerabilidades aparecem quando há combinação de prazos curtos, validação insuficiente
          de dados e pouca revisão de riscos. Pequenos detalhes como mensagens de erro
          excessivamente abertas ou tratamento incompleto de entradas já podem abrir brechas.
        </p>
      </section>
    </Layout>
  );
}

