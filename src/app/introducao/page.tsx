import { Layout } from "../../components/Layout";

export default function IntroducaoPage() {
  return (
    <Layout>
      <section
        aria-labelledby="introducao-titulo"
        className="space-y-6 text-zinc-800 dark:text-zinc-200"
      >
        <h1
          id="introducao-titulo"
          className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          Introdução à Segurança
        </h1>

        <p className="leading-7">
          Segurança em aplicações web é o conjunto de cuidados que protege
          dados, funcionalidades e pessoas usuárias contra usos indevidos. Em
          vez de pensar apenas em ataques complexos, é importante entender que
          segurança começa em decisões simples de implementação.
        </p>

        <h2 className="mt-8 mb-4 text-2xl font-semibold">
          Por que falhas surgem em projetos reais?
        </h2>
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <p className="leading-7">
            Vulnerabilidades aparecem quando há combinação de prazos curtos,
            validação insuficiente de dados e pouca revisão de riscos. Pequenos
            detalhes como mensagens de erro excessivamente abertas ou tratamento
            incompleto de entradas já podem abrir brechas.
          </p>
        </div>

        <h2 className="mt-8 mb-4 text-2xl font-semibold">
          Primeiro passo para começar bem
        </h2>
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <p className="leading-7">
            Trate toda entrada externa como potencialmente não confiável, evite
            expor informações sensíveis no frontend e revise fluxos de
            autenticação desde o início do projeto. Esses três cuidados já
            reduzem bastante os riscos mais comuns.
          </p>
        </div>
      </section>
    </Layout>
  );
}

