import { useState } from "react";
import LegalPage from "./LegalPage";

const prompts = [
  {
    t: "1. Relatório semanal para o dono do negócio",
    p: `Você é meu analista de performance. Vou colar abaixo os números da semana do cliente [NOME DO CLIENTE], que anuncia no [Meta Ads / Google Ads] com o objetivo de [LEADS / VENDAS / WHATSAPP].

Monte um relatório para o dono do negócio, em linguagem simples, sem jargão, com:
1) Resumo em 3 linhas.
2) Números principais (investimento, resultados, custo por resultado), comparando com a semana anterior.
3) O que funcionou.
4) O que não funcionou.
5) O que vou fazer na próxima semana (3 ações, cada uma com o motivo).

Regras: use só os números que eu colei. Se faltar algum dado, diga o que falta em vez de estimar. Não invente causas: quando for hipótese, escreva "hipótese".

DADOS DA SEMANA:
[cole aqui o export ou a tabela]

DADOS DA SEMANA ANTERIOR:
[cole aqui]`,
  },
  {
    t: "2. Auditoria de conta em 10 minutos",
    p: `Você é um auditor de contas de anúncios. Vou colar o export de campanhas e conjuntos/grupos de [CLIENTE].

Faça uma auditoria e devolva uma tabela com: item verificado, situação (ok / atenção / problema), evidência (o número ou linha que prova) e ação sugerida.

Verifique: campanhas gastando sem resultado, orçamento concentrado em poucas campanhas, frequência alta, públicos ou palavras-chave que se sobrepõem, conversões sem acompanhamento, anúncios com taxa de clique muito abaixo da média da própria conta.

No final, liste as 3 ações de maior impacto, na ordem em que eu deveria fazer. Não recomende pausar nada sem mostrar o número que justifica.

DADOS:
[cole aqui]`,
  },
  {
    t: "3. Termos de pesquisa e palavras negativas (Google Ads)",
    p: `Vou colar o relatório de termos de pesquisa de [CLIENTE], que vende [PRODUTO/SERVIÇO] em [REGIÃO].

Separe os termos em 3 grupos: (a) têm intenção de compra e devem virar palavra-chave, (b) irrelevantes e devem virar palavra negativa, (c) dúvida, que preciso olhar. Para cada grupo, mostre o termo, os cliques, o custo e o motivo da classificação.

Para as negativas, sugira o tipo de correspondência mais seguro para não bloquear termos bons. Não considere termos com poucos cliques como irrelevantes só por falta de dado: coloque em (c).

TERMOS:
[cole aqui]`,
  },
  {
    t: "4. Investigar queda de resultado",
    p: `O resultado de [CLIENTE] caiu. Vou colar os números de dois períodos: [PERÍODO ANTES] e [PERÍODO DEPOIS].

Liste as possíveis causas na ordem de probabilidade, e para cada uma diga qual dado confirma ou descarta e onde eu vejo isso na plataforma. Considere: mudança de orçamento, saturação de público, criativo cansado, sazonalidade, problema de acompanhamento de conversão, mudança no site ou na oferta.

Separe o que os números provam do que é hipótese. No fim, diga o primeiro teste que eu faria para validar a causa mais provável.

DADOS:
[cole aqui]`,
  },
  {
    t: "5. Mensagem de envio para o cliente (WhatsApp)",
    p: `Com base no relatório abaixo, escreva a mensagem de WhatsApp que vou enviar para [NOME DO CLIENTE]. Tom: profissional e próximo, como alguém que conhece o negócio dele. Máximo de 8 linhas.

A mensagem deve ter: o resultado principal da semana em uma frase, um ponto de atenção honesto e a próxima ação, com prazo. Sem exagerar resultado e sem termos técnicos.

RELATÓRIO:
[cole aqui]`,
  },
];

const checklist = [
  "O objetivo do cliente está no topo do relatório (leads, vendas, WhatsApp).",
  "Os números principais foram conferidos com a plataforma antes de enviar.",
  "O período e a comparação estão corretos.",
  "Nada foi inventado: o que é hipótese está marcado como hipótese.",
  "Cada recomendação tem uma ação e um prazo.",
  "O texto está na linguagem do cliente, sem jargão.",
  "Nenhum dado sensível de outro cliente ficou na conversa.",
];

function CopyBlock({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="relative mb-6">
      <pre className="whitespace-pre-wrap bg-gray-900 border border-gray-700 rounded-lg p-4 pr-24 text-xs sm:text-sm text-gray-200 font-mono">{text}</pre>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(text).then(() => {
            setOk(true);
            setTimeout(() => setOk(false), 2000);
          });
        }}
        className="absolute top-2 right-2 bg-orange-700 hover:bg-orange-800 text-white text-xs font-bold px-3 py-1.5 rounded"
      >
        {ok ? "Copiado" : "Copiar"}
      </button>
    </div>
  );
}

export default function KitRelatorio() {
  return (
    <LegalPage title="Kit: relatório do cliente em 10 minutos" updated="02/12/2026">
      <p>Este kit reúne um roteiro simples para transformar os números de Meta Ads e Google Ads em relatório e auditoria de conta, usando o Claude. Você pode usar no plano gratuito ou pago: o que muda é só o limite de uso.</p>
      <h2>Como usar</h2>
      <ul>
        <li>Exporte os números da semana da plataforma (CSV ou tabela copiada) e cole no lugar indicado em cada prompt.</li>
        <li>Substitua tudo o que está entre colchetes pelos dados do cliente.</li>
        <li>Revise sempre o resultado antes de enviar. A IA monta e organiza, a decisão e a conferência são suas.</li>
        <li>Para dados de clientes, prefira uma conversa separada para cada cliente.</li>
      </ul>
      <h2>Estrutura de relatório que funciona</h2>
      <ul>
        <li>Resumo em 3 linhas, para quem só vai ler isso.</li>
        <li>Números principais comparados com o período anterior.</li>
        <li>O que funcionou e o que não funcionou.</li>
        <li>Próximas ações, cada uma com motivo e prazo.</li>
      </ul>
      <h2>Os 5 prompts</h2>
      {prompts.map((x) => (
        <div key={x.t}>
          <h3 className="text-white font-semibold mb-2">{x.t}</h3>
          <CopyBlock text={x.p} />
        </div>
      ))}
      <h2>Checklist antes de enviar ao cliente</h2>
      <ul>
        {checklist.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <h2>E agora?</h2>
      <p>Você já está na lista VIP do Claude na Prática 2.0 e será avisado primeiro quando abrir. Se este kit economizar tempo na sua semana, responda o e-mail de abertura contando qual relatório mais toma o seu tempo.</p>
      <p><a href="/">← Voltar ao site</a></p>
    </LegalPage>
  );
}
