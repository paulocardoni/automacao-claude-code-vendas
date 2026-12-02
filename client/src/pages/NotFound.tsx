import { useEffect } from "react";
import { Home, BookOpen, Instagram, Youtube, Music, Twitter } from "lucide-react";

const redes = [
  { href: "https://www.instagram.com/formacaoagentica/", label: "Instagram", Icon: Instagram },
  { href: "https://www.tiktok.com/@claudecodegtt", label: "TikTok", Icon: Music },
  { href: "https://www.youtube.com/channel/UCKPUGondlCX33htFTAP-vrw", label: "YouTube", Icon: Youtube },
  { href: "https://x.com/IA_para_GDT", label: "X", Icon: Twitter },
];

export default function NotFound() {
  useEffect(() => {
    document.title = "Página não encontrada | Formação Agêntica";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="max-w-xl w-full text-center">
        <p className="text-orange-400 font-bold text-6xl sm:text-7xl mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>404</p>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Essa página saiu do ar (ou nunca existiu)
        </h1>
        <p className="text-gray-400 mb-8">
          Pode ser um link antigo ou um endereço digitado errado. Se o site estiver instável, volte daqui a pouco — e acompanhe as novidades pelas redes.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <a href="/" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-orange-700 hover:bg-orange-800 text-white font-semibold">
            <Home size={18} /> Voltar para a home
          </a>
          <a href="/blog" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-orange-500/40 text-orange-400 hover:bg-orange-500/10 font-semibold">
            <BookOpen size={18} /> Ler o blog
          </a>
        </div>

        <a href="/#lista-vip" className="block mb-8 text-sm text-gray-300 underline hover:text-orange-400">
          Quer ser avisado do Claude na Prática 2.0? Entre na lista VIP
        </a>

        <p className="text-xs text-gray-500 mb-3">Acompanhe a Formação Agêntica</p>
        <div className="flex justify-center gap-5">
          {redes.map(({ href, label, Icon }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="text-gray-400 hover:text-orange-400 p-2">
              <Icon size={24} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
