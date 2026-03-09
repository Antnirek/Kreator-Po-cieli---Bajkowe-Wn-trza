import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';

interface ProcessingSlideProps {
  key?: React.Key;
  onComplete: () => void;
}

export function ProcessingSlide({ onComplete }: ProcessingSlideProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500; // 2.5 seconds
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setProgress(Math.min((currentStep / steps) * 100, 100));

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 200); // Small delay before transition
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-full w-full p-8 text-center bg-zinc-950 text-zinc-50"
    >
      <Loader2 className="w-12 h-12 animate-spin text-zinc-400 mb-8" />
      
      <h2 className="text-2xl font-semibold tracking-tight mb-4">
        Analizujemy Twoje odpowiedzi...
      </h2>
      
      <p className="text-zinc-400 mb-12 max-w-xs">
        Dobieramy idealne propozycje pościeli od Bajkowe Wnętrza.
      </p>

      <div className="w-full max-w-xs bg-zinc-800 rounded-full h-2 mb-4 overflow-hidden">
        <motion.div
          className="bg-zinc-50 h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
      <p className="text-sm text-zinc-500 font-mono">{Math.round(progress)}%</p>
    </motion.div>
  );
}
