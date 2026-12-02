import { Lock, Zap, Mail, CheckCircle2 } from "lucide-react";
import LeadForm from "@/components/LeadForm";

const modulos = [
  "Claude como analista de cada cliente",
  "Conectores: Meta Ads, Google Ads e GA4",
  "Rotina de tráfego em minutos",
  "Docs, Slides e Design para propostas",
  "Claude Code sem medo",
  "Automação e agentes",
  "Monetização: serviços de IA para vender",
];

export default function Hero() {
  return (
    <section className="relative pt-8 pb-8 sm:pt-12 sm:pb-12 md:pt-16 md:pb-16 px-4 sm:px-6 md:px-8 overflow-hidden" role="region" aria-label="Seção principal">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">

          <div className="animate-slide-in-up order-2 md:order-1 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-3 sm:px-4 py-1.5 sm:py-2 bg-orange-500/10 border border-orange-500/30 rounded-full w-fit">
              <span className="text-orange-400 font-bold text-xs sm:text-sm">CLAUDE NA PRÁTICA 2.0</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Pare de trabalhar <span className="text-orange-400">10 horas</span> no que o Claude faz em 10 minutos
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 sm:mb-6 leading-relaxed">
              Relatórios, diagnósticos e rotinas de tráfego no automático — sem saber programar, sem assinar mais uma ferramenta cara.
            </p>

            <div id="lista-vip" className="flex flex-col gap-3 p-5 rounded-xl bg-gray-900/60 border border-orange-500/20">
              <p className="text-white font-bold text-sm sm:text-base flex items-center gap-2">
                <Mail className="h-4 w-4 text-orange-400" />
                Entre na lista VIP do Claude na Prática 2.0
              </p>
              <LeadForm
                source="home-hero"
                buttonLabel="QUERO SER AVISADO PRIMEIRO"
                note="Sem spam. Apenas o aviso de abertura."
                compact
              />
            </div>

            <div className="flex flex-col gap-2 mt-4 text-xs sm:text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Lock className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 flex-shrink-0" />
                <span>Lista 100% privada — seus dados não são compartilhados</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 flex-shrink-0" />
                <span>Acesso antecipado com condições exclusivas para a lista</span>
              </div>
            </div>
          </div>

          {/* Quando o vídeo teaser do 2.0 estiver pronto, ele entra aqui no lugar deste cartão. */}
          <div className="animate-fade-in order-1 md:order-2">
            <div className="relative rounded-lg sm:rounded-xl overflow-hidden shadow-2xl border border-orange-500/20 bg-gradient-to-br from-gray-800 to-gray-900 p-5 sm:p-7">
              <p className="text-orange-400 font-bold text-xs sm:text-sm tracking-wide mb-1">O QUE VEM NO CURSO</p>
              <p className="text-white font-bold text-lg sm:text-xl mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                7 módulos para trabalhar com IA no dia a dia do tráfego
              </p>
              <ul className="space-y-2.5">
                {modulos.map((m, i) => (
                  <li key={m} className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-orange-400 mt-0.5 flex-shrink-0" />
                    <span>
                      <span className="text-gray-500 mr-1.5">{i + 1}.</span>
                      {m}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
