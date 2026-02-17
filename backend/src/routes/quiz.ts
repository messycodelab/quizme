import { Router } from 'express';
import { ZodError } from 'zod';
import { generateQuiz } from '../services/quizGenerator';
import { generateQuizAnalysis } from '../services/quizAnalyzer';
import { generateQuizSchema, analyzeQuizSchema } from '../validation/quizSchemas';

export const quizRouter = Router();

quizRouter.post('/generate', async (req, res, next) => {
  try {
    const payload = generateQuizSchema.parse(req.body);
    const quiz = await generateQuiz(payload);
    res.json(quiz);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        message: 'Invalid quiz request payload',
        issues: error.issues,
      });
    }
    next(error);
  }
});

quizRouter.post('/analyze', async (req, res, next) => {
  try {
    const payload = analyzeQuizSchema.parse(req.body);
    const analysis = await generateQuizAnalysis(payload);
    res.json(analysis);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        message: 'Invalid analysis request payload',
        issues: error.issues,
      });
    }
    next(error);
  }
});
