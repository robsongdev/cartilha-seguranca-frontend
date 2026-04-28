import { Layout } from "../../components/Layout";

export default function XssPage() {
  return (
    <Layout>
      <section
        aria-labelledby="xss-titulo"
        className="space-y-6 text-zinc-800 dark:text-zinc-200"
      >
        <h1
          id="xss-titulo"
          className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          Prevenção de XSS (Cross-Site Scripting)
        </h1>

        <p className="leading-7">
          O <strong>Cross-Site Scripting (XSS)</strong> ocorre quando um invasor
          consegue injetar scripts maliciosos (geralmente JavaScript) em páginas
          web visualizadas por outros usuários.
        </p>

        <h2 className="mt-8 mb-4 text-2xl font-semibold">
          O React/Next.js me protege de tudo?
        </h2>
        <p className="leading-7">
          Uma dúvida muito comum (e que apareceu no nosso diagnóstico) é se o
          uso do JSX nos protege 100% contra XSS. A resposta curta é:{" "}
          <strong>quase tudo, mas não 100%.</strong>
        </p>

        <p className="leading-7">
          Por padrão, o React Data Binding (JSX) faz o <em>escape</em>{" "}
          (sanitização) de todos os valores antes de renderizá-los. Isso
          significa que se um usuário digitar{" "}
          <code>&lt;script&gt;alert('XSS')&lt;/script&gt;</code> em um input, o
          React renderizará isso como texto puro, neutralizando o ataque.
        </p>

        <h3 className="mt-6 text-xl font-medium">Os perigos ocultos:</h3>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>dangerouslySetInnerHTML:</strong> como o próprio nome diz, é
            perigoso. Se você precisar renderizar HTML que vem de um banco de
            dados (como um editor de rich text), você <strong>deve</strong> usar
            uma biblioteca de sanitização como o <code>DOMPurify</code> antes de
            injetar o conteúdo.
          </li>
          <li>
            <strong>Atributos href maliciosos:</strong> se você passar uma URL
            controlada pelo usuário para a tag{" "}
            <code>&lt;a href=&#123;url&#125;&gt;</code> e a URL for{" "}
            <code>javascript:alert(1)</code>, o ataque de XSS vai acontecer
            quando o usuário clicar no link. Valide sempre se a URL começa com{" "}
            <code>http</code> ou <code>https</code>.
          </li>
        </ul>
      </section>
    </Layout>
  );
}

