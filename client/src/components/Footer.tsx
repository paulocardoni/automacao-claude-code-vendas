import { Twitter, Instagram, Music, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Formação <span className="text-orange-400">Agêntica</span>
            </h3>
            <p className="text-gray-400 text-sm">
              IA aplicada ao tráfego pago e à operação de agências. Em breve: Claude na Prática 2.0.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Links Úteis</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/blog" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="/politica-de-privacidade" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="/termos-de-uso" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="mailto:formacaoagentica@formacaoagentica.com.br" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Informações</h4>
            <p className="text-gray-400 text-sm mb-2">
              CNPJ: 14.355.238/0001-44
            </p>
            <p className="text-gray-400 text-sm">
              Este produto não garante resultados. O sucesso depende da aplicação das estratégias.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex justify-center gap-6 mb-6">
            {[
              { href: "https://www.instagram.com/formacaoagentica/", label: "Instagram da Formação Agêntica", Icon: Instagram },
              { href: "https://www.tiktok.com/@claudecodegtt", label: "TikTok da Formação Agêntica", Icon: Music },
              { href: "https://x.com/IA_para_GDT", label: "X (Twitter) da Formação Agêntica", Icon: Twitter },
              { href: "https://www.youtube.com/channel/UCKPUGondlCX33htFTAP-vrw", label: "YouTube da Formação Agêntica", Icon: Youtube },
            ].map(({ href, label, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="text-gray-400 hover:text-orange-400 transition-colors p-2 -m-2">
                <Icon size={26} />
              </a>
            ))}
          </div>
          <p className="text-gray-500 text-sm text-center">
            Copyright © {currentYear} Formação Agêntica. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
