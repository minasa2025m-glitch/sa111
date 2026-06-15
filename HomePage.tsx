export type TestType = 'objective' | 'essay';

export interface QuestionType {
  id: string;
  name: string;
  nameEn: string;
  definition: string;
  advantages: string[];
  disadvantages: string[];
  whenToUse: string[];
  examples: QuestionExample[];
}

export interface QuestionExample {
  question: string;
  options?: string[];
  correctAnswer: string;
}

export interface ComparisonItem {
  criterion: string;
  objective: string;
  essay: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  type: string;
}

export interface TestAnalysis {
  studentCount: number;
  grades: number[];
  mean: number;
  standardDeviation: number;
  difficulty: number;
  discrimination: number;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
}