import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ErrorBanner } from '../components/ErrorBanner';
import { LoadingState } from '../components/LoadingState';
import {
  QuizParametersForm,
  QuizParametersFormValues,
} from '../components/QuizParametersForm';
import { QuizQuestionCard } from '../components/QuizQuestionCard';
import { useGenerateQuiz } from '../hooks/useGenerateQuiz';
import { useQuizStore } from '../store/quizStore';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export const QuizBuilderPage = () => {
  const navigate = useNavigate();
  const generateQuiz = useGenerateQuiz();
  const {
    questions,
    answers,
    setQuestions,
    selectAnswer,
    submitQuiz,
    reset,
    timeLeft,
    duration,
    tick,
    submitted
  } = useQuizStore();

  // Handle timer redirection and manual submission navigation
  useEffect(() => {
    if (submitted && questions.length > 0) {
      navigate('/results');
    }
  }, [submitted, questions.length, navigate]);

  // Timer interval
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0 || submitted) return;

    const interval = setInterval(() => {
      tick();
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, tick, submitted]);

  const handleSubmitParameters = (values: QuizParametersFormValues) => {
    reset();
    generateQuiz.mutate(values, {
      onSuccess: (data) => {
        setQuestions(data.questions, values.timeLimit, values.topic, values.difficulty);
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
    });
  };

  const handleSubmitAnswers = () => {
    submitQuiz();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const allQuestionsAnswered =
    questions.length > 0 && questions.every((_, index) => Boolean(answers[index]));

  const quizActive = questions.length > 0 && !generateQuiz.isPending;

  return (
    <div className="min-h-screen bg-slate-50/50 selection:bg-primary/10">
      {/* Sticky Timer Header */}
      <AnimatePresence>
        {quizActive && timeLeft !== null && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm"
          >
            <div className="container max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">Time Remaining</p>
                  <p className={cn(
                    "text-xl font-black tabular-nums tracking-tighter leading-none transition-colors",
                    timeLeft < 30 ? "text-destructive animate-pulse" : "text-slate-900"
                  )}>
                    {formatTime(timeLeft)}
                  </p>
                </div>
              </div>

              <div className="flex-1 max-w-xs mx-8 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200 shadow-inner">
                <motion.div
                  className={cn(
                    "h-full transition-colors duration-500",
                    (timeLeft / (duration || 1)) < 0.2 ? "bg-destructive" : "bg-primary"
                  )}
                  initial={{ width: "100%" }}
                  animate={{ width: `${(timeLeft / (duration || 300)) * 100}%` }}
                />
              </div>

              <Button
                variant="outline"
                size="sm"
                className="font-black uppercase tracking-widest text-[10px] h-9 border-2"
                onClick={handleSubmitAnswers}
              >
                Submit Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container max-w-6xl py-12 md:py-20 px-4 mx-auto">
        <header className="text-center mb-16">
          <motion.div
            animate={{
              opacity: quizActive ? 0.4 : 1,
              y: quizActive ? -20 : 0,
              scale: quizActive ? 0.9 : 1
            }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-4 text-slate-900">
              QuizMe
            </h1>
            {!quizActive && (
              <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto">
                Simple, intelligent quizzes generated by AI.
              </p>
            )}
          </motion.div>
        </header>

        <main className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {!quizActive ? (
              <motion.div
                key="setup"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-md mx-auto"
              >
                <QuizParametersForm
                  onSubmit={handleSubmitParameters}
                  isSubmitting={generateQuiz.isPending}
                />
                <AnimatePresence>
                  {generateQuiz.isError && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6"
                    >
                      <ErrorBanner message={generateQuiz.error?.message ?? 'Unable to generate quiz'} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : generateQuiz.isPending ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center p-20"
              >
                <LoadingState />
              </motion.div>
            ) : (
              <motion.div
                key="questions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto space-y-12"
              >
                <div className="space-y-10">
                  {questions.map((question, index) => (
                    <motion.div
                      key={question.question}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <QuizQuestionCard
                        index={index}
                        question={question}
                        selectedOption={answers[index]}
                        disabled={generateQuiz.isPending}
                        onSelect={(option) => selectAnswer(index, option)}
                      />
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pt-12 pb-32 flex flex-col items-center gap-6"
                >
                  <Button
                    size="lg"
                    className="w-full md:w-80 h-16 text-xl font-black shadow-2xl transition-all active:scale-95 rounded-2xl"
                    disabled={!allQuestionsAnswered}
                    onClick={handleSubmitAnswers}
                  >
                    Finish Challenge
                  </Button>
                  {!allQuestionsAnswered && (
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400">
                      Answer all questions to finish
                    </p>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
