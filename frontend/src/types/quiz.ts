export type Difficulty = 'easy' | 'medium' | 'hard';

export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
}

export interface GenerateQuizPayload {
  topic: string;
  numQuestions: number;
  difficulty: Difficulty;
}

export interface QuizResponsePayload {
  questions: QuizQuestion[];
}

export interface QuizAnalysis {
  summary: {
    scorePercentage: number;
    overallAssessment: string;
  };
  strengths: string[];
  weakAreas: {
    concept: string;
    reason: string;
  }[];
  errorPatterns: string[];
  recommendedFocus: string[];
}

export interface StudyPlan {
  overview: string;
  dailyPlan: {
    day: number;
    focus: string;
    tasks: string[];
    estimatedTimeMinutes: number;
  }[];
  revisionStrategy: string[];
  completionCriteria: string[];
  nextActions: string[];
}

export interface FullAnalysisResponse {
  analysis: QuizAnalysis;
  studyPlan: StudyPlan;
}
