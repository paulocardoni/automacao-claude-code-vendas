import { CheckCircle2, Mail } from "lucide-react";

const learnings = [
  {
    title: "Claude como analista de cada cliente",
    description: "Projetos com memória e contexto de cada conta, pesquisa de mercado e concorrentes com fontes, e calculadoras de CPA e ROAS prontas para usar."
  },
  {
    title: "Meta Ads, Google Ads e GA4 por conversa",
    description: "Conecte suas contas com segurança e peça diagnósticos de campanhas, termos de pesquisa e conversões sem abrir cinco painéis."
  },
  {
    title: "Rotina de tráfego em minutos",
    description: "Relatório semanal, diagnóstico de queda de CPA, variações de copy e plano de mídia — o trabalho repetitivo da semana resolvido em minutos."
  },
  {
    title: "Propostas e apresentações sem sair do Claude",
    description: "Docs, Slides e Design para montar a proposta e a apresentação ao cliente, com a sua cara e sem horas de formatação."
  },
  {
    title: "Claude Code sem medo",
    description: "Instale, entenda o terminal só no que precisa e crie suas primeiras skills e pastas de cliente com memória própria."
  },
  {
    title: "Automação e agentes",
    description: "Tarefas agendadas, alertas de campanha, atendimento no WhatsApp e um agente de relatórios que roda sozinho — com você no controle."
  },
];

export default function WhatYouWillLearn() {
  const handleScroll = () => {
    const el = document.getElementById("lista-vip") || document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
            O que você vai <span className="text-orange-400">conseguir fazer</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
            Não é lista de aulas. É o que muda na sua rotina na semana que você começar — e, no fim, quais serviços de IA você pode vender aos seus clientes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 mb-10">
          {learnings.map((item, i) => (
            <div key={i} className="group p-4 sm:p-5 rounded-xl border border-gray-800 bg-gray-900/50 hover:border-orange-500/40 hover:bg-gray-900/80 transition-all duration-300">
              <CheckCircle2 className="h-5 w-5 text-orange-400 mb-3 flex-shrink-0" />
              <h3 className="text-sm sm:text-base font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleScroll}
            className="inline-flex items-center gap-2 bg-orange-700 hover:bg-orange-800 active:scale-95 text-white font-bold text-sm sm:text-base px-8 py-4 rounded-lg transition-all duration-200"
          >
            <Mail className="h-4 w-4" />
            QUERO ENTRAR NA LISTA VIP
          </button>
          <p className="text-xs text-gray-300 mt-2">Claude na Prática 2.0 em breve — seja avisado primeiro</p>
        </div>
      </div>
    </section>
  );
}
