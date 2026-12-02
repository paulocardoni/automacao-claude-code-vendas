// Gera client/public/posts-meta.json a partir de client/src/data/posts.ts.
// Usado pela função de borda (functions/_middleware.ts) para título, descrição, canonical e og:image por post.
import { build } from "esbuild";
import { writeFileSync, mkdirSync, rmSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tmp = resolve(root, "node_modules/.cache-posts");
mkdirSync(tmp, { recursive: true });
const out = resolve(tmp, "posts.mjs");
await build({ entryPoints: [resolve(root, "client/src/data/posts.ts")], bundle: true, format: "esm", outfile: out, platform: "node", logLevel: "silent" });
const mod = await import(pathToFileURL(out).href + "?t=" + Date.now());
const BASE = "https://formacaoagentica.com.br";
const abs = (u) => (!u ? `${BASE}/og-blog.png` : /^https?:\/\//.test(u) ? u : `${BASE}${u.startsWith("/") ? "" : "/"}${u}`);
const posts = (mod.getAllPosts ? mod.getAllPosts() : mod.default).map((p) => ({
  slug: p.slug,
  title: p.title,
  description: p.seoDescription || p.excerpt,
  image: abs(p.imageUrl),
}));
writeFileSync(resolve(root, "client/public/posts-meta.json"), JSON.stringify(posts));
rmSync(tmp, { recursive: true, force: true });
console.log(`posts-meta.json: ${posts.length} posts`);
