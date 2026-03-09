import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Sparkles, ArrowRight, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WelcomeSlideProps {
  key?: React.Key;
  onStart: () => void;
}

export function WelcomeSlide({ onStart }: WelcomeSlideProps) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-full w-full p-8 text-center bg-gradient-to-br from-zinc-50 to-zinc-100 relative"
    >
      <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mb-8">
        <Sparkles className="w-10 h-10 text-zinc-900" />
      </div>
      
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-4">
        Kreator Pościeli
      </h1>
      
      <p className="text-zinc-600 mb-10 max-w-sm text-lg">
        Zaprojektuj idealną pościel w kilku prostych krokach. Otrzymaj spersonalizowane rekomendacje od <span className="font-medium text-zinc-900">Bajkowe Wnętrza</span>.
      </p>
      
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Button size="lg" onClick={onStart} className="w-full group">
          Rozpocznij kreator
          <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
        <Button variant="ghost" onClick={() => setShowInfo(true)} className="w-full text-zinc-500">
          <Info className="w-4 h-4 mr-2" />
          Jak to działa?
        </Button>
      </div>

      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            className="absolute inset-0 bg-white z-50 flex flex-col p-6 text-left overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-zinc-900">Jak to działa?</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowInfo(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>
            
            <div className="space-y-6 text-zinc-600">
              <div>
                <h3 className="font-medium text-zinc-900 mb-1">Co to jest?</h3>
                <p className="text-sm">To interaktywne narzędzie, które pomoże Ci znaleźć idealną pościel dopasowaną do Twoich potrzeb i wystroju sypialni.</p>
              </div>
              <div>
                <h3 className="font-medium text-zinc-900 mb-1">Krok po kroku:</h3>
                <ol className="list-decimal pl-5 text-sm space-y-2">
                  <li>Odpowiadasz na kilka pytań dotyczących preferencji (rozmiar, wzór, materiał).</li>
                  <li>Nasz algorytm analizuje Twoje odpowiedzi w czasie rzeczywistym.</li>
                  <li>Otrzymujesz spersonalizowane rekomendacje produktów z oferty Bajkowe Wnętrza.</li>
                </ol>
              </div>
              <div>
                <h3 className="font-medium text-zinc-900 mb-1">Dlaczego warto?</h3>
                <p className="text-sm">Oszczędzasz czas na przeglądaniu setek produktów. Otrzymujesz tylko te propozycje, które naprawdę pasują do Twoich wymagań.</p>
              </div>
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 mt-4">
                <p className="text-xs text-amber-800 font-medium">
                  ⚠️ Ważne: To są nasze sugestie oparte na Twoich odpowiedziach. Ostateczna decyzja należy do Ciebie.
                </p>
              </div>
            </div>
            
            <div className="mt-auto pt-6">
              <Button size="lg" onClick={() => { setShowInfo(false); onStart(); }} className="w-full">
                Rozumiem, zaczynajmy
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
