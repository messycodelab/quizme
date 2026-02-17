import { z } from 'zod';

export const difficultySchema = z.enum(['easy', 'medium', 'hard']);

export const generateQuizSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(3, 'Topic must be at least 3 characters long')
    .max(120, 'Topic must be shorter than 120 characters'),
  numQuestions: z
    .number({ invalid_type_error: 'numQuestions must be a number' })
    .int('numQuestions must be an integer')
    .min(1, 'Minimum of 1 question')
    .max(50, 'Maximum of 50 questions allowed by policy'),
  difficulty: difficultySchema.default('medium'),
});

export const quizQuestionSchema = z.object({
  question: z.string().min(1),
  options: z
    .array(z.string().min(1))
    .length(4, 'Each question must contain exactly four options'),
  correctAnswer: z.string().min(1),
  explanation: z.string().min(1),
});

export const quizResponseSchema = z.object({
  questions: z
    .array(quizQuestionSchema)
    .min(1, 'Quiz must include at least one question'),
});

export const quizAnalysisSchema = z.object({
  summary: z.object({
    scorePercentage: z.number(),
    overallAssessment: z.string(),
  }),
  strengths: z.array(z.string()),
  weakAreas: z.array(z.object({
    concept: z.string(),
    reason: z.string(),
  })),
  errorPatterns: z.array(z.string()),
  recommendedFocus: z.array(z.string()),
});

export const studyPlanSchema = z.object({
  overview: z.string(),
  dailyPlan: z.array(z.object({
    day: z.number(),
    focus: z.string(),
    tasks: z.array(z.string()),
    estimatedTimeMinutes: z.number(),
  })),
  revisionStrategy: z.array(z.string()),
  completionCriteria: z.array(z.string()),
  nextActions: z.array(z.string()),
});

export const fullAnalysisSchema = z.object({
  analysis: quizAnalysisSchema,
  studyPlan: studyPlanSchema,
});

export const analyzeQuizSchema = z.object({
  topic: z.string(),
  difficulty: difficultySchema,
  questions: z.array(quizQuestionSchema),
  userAnswers: z.array(z.string().nullable()), // index -> option string or null if unanswered
});

export type GenerateQuizInput = z.infer<typeof generateQuizSchema>;
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;
export type QuizResponse = z.infer<typeof quizResponseSchema>;
export type QuizAnalysis = z.infer<typeof quizAnalysisSchema>;
export type StudyPlan = z.infer<typeof studyPlanSchema>;
export type FullAnalysisResponse = z.infer<typeof fullAnalysisSchema>;
export type AnalyzeQuizInput = z.infer<typeof analyzeQuizSchema>;
