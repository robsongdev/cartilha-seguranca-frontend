import { Layout } from "../../components/Layout";

export default function TokensPage() {
  return (
    <Layout>
      <section
        aria-labelledby="tokens-titulo"
        className="space-y-6 text-zinc-800 dark:text-zinc-200"
      >
        <h1
          id="tokens-titulo"
          className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          Armazenamento Seguro de Tokens
        </h1>

        <p className="leading-7">
          O fluxo de autenticação via JWT (JSON Web Tokens) é padrão na maioria
          das aplicações modernas. No entanto, decidir onde guardar esse token
          no lado do cliente é um debate crítico de segurança.
        </p>

        <h2 className="mt-8 mb-4 text-2xl font-semibold">
          LocalStorage vs. Cookies
        </h2>

        <div className="my-6 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h3 className="mb-2 text-lg font-bold text-red-600 dark:text-red-400">
            ❌ Por que evitar o LocalStorage / SessionStorage?
          </h3>
          <p className="text-sm leading-7">
            Qualquer JavaScript em execução na sua página tem acesso ao{" "}
            <code>localStorage</code>. Se a sua aplicação sofrer um ataque de
            XSS, o script malicioso pode facilmente rodar um{" "}
            <code>localStorage.getItem(&quot;token&quot;)</code> e enviar o JWT
            do usuário para um servidor de terceiros.
          </p>
        </div>

        <div className="my-6 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h3 className="mb-2 text-lg font-bold text-emerald-600 dark:text-emerald-400">
            ✅ A solução recomendada: HttpOnly Cookies
          </h3>
          <p className="text-sm leading-7">
            A forma mais segura de armazenar tokens de sessão é utilizando
            cookies com a flag <code>HttpOnly</code> (e <code>Secure</code> em
            produção).
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm">
            <li>
              <strong>HttpOnly:</strong> impede que o JavaScript acesse o cookie
              (ex: <code>document.cookie</code> não retorna nada), mitigando
              totalmente o roubo do token via XSS.
            </li>
            <li>
              <strong>Secure:</strong> garante que o cookie só seja trafegado em
              conexões HTTPS.
            </li>
            <li>
              O próprio navegador se encarrega de enviar o cookie
              automaticamente em todas as requisições para a API.
            </li>
          </ul>
        </div>
      </section>
    </Layout>
  );
}

