import { create } from 'zustand';
import type { QuizQuestion, GenerateQuizPayload, FullAnalysisResponse } from '../types/quiz';

interface QuizState {
  questions: QuizQuestion[];
  answers: Record<number, string>;
  submitted: boolean;
  score: number;
  timeLeft: number | null;
  duration: number | null;

  // Analysis State
  analysis: FullAnalysisResponse | null;
  isAnalyzing: boolean;
  analysisError: string | null;
  currentTopic: string | null;
  currentDifficulty: string | null;

  setQuestions: (questions: QuizQuestion[], durationSeconds: number, topic: string, difficulty: string) => void;
  selectAnswer: (questionIndex: number, option: string) => void;
  submitQuiz: () => void;
  tick: () => void;
  reset: () => void;
  generateAnalysis: () => Promise<void>;
}

const calculateScore = (questions: QuizQuestion[], answers: Record<number, string>) =>
  questions.reduce((total, question, index) => {
    return total + (answers[index] === question.correctAnswer ? 1 : 0);
  }, 0);

export const useQuizStore = create<QuizState>((set, get) => ({
  questions: [],
  answers: {},
  submitted: false,
  score: 0,
  timeLeft: null,
  duration: null,

  analysis: null,
  isAnalyzing: false,
  analysisError: null,
  currentTopic: null,
  currentDifficulty: null,

  setQuestions: (questions, durationSeconds, topic, difficulty) =>
    set({
      questions,
      answers: {},
      submitted: false,
      score: 0,
      timeLeft: durationSeconds,
      duration: durationSeconds,
      currentTopic: topic,
      currentDifficulty: difficulty,
      analysis: null,
      isAnalyzing: false,
      analysisError: null
    }),
  selectAnswer: (questionIndex, option) =>
    set((state) => ({
      answers: { ...state.answers, [questionIndex]: option },
    })),
  submitQuiz: () => {
    const state = get();
    const score = calculateScore(state.questions, state.answers);
    set({ submitted: true, score, timeLeft: null });
  },
  tick: () => {
    const { timeLeft, submitted, submitQuiz } = get();
    if (submitted || timeLeft === null) return;

    if (timeLeft <= 1) {
      submitQuiz();
    } else {
      set({ timeLeft: timeLeft - 1 });
    }
  },
  reset: () => set({
    questions: [],
    answers: {},
    submitted: false,
    score: 0,
    timeLeft: null,
    duration: null,
    analysis: null,
    isAnalyzing: false,
    analysisError: null,
    currentTopic: null,
    currentDifficulty: null
  }),
  generateAnalysis: async () => {
    const { questions, answers, currentTopic, currentDifficulty, analysis, isAnalyzing } = get();

    if (analysis || isAnalyzing || questions.length === 0) return;

    set({ isAnalyzing: true, analysisError: null });

    try {
      const userAnswers = questions.map((_, index) => answers[index] ?? null);

      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/quiz/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: currentTopic || 'General Knowledge',
          difficulty: currentDifficulty || 'medium',
          questions,
          userAnswers,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate analysis');
      }

      const data = await response.json();
      set({ analysis: data, isAnalyzing: false });
    } catch (error) {
      set({
        isAnalyzing: false,
        analysisError: error instanceof Error ? error.message : 'Failed to analyze quiz'
      });
    }
  }
}));
