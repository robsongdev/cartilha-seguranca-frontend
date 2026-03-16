import { Layout } from "../../components/Layout";

export default function SegurancaParaIniciantesPage() {
  return (
    <Layout>
      <section aria-labelledby="seguranca-iniciantes-titulo">
        <h1
          id="seguranca-iniciantes-titulo"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Segurança para Iniciantes
        </h1>

        <p className="mt-4">
          Começar a aprender segurança pode ser intimidante, mas o objetivo
          desta seção é mostrar que pequenos hábitos no dia a dia já fazem muita
          diferença. Você não precisa ser especialista: com alguns conceitos
          básicos já é possível evitar erros comuns que aparecem em muitos
          projetos web.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          O que é segurança web em termos simples?
        </h2>
        <p className="mt-3">
          Segurança web é cuidar para que a sua aplicação não seja usada de um
          jeito que cause dano a alguém. Isso inclui proteger dados pessoais,
          impedir que pessoas não autorizadas acessem áreas restritas e evitar
          que o sistema execute códigos ou ações que não estavam previstos.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Por que falhas acontecem?
        </h2>
        <p className="mt-3">
          Falhas muitas vezes surgem quando uma funcionalidade é pensada apenas
          pelo “caminho feliz”, sem imaginar usos indevidos. Entradas sem
          validação, mensagens de erro muito detalhadas e falta de revisão de
          código são exemplos de situações que abrem espaço para vulnerabilidades.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Pequenas boas práticas iniciais
        </h2>
        <p className="mt-3">
          Valide dados sempre que possível, desconfie de qualquer informação que
          venha da pessoa usuária e evite montar trechos de HTML com strings
          concatenadas. Prefira APIs seguras do framework, como componentes
          React, em vez de manipular o DOM manualmente.
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Organização do projeto e exposição de informações
        </h2>
        <p className="mt-3">
          Evite deixar chaves de API, tokens e senhas expostas no código
          frontend ou versionadas no repositório. Use variáveis de ambiente
          próprias para o build e, sempre que possível, mantenha lógica
          sensível no backend, não no navegador.
        </p>
      </section>
    </Layout>
  );
}

