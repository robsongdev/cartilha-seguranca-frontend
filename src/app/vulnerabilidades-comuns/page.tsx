import { Layout } from "../../components/Layout";

export default function VulnerabilidadesComunsPage() {
  return (
    <Layout>
      <section aria-labelledby="vulnerabilidades-comuns-titulo">
        <h1
          id="vulnerabilidades-comuns-titulo"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Vulnerabilidades Comuns
        </h1>

        <p className="mt-4">
          Conhecer os tipos de falhas mais frequentes ajuda a reconhecê-las
          antes que se tornem um problema real. Aqui apresentamos algumas
          vulnerabilidades frequentemente associadas a aplicações web modernas.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Cross-Site Scripting (XSS)
        </h2>
        <p className="mt-3">
          XSS acontece quando uma aplicação permite que scripts maliciosos
          sejam injetados e executados no navegador de outras pessoas usuárias.
          No frontend, isso normalmente está relacionado a renderizar conteúdo
          não confiável como HTML, usar APIs perigosas como{" "}
          <code>dangerouslySetInnerHTML</code> sem necessidade ou não escapar
          corretamente dados vindos do servidor.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Cross-Site Request Forgery (CSRF)
        </h2>
        <p className="mt-3">
          CSRF é um tipo de ataque em que uma pessoa mal-intencionada faz com
          que o navegador da vítima envie uma requisição para outro site em que
          ela já está autenticada. Do ponto de vista do frontend, é importante
          entender o uso de tokens anti-CSRF e padrões de navegação que evitam
          disparar ações sensíveis em simples cliques ou carregamentos de
          página.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Exposição de dados sensíveis
        </h2>
        <p className="mt-3">
          Exposição de dados acontece quando informações que deveriam ser
          privadas aparecem em respostas de API, logs, mensagens de erro ou até
          mesmo no código JavaScript enviado ao navegador. É importante revisar
          o que realmente precisa chegar ao frontend e evitar retornar campos
          desnecessários em estruturas de dados.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Armazenamento incorreto de tokens
        </h2>
        <p className="mt-3">
          Tokens de autenticação e outros segredos não devem ser guardados em
          qualquer lugar. Armazená-los em APIs acessíveis pelo JavaScript, como{" "}
          <code>localStorage</code>, aumenta o impacto de um XSS. Em muitos
          cenários, é mais seguro utilizar cookies com configurações adequadas,
          definidos pelo backend, reduzindo o risco de acesso indevido via
          scripts.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Problemas de autenticação e sessão
        </h2>
        <p className="mt-3">
          Manter tokens em locais inseguros, como <code>localStorage</code>, ou
          expor informações sensíveis em URLs pode facilitar sequestro de
          sessão. Sempre que possível, prefira cookies com atributos de
          segurança ativados e evite logar dados sensíveis no console ou em
          ferramentas de monitoramento.
        </p>
      </section>
    </Layout>
  );
}

