import React from 'react';
import { AppState, Recommendation } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { motion } from 'motion/react';
import { Download, Share2, RefreshCcw, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import html2pdf from 'html2pdf.js';

interface ResultsSlideProps {
  key?: React.Key;
  results: Recommendation[];
  answers: AppState['answers'];
  onRestart: () => void;
}

export function ResultsSlide({ results, answers, onRestart }: ResultsSlideProps) {
  const handleDownloadPDF = () => {
    const element = document.getElementById('pdf-content');
    if (!element) return;

    // Temporarily remove overflow to capture full height
    const originalOverflow = element.style.overflow;
    const originalHeight = element.style.height;
    element.style.overflow = 'visible';
    element.style.height = 'auto';

    const opt = {
      margin: 10,
      filename: 'rekomendacje-poscieli-bajkowe-wnetrza.pdf',
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, windowWidth: 800 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
      // Restore styles
      element.style.overflow = originalOverflow;
      element.style.height = originalHeight;
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Moje rekomendacje pościeli',
        text: 'Sprawdź, jaką pościel poleca mi Kreator od Bajkowe Wnętrza!',
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link skopiowany do schowka!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full w-full bg-zinc-50 relative overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 pt-8 pb-4 bg-white border-b border-zinc-100 shrink-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Twoje Wyniki
          </h2>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={handleShare} title="Udostępnij">
              <Share2 className="w-5 h-5 text-zinc-600" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleDownloadPDF} title="Pobierz PDF">
              <Download className="w-5 h-5 text-zinc-600" />
            </Button>
          </div>
        </div>
        <p className="text-sm text-zinc-500">
          Na podstawie Twoich odpowiedzi przygotowaliśmy spersonalizowane rekomendacje od <span className="font-medium text-zinc-900">Bajkowe Wnętrza</span>.
        </p>
      </div>

      {/* Results List (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-24 scrollbar-hide" id="pdf-content">
        
        {/* PDF Header (Hidden in UI, visible in PDF) */}
        <div className="hidden print:block mb-8 text-center">
          <h1 className="text-3xl font-bold text-zinc-900 mb-2">Rekomendacje Pościeli</h1>
          <p className="text-zinc-500">Wygenerowano przez Kreator od Bajkowe Wnętrza</p>
          <div className="mt-4 p-4 bg-zinc-50 rounded-xl text-left text-sm">
            <strong>Twoje preferencje:</strong>
            <ul className="list-disc pl-5 mt-2 text-zinc-600">
              <li>Rozmiar: {answers['size']}</li>
              <li>Przeznaczenie: {answers['for_whom']}</li>
              <li>Budżet: {answers['budget']}</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          {results.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-zinc-200 hover:border-zinc-300 transition-colors">
                <div className="flex flex-col">
                  <div className="w-full h-40 bg-zinc-100 relative shrink-0">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold text-zinc-900 flex items-center gap-1 shadow-sm">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      {product.matchScore}% dopasowania
                    </div>
                  </div>
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex justify-between items-start mb-2 gap-2">
                        <h3 className="font-semibold text-base text-zinc-900 leading-tight">
                          {product.title}
                        </h3>
                        <span className="font-bold text-zinc-900 whitespace-nowrap text-sm">{product.price}</span>
                      </div>
                      <p className="text-sm text-zinc-600 mb-3 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100 flex gap-2 items-start">
                        <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                        <p className="text-xs text-zinc-600 italic">
                          {product.why}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex justify-end">
                      <a 
                        href={product.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="link" className="p-0 h-auto text-sm text-zinc-900 font-medium group">
                          Zobacz w sklepie
                          <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-amber-50 border border-amber-100 rounded-xl text-amber-800 text-sm flex gap-3 items-start">
          <Info className="w-5 h-5 shrink-0 text-amber-600" />
          <p>
            <strong>Pamiętaj:</strong> Poniższe rekomendacje to nasze sugestie oparte na algorytmie dopasowania. Traktuj je jako punkt wyjścia do własnych przemyśleń, nie jako definitywne rozwiązania.
          </p>
        </div>
        
        {/* PDF Footer */}
        <div className="hidden print:block mt-12 text-center text-xs text-zinc-400 border-t pt-4">
          Wygenerowano przez Kreator Pościeli - Bajkowe Wnętrza | powered by CROly
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-zinc-50 via-zinc-50 to-transparent pt-12 z-20">
        <Button
          variant="outline"
          size="lg"
          onClick={onRestart}
          className="w-full rounded-full bg-white"
        >
          <RefreshCcw className="mr-2 w-5 h-5" />
          Spróbuj ponownie
        </Button>
      </div>
    </motion.div>
  );
}
