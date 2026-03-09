import React, { useState } from 'react';
import { AppState, AnswerValue } from '@/types';
import { questions } from '@/data/questions';
import { generateRecommendations } from '@/lib/engine';
import { WelcomeSlide } from './wizard/WelcomeSlide';
import { QuestionSlide } from './wizard/QuestionSlide';
import { ProcessingSlide } from './wizard/ProcessingSlide';
import { ResultsSlide } from './wizard/ResultsSlide';
import { AnimatePresence } from 'motion/react';

export function Wizard() {
  const [state, setState] = useState<AppState>({
    currentStep: -1, // -1 is welcome, 0 to questions.length - 1 are questions, questions.length is processing, questions.length + 1 is results
    answers: {},
    isProcessing: false,
    results: null,
  });

  const handleStart = () => {
    setState((prev) => ({ ...prev, currentStep: 0 }));
  };

  const handleAnswer = (answer: AnswerValue) => {
    const currentQuestion = questions[state.currentStep];
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentQuestion.id]: answer,
      },
    }));
  };

  const handleNext = () => {
    if (state.currentStep === questions.length - 1) {
      // Go to processing
      setState((prev) => ({ ...prev, currentStep: prev.currentStep + 1, isProcessing: true }));
    } else {
      setState((prev) => ({ ...prev, currentStep: prev.currentStep + 1 }));
    }
  };

  const handlePrev = () => {
    setState((prev) => ({ ...prev, currentStep: Math.max(-1, prev.currentStep - 1) }));
  };

  const handleProcessingComplete = () => {
    const results = generateRecommendations(state.answers);
    setState((prev) => ({
      ...prev,
      isProcessing: false,
      results,
      currentStep: prev.currentStep + 1,
    }));
  };

  const handleRestart = () => {
    setState({
      currentStep: -1,
      answers: {},
      isProcessing: false,
      results: null,
    });
  };

  const renderCurrentSlide = () => {
    if (state.currentStep === -1) {
      return <WelcomeSlide key="welcome" onStart={handleStart} />;
    }

    if (state.currentStep >= 0 && state.currentStep < questions.length) {
      const question = questions[state.currentStep];
      return (
        <QuestionSlide
          key={question.id}
          question={question}
          currentAnswer={state.answers[question.id]}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onPrev={handlePrev}
          isFirst={state.currentStep === 0}
          isLast={state.currentStep === questions.length - 1}
        />
      );
    }

    if (state.currentStep === questions.length && state.isProcessing) {
      return <ProcessingSlide key="processing" onComplete={handleProcessingComplete} />;
    }

    if (state.currentStep === questions.length + 1 && state.results) {
      return <ResultsSlide key="results" results={state.results} answers={state.answers} onRestart={handleRestart} />;
    }

    return null;
  };

  // Calculate progress
  const totalSteps = questions.length;
  const currentProgress = state.currentStep >= 0 && state.currentStep < totalSteps
    ? ((state.currentStep + 1) / totalSteps) * 100
    : 0;

  return (
    <div className="w-full max-w-[600px] aspect-square mx-auto bg-white shadow-xl sm:rounded-2xl overflow-hidden relative flex flex-col border border-zinc-200">
      {/* Progress Bar (only show during questions) */}
      {state.currentStep >= 0 && state.currentStep < questions.length && (
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-zinc-100 z-50">
          <div 
            className="h-full bg-zinc-900 transition-all duration-300 ease-out"
            style={{ width: `${currentProgress}%` }}
          />
        </div>
      )}

      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {renderCurrentSlide()}
        </AnimatePresence>
      </div>
    </div>
  );
}
