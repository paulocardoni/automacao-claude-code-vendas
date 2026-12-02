// Cloudflare Pages Function: recebe o cadastro do site e repassa à planilha (Google Apps Script).
interface Env { LEAD_WEBHOOK_URL: string }

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let data: Record<string, unknown>;
  try { data = await request.json(); } catch { return json({ ok: false, error: "invalid" }, 400); }

  // honeypot: robôs preenchem; fingimos sucesso
  if (typeof data.website === "string" && data.website.trim() !== "") return json({ ok: true });

  const s = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = s(data.name, 120);
  const email = s(data.email, 160).toLowerCase();
  const whatsapp = s(data.whatsapp, 30);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: "invalid" }, 400);
  if (!env.LEAD_WEBHOOK_URL) return json({ ok: false, error: "not_configured" }, 500);

  // Versão do teste A/B e resposta de qualificação vão junto da coluna "Observações" (via referrer).
  const variant = ["A", "B"].includes(s(data.variant, 1)) ? s(data.variant, 1) : "";
  const qualification = s(data.qualification, 80);
  const extra = [variant && `versao: ${variant}`, qualification && `resposta: ${qualification}`].filter(Boolean).join(" | ");
  const referrer = [s(data.referrer, 300), extra].filter(Boolean).join(" | ");

  const payload = {
    name, email, whatsapp,
    source: s(data.source, 60), page: s(data.page, 300), referrer,
    utm_source: s(data.utm_source), utm_medium: s(data.utm_medium), utm_campaign: s(data.utm_campaign),
    utm_content: s(data.utm_content), utm_term: s(data.utm_term),
  };
  try {
    const r = await fetch(env.LEAD_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload), redirect: "follow" });
    if (!r.ok) return json({ ok: false, error: "upstream" }, 502);
  } catch { return json({ ok: false, error: "upstream" }, 502); }
  return json({ ok: true });
};
