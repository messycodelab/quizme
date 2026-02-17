import type {
  GenerateQuizPayload,
  QuizResponsePayload,
} from '../types/quiz';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

const withBaseUrl = (path: string) => `${API_BASE_URL}${path}`;

export const quizApi = {
  async generateQuiz(payload: GenerateQuizPayload): Promise<QuizResponsePayload> {
    const response = await fetch(withBaseUrl('/api/quiz/generate'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message ?? 'Unable to generate quiz');
    }

    return response.json();
  },
};
