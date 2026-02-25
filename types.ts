
export type Language = 'en' | 'lg';

export interface Transaction {
  date: string;
  description: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
}

export interface Leak {
  pattern: string;
  frequency: string;
  estimatedMonthlyCost: number;
  betterAlternative: string;
}

export interface AnalysisResult {
  summary: string;
  categories: { 
    name: string; 
    amount: number; 
    percentage: number;
    suggestedBudget?: number;
  }[];
  insights: string[];
  recommendations: string[];
  leaks: Leak[];
  nextSteps: string[];
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
}

export interface PrivacySettingsState {
  maskBalances: boolean;
  anonymizeData: boolean;
}

export type AppState = 'idle' | 'analyzing' | 'result' | 'how-it-works' | 'privacy' | 'goals';
