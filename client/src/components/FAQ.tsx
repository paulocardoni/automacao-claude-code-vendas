import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "1",
    question: "O curso já está disponível para compra?",
    answer: "Ainda não. O Claude na Prática 2.0 está em produção. Entre na lista VIP para ser avisado em primeira mão e receber condições exclusivas antes da abertura ao público.",
  },
  {
    id: "2",
    question: "O que é o Claude na Prática 2.0?",
    answer: "Um curso prático em aulas curtas, com tela real, para gestores de tráfego usarem o Claude no trabalho de verdade: análise de contas e campanhas, relatórios, propostas, Claude Code, automações e agentes, e como transformar isso em serviços de IA para vender.",
  },
  {
    id: "3",
    question: "Preciso saber programar para fazer o curso?",
    answer: "Não. O curso foi criado por um gestor de tráfego, para gestores de tráfego. Você aprende cada ferramenta do zero, no ritmo da prática — se sabe abrir um terminal e copiar um texto, consegue.",
  },
  {
    id: "4",
    question: "Já preciso ter usado o Claude antes?",
    answer: "Não. O curso começa do básico e avança por etapas. O requisito é ter alguma experiência prática com Google Ads ou Meta Ads.",
  },
  {
    id: "5",
    question: "Qual o prazo para lançar?",
    answer: "Ainda não há data definida. Quem está na lista VIP será avisado em primeira mão e terá condições exclusivas de lançamento antes da abertura ao público geral.",
  },
  {
    id: "6",
    question: "Como entrar na lista VIP?",
    answer: "Basta preencher o formulário com seu nome e e-mail (o WhatsApp é opcional) nesta página. Você será avisado assim que o Claude na Prática 2.0 abrir, e pode sair da lista quando quiser.",
  },
  {
    id: "7",
    question: "Como falo com vocês?",
    answer: "Pelo Instagram, TikTok, X ou YouTube da Formação Agêntica — os links estão no rodapé da página.",
  },
];

export default function FAQ() {
  return (
    <section className="py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-transparent to-gray-900/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Ainda tem <span className="text-orange-400">dúvidas?</span>
          </h2>
          <p className="text-sm text-gray-400">As perguntas que mais chegam</p>
        </div>

        <Accordion type="single" collapsible className="space-y-2 sm:space-y-3 mb-10">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="border border-gray-700 rounded-lg px-4 bg-gray-900/50 hover:bg-gray-900/80 transition-colors"
            >
              <AccordionTrigger className="text-left font-semibold text-white hover:text-orange-400 transition-colors py-3 text-sm sm:text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed pb-3 text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center p-6 rounded-xl border border-orange-500/20 bg-orange-500/5">
          <p className="text-white font-bold text-base sm:text-lg mb-1">Ficou alguma dúvida?</p>
          <p className="text-gray-400 text-sm mb-3">Fala com a gente por email.</p>
          <a
            href="mailto:formacaoagentica@formacaoagentica.com.br"
            className="text-orange-400 hover:text-orange-300 font-semibold text-sm transition-colors"
          >
            formacaoagentica@formacaoagentica.com.br
          </a>
        </div>
      </div>
    </section>
  );
}
