// Cloudflare Pages Function: dá a cada rota seu próprio título, descrição, canonical e imagem de
// compartilhamento, e devolve status 404 de verdade para endereços que não existem.
const BASE = "https://formacaoagentica.com.br";
type Meta = { slug: string; title: string; description: string; image: string };

const STATIC: Record<string, { title: string; description: string; image: string; noindex?: boolean }> = {
  "/": {
    title: "Claude na Prática 2.0 | Formação Agêntica",
    description: "Lista VIP do Claude na Prática 2.0: curso prático para gestores de tráfego usarem o Claude em análises, relatórios, propostas, automações e agentes.",
    image: `${BASE}/og-image.png`,
  },
  "/blog": {
    title: "Blog Formação Agêntica | IA, Claude e Automação para Gestores de Tráfego",
    description: "Tutoriais, novidades e estratégias sobre IA, Claude, MCP e automação para gestores de tráfego, marketing digital e agências.",
    image: `${BASE}/og-blog.png`,
  },
  "/kit-relatorio": { title: "Kit: relatório do cliente em 10 minutos | Formação Agêntica", description: "Kit para lista VIP: roteiro de relatório e auditoria de contas com o Claude.", image: `${BASE}/og-image.png`, noindex: true },
  "/politica-de-privacidade": { title: "Política de Privacidade | Formação Agêntica", description: "Como a Formação Agêntica trata dados pessoais, conforme a LGPD.", image: `${BASE}/og-image.png` },
  "/termos-de-uso": { title: "Termos de Uso | Formação Agêntica", description: "Termos de uso do site da Formação Agêntica.", image: `${BASE}/og-image.png` },
};


export const onRequest: PagesFunction = async (ctx) => {
  const url = new URL(ctx.request.url);
  let path = url.pathname.replace(/\/+$/, "") || "/";

  if (ctx.request.method !== "GET" || path.startsWith("/api/") || /\.[a-z0-9]+$/i.test(path)) return ctx.next();

  let meta = STATIC[path];
  let status = 200;
  let noindex = !!STATIC[path]?.noindex;

  if (!meta && path.startsWith("/blog/")) {
    const slug = decodeURIComponent(path.slice(6));
    try {
      const r = await ctx.env.ASSETS.fetch(new URL("/posts-meta.json", url));
      const posts = (await r.json()) as Meta[];
      const p = posts.find((x) => x.slug === slug);
      if (p) meta = { title: `${p.title} | Blog Formação Agêntica`, description: p.description, image: p.image };
    } catch { /* sem metadados: cai no 404 abaixo */ }
  }
  if (!meta) {
    meta = { title: "Página não encontrada | Formação Agêntica", description: "Esta página não existe ou mudou de endereço.", image: `${BASE}/og-image.png` };
    status = 404;
    noindex = true;
  }

  const res = await ctx.env.ASSETS.fetch(new URL("/index.html", url));
  const canonical = status === 404 ? null : `${BASE}${path === "/" ? "/" : path}`;

  const rewriter = new HTMLRewriter()
    .on("title", { element(e) { e.setInnerContent(meta!.title); } })
    .on('meta[name="description"]', { element(e) { e.setAttribute("content", meta!.description); } })
    .on('meta[property="og:title"]', { element(e) { e.setAttribute("content", meta!.title); } })
    .on('meta[property="og:description"]', { element(e) { e.setAttribute("content", meta!.description); } })
    .on('meta[property="og:image"]', { element(e) { e.setAttribute("content", meta!.image); } })
    .on('meta[name="twitter:title"]', { element(e) { e.setAttribute("content", meta!.title); } })
    .on('meta[name="twitter:description"]', { element(e) { e.setAttribute("content", meta!.description); } })
    .on('meta[name="twitter:image"]', { element(e) { e.setAttribute("content", meta!.image); } })
    .on('meta[property="og:url"]', { element(e) { if (canonical) e.setAttribute("content", canonical); } })
    .on('link[rel="canonical"]', { element(e) { if (canonical) e.setAttribute("href", canonical); else e.remove(); } })
    .on("head", { element(e) { if (noindex) e.append('<meta name="robots" content="noindex">', { html: true }); } });

  const out = rewriter.transform(new Response(res.body, { status, headers: res.headers }));
  out.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return out;
};
