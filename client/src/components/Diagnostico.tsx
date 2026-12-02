import { useState } from "react";

const perguntas = [
  { q: "Você já monta o relatório semanal do cliente com ajuda de IA?", dica: "Montar o relatório semanal do cliente a partir dos números exportados." },
  { q: "Você já faz auditoria de conta (campanhas, termos de busca, públicos) com IA?", dica: "Fazer uma auditoria de conta guiada por prompt, com checklist fixo." },
  { q: "Você já cria e analisa criativos e textos de anúncio com IA?", dica: "Gerar variações de texto e analisar os criativos que mais gastam sem converter." },
  { q: "Você já conectou o Claude (ou outra IA) às suas contas de anúncios e ao GA4?", dica: "Conectar a IA às contas por conectores, para ela ler os dados em vez de você colar." },
  { q: "Você tem uma rotina fixa salva (prompt ou skill) que repete toda semana?", dica: "Salvar o que funciona como rotina reaproveitável, uma por cliente ou por tarefa." },
];

function nivel(n: number) {
  if (n <= 1) return { t: "Operação ainda manual", d: "Quase tudo passa pelas suas mãos. É o ponto onde mais tempo volta para você com o menor esforço." };
  if (n <= 3) return { t: "Em transição", d: "Você já usa IA em partes da rotina, mas ainda sem sistema. O ganho agora está em transformar o que funciona em rotina fixa." };
  return { t: "Gestor com operação aumentada", d: "A base está pronta. O foco passa a ser estratégia, leitura de negócio e escalar a carteira sem perder qualidade." };
}

export default function Diagnostico() {
  const [r, setR] = useState<(boolean | null)[]>(perguntas.map(() => null));
  const [done, setDone] = useState(false);
  const respondidas = r.filter((x) => x !== null).length;
  const pontos = r.filter(Boolean).length;
  const lv = nivel(pontos);
  const proximos = perguntas.filter((_, i) => r[i] === false).slice(0, 2);

  if (done) {
    return (
      <div className="text-left mt-4 p-4 rounded-lg bg-gray-900 border border-orange-500/30">
        <p className="text-orange-400 text-xs font-bold tracking-wide">SEU DIAGNÓSTICO</p>
        <p className="text-white font-bold text-xl mt-1">{pontos} de 5 · {lv.t}</p>
        <p className="text-gray-300 text-sm mt-2">{lv.d}</p>
        {proximos.length > 0 && (
          <>
            <p className="text-white font-semibold text-sm mt-4 mb-1">Por onde começar:</p>
            <ul className="list-disc pl-5 text-gray-300 text-sm space-y-1">
              {proximos.map((p) => (
                <li key={p.dica}>{p.dica}</li>
              ))}
            </ul>
          </>
        )}
        <p className="text-gray-400 text-xs mt-4">O que a IA assume é a operação. Estratégia, leitura do negócio do cliente e a relação com ele continuam sendo seus, e é onde o gestor cobra mais.</p>
      </div>
    );
  }

  return (
    <div className="text-left mt-4 p-4 rounded-lg bg-gray-900 border border-orange-500/30">
      <p className="text-white font-bold text-sm mb-1">Diagnóstico de automação do gestor</p>
      <p className="text-gray-400 text-xs mb-3">Responda sim ou não. Leva 2 minutos.</p>
      <ol className="space-y-3">
        {perguntas.map((p, i) => (
          <li key={p.q} className="text-sm text-gray-200">
            <p className="mb-1.5">{i + 1}. {p.q}</p>
            <div className="flex gap-2">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  onClick={() => setR((old) => old.map((x, j) => (j === i ? v : x)))}
                  className={`px-4 py-1.5 rounded-md text-xs font-semibold border ${r[i] === v ? "bg-orange-700 border-orange-700 text-white" : "border-gray-600 text-gray-300 hover:border-orange-500"}`}
                  aria-pressed={r[i] === v}
                >
                  {v ? "Sim" : "Ainda não"}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        disabled={respondidas < perguntas.length}
        onClick={() => setDone(true)}
        className="mt-4 w-full bg-orange-700 hover:bg-orange-800 disabled:opacity-50 text-white font-bold py-2.5 rounded-lg text-sm"
      >
        VER MEU RESULTADO
      </button>
    </div>
  );
}
