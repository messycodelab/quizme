import { env } from '../config/env';
import { openai } from '../lib/openaiClient';
import {
  GenerateQuizInput,
  quizResponseSchema,
  QuizResponse,
} from '../validation/quizSchemas';

const SYSTEM_PROMPT = `You are a quiz generation agent. You strictly follow instructions on structure and counts.`;

const buildUserPrompt = ({ topic, difficulty, numQuestions }: GenerateQuizInput) => `Generate a ${difficulty} level quiz on the topic "${topic}".
The quiz must contain exactly ${numQuestions} multiple-choice questions.
Each question must include: question text, four options, one correct answer, and a short explanation.
Return ONLY valid minified JSON using this schema:
{
  "questions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": "string",
      "explanation": "string"
    }
  ]
}`;

const buildMockQuiz = ({ topic, difficulty, numQuestions }: GenerateQuizInput): QuizResponse => {
  const optionsPool = ['Option A', 'Option B', 'Option C', 'Option D'];
  const questions = Array.from({ length: numQuestions }, (_, index) => ({
    question: `Sample ${difficulty} question ${index + 1} on ${topic}?`,
    options: optionsPool.map((label, optionIndex) => `${label} for Q${index + 1}`) as [
      string,
      string,
      string,
      string
    ],
    correctAnswer: optionsPool[0],
    explanation: 'This is a mock explanation used when the OpenAI agent is not configured.'
  }));

  return { questions };
};

export const generateQuiz = async (
  input: GenerateQuizInput
): Promise<QuizResponse> => {
  if (env.MOCK_OPENAI || env.NODE_ENV === 'test') {
    return buildMockQuiz(input);
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(input) },
      ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error('Quiz generator returned an empty response.');
    }

    const parsed = JSON.parse(content);
    return quizResponseSchema.parse(parsed);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown quiz generation failure';
    throw new Error(`Quiz generation failed: ${errorMessage}`);
  }
};
