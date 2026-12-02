// Teste A/B da promessa e da isca da Lista VIP.
// A pessoa recebe A ou B (50/50) na primeira visita e continua vendo a mesma versão.
// Para forçar uma versão (ex.: anúncios): /?v=a ou /?v=b.
import { useState } from "react";

export type Variant = "A" | "B";
const KEY = "fa_variant";

function pick(): Variant {
  try {
    const q = new URLSearchParams(window.location.search).get("v")?.toUpperCase();
    if (q === "A" || q === "B") {
      localStorage.setItem(KEY, q);
      return q;
    }
    const saved = localStorage.getItem(KEY);
    if (saved === "A" || saved === "B") return saved;
    const v: Variant = Math.random() < 0.5 ? "A" : "B";
    localStorage.setItem(KEY, v);
    track(v);
    return v;
  } catch {
    return "A";
  }
}

function track(v: Variant) {
  try {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void; clarity?: (...a: unknown[]) => void };
    w.gtag?.("event", "ab_variant", { event_category: "teste_ab", event_label: v });
    w.clarity?.("set", "variante", v);
  } catch {
    /* métrica nunca quebra a página */
  }
}

let cached: Variant | null = null;
export function getVariant(): Variant {
  if (!cached) cached = pick();
  return cached;
}

export function useVariant(): Variant {
  const [v] = useState<Variant>(getVariant);
  return v;
}
