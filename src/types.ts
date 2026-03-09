import React from 'react';

export type AnswerValue = string | string[];

export interface Question {
  id: string;
  title: string;
  subtitle?: string;
  type: 'single' | 'multi';
  options: Option[];
  tooltip?: string;
}

export interface Option {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  matchScore: number;
  why: string;
  price: string;
  imageUrl: string;
  productUrl: string;
  tags: string[];
}

export interface AppState {
  currentStep: number;
  answers: Record<string, AnswerValue>;
  isProcessing: boolean;
  results: Recommendation[] | null;
}
