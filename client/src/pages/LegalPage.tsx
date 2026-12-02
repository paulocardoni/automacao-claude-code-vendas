import { useEffect, type ReactNode } from "react";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title} | Formação Agêntica`;
    window.scrollTo(0, 0);
  }, [title]);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-gray-800 py-4 px-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <a href="/" className="font-bold text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Formação <span className="text-orange-400">Agêntica</span>
          </a>
          <a href="/" className="text-sm text-gray-400 hover:text-orange-400">← Voltar ao site</a>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-10 text-gray-300 leading-relaxed text-sm sm:text-base [&_h2]:text-white [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3 [&_li]:mb-1 [&_a]:text-orange-400 [&_a]:underline">
        <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>{title}</h1>
        <p className="text-gray-500 text-sm mb-6">Última atualização: {updated}</p>
        {children}
      </main>
    </div>
  );
}
