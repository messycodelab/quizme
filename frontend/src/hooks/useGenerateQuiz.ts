import { useMutation } from '@tanstack/react-query';
import { quizApi } from '../lib/api';
import type {
  GenerateQuizPayload,
  QuizResponsePayload,
} from '../types/quiz';

export const useGenerateQuiz = () =>
  useMutation<QuizResponsePayload, Error, GenerateQuizPayload>({
    mutationFn: quizApi.generateQuiz,
  });
