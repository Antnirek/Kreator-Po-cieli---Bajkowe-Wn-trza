import React, { useEffect, useState } from 'react';
import { Wizard } from '@/components/Wizard';
import { Code2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function App() {
  const [isEmbed, setIsEmbed] = useState(false);
  const [showEmbedCode, setShowEmbedCode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === 'true') {
      setIsEmbed(true);
    }
  }, []);

  const embedCode = `<div style="max-width: 600px; margin: 0 auto;">
  <iframe 
    src="${import.meta.env.VITE_APP_URL || window.location.origin}?embed=true" 
    width="100%" 
    height="600" 
    frameborder="0" 
    style="border: 1px solid #e5e7eb; border-radius: 16px; display: block; aspect-ratio: 1/1;"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
    loading="lazy">
  </iframe>
  <div style="text-align: center; margin-top: 12px; font-size: 14px;">
    <a href="https://wearecroly.com" target="_blank" rel="noopener" style="color: #6b7280; text-decoration: none;">Powered by CROly</a>
  </div>
</div>`;

  const copyEmbedCode = () => {
    navigator.clipboard.writeText(embedCode);
    alert('Kod skopiowany do schowka!');
    setShowEmbedCode(false);
  };

  return (
    <div className={`min-h-screen bg-zinc-50 flex flex-col ${isEmbed ? 'p-0' : 'p-4 sm:p-8'}`}>
      {!isEmbed && (
        <header className="max-w-3xl mx-auto w-full mb-8 text-center pt-8">
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Kreator Pościeli</h1>
          <p className="text-zinc-500 mt-2">Bajkowe Wnętrza</p>
        </header>
      )}

      <main className="flex-1 flex items-center justify-center w-full">
        <Wizard />
      </main>

      {!isEmbed && (
        <footer className="max-w-3xl mx-auto w-full mt-12 py-6 text-center border-t border-zinc-200 flex flex-col items-center gap-4">
          <a
            href="https://wearecroly.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            Powered by CROly
          </a>
        </footer>
      )}

      {/* Embed Button */}
      {!isEmbed && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            size="icon"
            className="w-14 h-14 rounded-full shadow-lg hover:scale-105 transition-transform"
            onClick={() => setShowEmbedCode(true)}
            title="Pobierz kod embed"
          >
            <Code2 className="w-6 h-6" />
          </Button>
        </div>
      )}

      {/* Embed Modal */}
      {showEmbedCode && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl">
            <h3 className="text-xl font-semibold mb-4 text-zinc-900">Kod do osadzenia na stronie</h3>
            <p className="text-sm text-zinc-600 mb-4">
              Skopiuj poniższy kod HTML, aby osadzić ten kreator na swoim blogu lub w sklepie.
            </p>
            <div className="bg-zinc-900 rounded-xl p-4 mb-6 overflow-x-auto">
              <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap">
                {embedCode}
              </pre>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowEmbedCode(false)}>
                Anuluj
              </Button>
              <Button onClick={copyEmbedCode}>
                Kopiuj kod
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
