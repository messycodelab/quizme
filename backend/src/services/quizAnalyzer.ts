import { env } from '../config/env';
import { openai } from '../lib/openaiClient';
import {
    AnalyzeQuizInput,
    FullAnalysisResponse,
    fullAnalysisSchema,
} from '../validation/quizSchemas';

const SYSTEM_PROMPT = `You are an expert educational AI assistant. Your goal is to analyze quiz performance and provide a structured study plan.
You must output ONLY valid JSON.`;

const buildAnalysisPrompt = (input: AnalyzeQuizInput) => {
    const { topic, difficulty, questions, userAnswers } = input;

    const performanceContext = questions.map((q, i) => {
        const userAnswer = userAnswers[i];
        const isCorrect = userAnswer === q.correctAnswer;
        return `Q${i + 1}: ${q.question}
    - Correct Answer: ${q.correctAnswer}
    - User Answer: ${userAnswer || 'Skipped'}
    - Result: ${isCorrect ? 'CORRECT' : 'INCORRECT'}
    - Explanation: ${q.explanation}`;
    }).join('\n\n');

    return `Analyze this quiz performance on "${topic}" (${difficulty} level).

CONTEXT:
${performanceContext}

Generate a 2-part response:
1. "analysis": A detailed breakdown of performance, strengths, weaknesses, and error patterns.
2. "studyPlan": A structured study plan based on the weaknesses found.

REQUIRED JSON FORMAT:
{
  "analysis": {
    "summary": {
      "scorePercentage": number,
      "overallAssessment": "string"
    },
    "strengths": ["string"],
    "weakAreas": [
      {
        "concept": "string",
        "reason": "string"
      }
    ],
    "errorPatterns": ["string"],
    "recommendedFocus": ["string"]
  },
  "studyPlan": {
    "overview": "string",
    "dailyPlan": [
      {
        "day": number,
        "focus": "string",
        "tasks": ["string", "string"],
        "estimatedTimeMinutes": number
      }
    ],
    "revisionStrategy": ["string"],
    "completionCriteria": ["string"],
    "nextActions": ["string"]
  }
}`;
};

export const generateQuizAnalysis = async (
    input: AnalyzeQuizInput
): Promise<FullAnalysisResponse> => {
    // Mock response for testing or if OpenAI is disabled
    if (env.MOCK_OPENAI || env.NODE_ENV === 'test') {
        return {
            analysis: {
                summary: {
                    scorePercentage: 75,
                    overallAssessment: "Good understanding of basics, but struggled with advanced concepts.",
                },
                strengths: ["Basic definitions", "Core syntax"],
                weakAreas: [
                    { concept: "Advanced Hooks", reason: "Confused useMemo with useCallback" }
                ],
                errorPatterns: ["Rushing to answer", "Misreading negation questions"],
                recommendedFocus: ["React Hooks Deep Dive", "Performance Optimization"]
            },
            studyPlan: {
                overview: "A 3-day plan to master React Hooks.",
                dailyPlan: [
                    {
                        day: 1,
                        focus: "Review useState and useEffect",
                        tasks: ["Read docs", "Build a counter app"],
                        estimatedTimeMinutes: 45
                    },
                    {
                        day: 2,
                        focus: "Advanced Hooks",
                        tasks: ["Study useMemo", "Refactor context example"],
                        estimatedTimeMinutes: 60
                    }
                ],
                revisionStrategy: ["Build a small project", "Explain concepts to a friend"],
                completionCriteria: ["Score > 90% on next quiz"],
                nextActions: ["Take the advanced quiz"]
            }
        };
    }

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            response_format: { type: 'json_object' },
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: buildAnalysisPrompt(input) },
            ],
        });

        const content = completion.choices[0]?.message?.content;

        if (!content) {
            throw new Error('Analyzer returned an empty response.');
        }

        const parsed = JSON.parse(content);
        return fullAnalysisSchema.parse(parsed);
    } catch (error) {
        const errorMessage =
            error instanceof Error ? error.message : 'Unknown analysis failure';
        throw new Error(`Analysis generation failed: ${errorMessage}`);
    }
};
