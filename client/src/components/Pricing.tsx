import { Lock, CheckCircle } from "lucide-react";
import LeadForm from "@/components/LeadForm";

export default function Pricing() {
  return (
    <section id="pricing" className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-transparent to-orange-500/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Lista <span className="text-orange-400">VIP</span> aberta
          </h2>
          <p className="text-xs sm:text-sm md:text-lg text-gray-400">O Claude na Prática 2.0 está em produção. Entre na lista e seja avisado antes da abertura ao público.</p>
        </div>

        <div className="relative rounded-lg border border-orange-500/30 bg-gradient-to-br from-gray-900 to-gray-950 p-4 sm:p-6 md:p-10 shadow-2xl">
          <div className="absolute -top-2 sm:-top-3 left-1/2 transform -translate-x-1/2">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 bg-gray-800 text-orange-400 font-bold rounded-full text-xs border border-orange-500/30">
              <Lock className="h-3 w-3" />
              EM PRODUÇÃO — LISTA VIP ABERTA
            </div>
          </div>

          <div className="text-center mb-6 mt-4">
            <p className="text-gray-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              Um curso prático, com aulas curtas e tela real, para o gestor de tráfego usar o Claude no trabalho de verdade.
            </p>
            <p className="text-orange-400 font-semibold mt-3 text-sm sm:text-base">
              Quem está na lista VIP recebe oferta exclusiva antes da abertura ao público.
            </p>
          </div>

          <div className="mb-6">
            <LeadForm
              source="home-lista"
              buttonLabel="ENTRAR NA LISTA VIP"
              note="Sem spam. Apenas o aviso de abertura com condições exclusivas."
            />
          </div>

          <div className="flex flex-wrap justify-center gap-4 py-4 border-t border-gray-800">
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <CheckCircle className="h-3 w-3 text-green-400" />
              <span>Lista 100% privada</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <CheckCircle className="h-3 w-3 text-green-400" />
              <span>Oferta exclusiva para inscritos</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <CheckCircle className="h-3 w-3 text-green-400" />
              <span>Sai da lista quando quiser</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
