// Envio de leads: o navegador fala só com /api/lead (função de borda do Cloudflare),
// que grava na planilha. Nenhuma chave ou serviço de terceiros fica no código público.

export type LeadInput = {
  name: string;
  email: string;
  whatsapp: string;
  source: string; // onde o cadastro aconteceu (ex.: "home-hero", "home-lista")
  website?: string; // campo isca anti-robô: deve ficar vazio
  variant?: string; // versão do teste A/B (A ou B)
  qualification?: string; // resposta da pergunta de qualificação
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORAGE_KEY = "fa_utms";

/** Guarda as UTMs da primeira visita para que valham mesmo se a pessoa navegar antes de cadastrar. */
export function captureUtms() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) found[k] = v.slice(0, 120);
    }
    if (Object.keys(found).length) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
    }
  } catch {
    /* navegador sem sessionStorage: segue sem UTM */
  }
}

function readUtms(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

/** Mantém só dígitos e um "+" inicial. Aceita número BR com ou sem DDI. */
export function normalizeWhatsapp(raw: string) {
  const digits = raw.replace(/[^\d+]/g, "");
  return digits.startsWith("+") ? "+" + digits.slice(1).replace(/\+/g, "") : digits.replace(/\+/g, "");
}

export async function submitLead(input: LeadInput): Promise<{ ok: boolean; message?: string }> {
  const utms = readUtms();
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      whatsapp: normalizeWhatsapp(input.whatsapp),
      source: input.source,
      page: window.location.pathname,
      referrer: document.referrer ? document.referrer.slice(0, 200) : "",
      website: input.website || "",
      variant: input.variant || "",
      qualification: input.qualification || "",
      ...utms,
    }),
  });

  if (!res.ok) {
    let message = "Não foi possível cadastrar agora. Tente novamente em instantes.";
    try {
      const data = await res.json();
      if (data?.message) message = data.message;
    } catch {
      /* mantém a mensagem padrão */
    }
    return { ok: false, message };
  }

  // Eventos de conversão (Meta Pixel e GA4)
  try {
    const w = window as unknown as {
      fbq?: (...args: unknown[]) => void;
      gtag?: (...args: unknown[]) => void;
    };
    w.fbq?.("track", "Lead", { content_name: "Lista VIP Claude na Prática 2.0", content_category: input.source, variante: input.variant });
    w.gtag?.("event", "generate_lead", { event_category: "lista_vip", event_label: input.source, variante: input.variant, qualificacao: input.qualification });
  } catch {
    /* evento de métrica nunca deve quebrar o cadastro */
  }

  return { ok: true };
}
