import { useState } from "react";
import { CheckCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isValidEmail, submitLead } from "@/lib/lead";
import { useVariant } from "@/lib/variant";
import Diagnostico from "@/components/Diagnostico";

type Props = {
  source: string;
  buttonLabel: string;
  note: string;
  successTitle?: string;
  successText?: string;
  compact?: boolean;
};

const QUALIF = {
  A: {
    label: "Quantos clientes você atende hoje?",
    options: ["Ainda nenhum", "1 a 3", "4 a 10", "Mais de 10"],
  },
  B: {
    label: "Qual seu momento com IA hoje?",
    options: ["Ainda não uso IA no trabalho", "Uso para textos e ideias", "Uso para relatórios e análises", "Quero montar rotinas completas"],
  },
} as const;

const inputClass =
  "w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-500";

export default function LeadForm({
  source,
  buttonLabel,
  note,
  successTitle = "Você está na lista VIP!",
  successText = "Avisaremos você em primeira mão quando o Claude na Prática 2.0 abrir.",
  compact = false,
}: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [website, setWebsite] = useState(""); // isca anti-robô
  const [qualification, setQualification] = useState("");
  const variant = useVariant();
  const qualif = QUALIF[variant];
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setMsg("Preencha nome e e-mail.");
      setStatus("error");
      return;
    }
    if (!isValidEmail(email)) {
      setMsg("Confira o e-mail digitado.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setMsg("");
    try {
      const result = await submitLead({ name, email, whatsapp, source, website, variant, qualification });
      if (result.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setMsg(result.message || "Erro ao cadastrar. Tente novamente.");
      }
    } catch {
      setStatus("error");
      setMsg("Erro de conexão. Tente novamente.");
    }
  };

  if (status === "success") {
    return (
      <div className={`text-center ${compact ? "p-5" : "py-8 px-4"} rounded-xl bg-green-500/10 border border-green-500/30`}>
        <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-3" />
        <p className="text-green-400 font-bold text-lg mb-1">{successTitle}</p>
        <p className="text-gray-400 text-sm max-w-sm mx-auto">{successText}</p>
        {variant === "A" ? (
          <a
            href="/kit-relatorio"
            className="inline-block mt-4 bg-orange-700 hover:bg-orange-800 text-white font-bold text-sm px-5 py-3 rounded-lg"
          >
            ABRIR O KIT: RELATÓRIO EM 10 MINUTOS
          </a>
        ) : (
          <Diagnostico />
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
      <label className="sr-only" htmlFor={`name-${source}`}>Seu nome</label>
      <input
        id={`name-${source}`}
        name="name"
        type="text"
        autoComplete="name"
        placeholder="Seu nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={inputClass}
      />
      <label className="sr-only" htmlFor={`email-${source}`}>Seu melhor e-mail</label>
      <input
        id={`email-${source}`}
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="Seu melhor e-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={inputClass}
      />
      <label className="sr-only" htmlFor={`whatsapp-${source}`}>WhatsApp</label>
      <input
        id={`whatsapp-${source}`}
        name="whatsapp"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        placeholder="WhatsApp com DDD (opcional)"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
        className={inputClass}
      />
      <label className="sr-only" htmlFor={`qualif-${source}`}>{qualif.label}</label>
      <select
        id={`qualif-${source}`}
        name="qualification"
        value={qualification}
        onChange={(e) => setQualification(e.target.value)}
        className={inputClass}
      >
        <option value="">{qualif.label} (opcional)</option>
        {qualif.options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {/* Campo isca: invisível para pessoas, robôs costumam preencher */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
        <label htmlFor={`website-${source}`}>Não preencha este campo</label>
        <input
          id={`website-${source}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      {msg && (
        <p className="text-red-400 text-xs" role="alert">
          {msg}
        </p>
      )}
      <Button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-3 rounded-lg"
      >
        <Zap className="mr-2 h-4 w-4" />
        {status === "loading" ? "ENVIANDO..." : buttonLabel}
      </Button>
      <p className="text-xs text-gray-300 text-center">{note}</p>
      <p className="text-[11px] text-gray-600 text-center">
        Ao enviar, você concorda com a{" "}
        <a href="/politica-de-privacidade" className="underline text-gray-200 hover:text-orange-400">
          Política de Privacidade
        </a>
        .
      </p>
    </form>
  );
}
