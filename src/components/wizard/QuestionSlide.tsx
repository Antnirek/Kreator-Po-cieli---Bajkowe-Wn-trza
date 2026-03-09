import React from 'react';
import { Question, Option, AnswerValue } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { motion } from 'motion/react';
import { Info, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuestionSlideProps {
  key?: React.Key;
  question: Question;
  currentAnswer: AnswerValue | undefined;
  onAnswer: (answer: AnswerValue) => void;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function QuestionSlide({
  question,
  currentAnswer,
  onAnswer,
  onNext,
  onPrev,
  isFirst,
  isLast,
}: QuestionSlideProps) {
  const isMulti = question.type === 'multi';
  const selectedValues = (currentAnswer as string[]) || (currentAnswer ? [currentAnswer as string] : []);

  const handleSelect = (optionId: string) => {
    if (isMulti) {
      const newValues = selectedValues.includes(optionId)
        ? selectedValues.filter((v) => v !== optionId)
        : [...selectedValues, optionId];
      onAnswer(newValues);
    } else {
      onAnswer(optionId);
    }
  };

  const isNextDisabled = isMulti ? selectedValues.length === 0 : !currentAnswer;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-full w-full bg-white relative"
    >
      {/* Header */}
      <div className="px-6 pt-8 pb-4 shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 mb-2">
              {question.title}
            </h2>
            {question.subtitle && (
              <p className="text-zinc-500 text-sm">{question.subtitle}</p>
            )}
          </div>
          {question.tooltip && (
            <div className="relative group ml-4 shrink-0">
              <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 cursor-help hover:bg-zinc-200 transition-colors">
                <Info className="w-4 h-4" />
              </div>
              <div className="absolute right-0 top-10 w-64 p-3 bg-zinc-900 text-zinc-50 text-xs rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none">
                {question.tooltip}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Options List (Scrollable) */}
      <div className="flex-1 overflow-y-auto px-6 pb-24 scrollbar-hide">
        <div className="grid grid-cols-1 gap-3">
          {question.options.map((option) => {
            const isSelected = selectedValues.includes(option.id);
            return (
              <Card
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={cn(
                  'relative p-4 cursor-pointer transition-all duration-200 hover:border-zinc-400',
                  isSelected
                    ? 'border-zinc-900 ring-1 ring-zinc-900 bg-zinc-50/50'
                    : 'border-zinc-200 hover:bg-zinc-50'
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      'flex items-center justify-center w-12 h-12 rounded-full shrink-0 transition-colors',
                      isSelected ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600'
                    )}
                  >
                    {option.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-zinc-900 truncate">{option.label}</h3>
                    {option.description && (
                      <p className="text-sm text-zinc-500 truncate">{option.description}</p>
                    )}
                  </div>
                  <div className="shrink-0">
                    <div
                      className={cn(
                        'w-6 h-6 rounded-full border flex items-center justify-center transition-colors',
                        isMulti ? 'rounded-md' : 'rounded-full',
                        isSelected
                          ? 'bg-zinc-900 border-zinc-900 text-white'
                          : 'border-zinc-300 bg-white'
                      )}
                    >
                      {isSelected && <Check className="w-4 h-4" />}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-transparent pt-12">
        <div className="flex items-center justify-between gap-4">
          {!isFirst ? (
            <Button variant="outline" size="icon" onClick={onPrev} className="shrink-0 rounded-full w-12 h-12">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          ) : (
            <div className="w-12 h-12" /> // Placeholder for alignment
          )}
          
          <Button
            size="lg"
            onClick={onNext}
            disabled={isNextDisabled}
            className="flex-1 max-w-[200px] rounded-full"
          >
            {isLast ? 'Zobacz wyniki' : 'Dalej'}
            {!isLast && <ArrowRight className="ml-2 w-5 h-5" />}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
