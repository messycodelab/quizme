import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuizQuestionCard } from '../components/QuizQuestionCard';
import { QuizSummary } from '../components/QuizSummary';
import { QuizAnalysis } from '../components/QuizAnalysis';
import { StudyPlan } from '../components/StudyPlan';
import { useQuizStore } from '../store/quizStore';
import { Button } from '@/components/ui/button';
import { RotateCcw, BrainCircuit, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const ResultsPage = () => {
  const navigate = useNavigate();
  const {
    questions,
    answers,
    submitted,
    score,
    reset,
    generateAnalysis,
    analysis,
    isAnalyzing,
    analysisError
  } = useQuizStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!submitted || questions.length === 0) {
      navigate('/', { replace: true });
    } else {
      generateAnalysis();
    }
  }, [submitted, questions.length, navigate, generateAnalysis]);

  if (!submitted || questions.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background">
      <div className="container max-w-6xl py-8 md:py-16 px-4 mx-auto">
        <header className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
              Quiz Results
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
              Great job! Here's how you performed on the quiz.
            </p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <aside className="lg:col-span-4 sticky top-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <QuizSummary total={questions.length} score={score} />

              <Button
                variant="outline"
                size="lg"
                className="w-full flex items-center justify-center gap-2 h-14 text-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95 border-2"
                onClick={() => {
                  reset();
                  navigate('/');
                }}
              >
                <RotateCcw className="w-5 h-5" />
                Build another quiz
              </Button>
            </motion.div>
          </aside>

          <main className="lg:col-span-8">
            <Tabs defaultValue="review" className="w-full">
              <TabsList className="w-full justify-start p-1 bg-slate-100/50 backdrop-blur-sm rounded-xl mb-8">
                <TabsTrigger value="review" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-300">
                  Review Answers
                </TabsTrigger>
                <TabsTrigger value="analysis" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-300">
                  AI Analysis
                </TabsTrigger>
                <TabsTrigger value="plan" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-300">
                  Study Plan
                </TabsTrigger>
              </TabsList>

              <TabsContent value="review" className="space-y-8">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-emerald-500 text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black tracking-tight">Review Your Answers</h2>
                  </div>

                  <div className="space-y-6">
                    {questions.map((question, index) => (
                      <motion.div
                        key={`result-${question.question}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <QuizQuestionCard
                          index={index}
                          question={question}
                          selectedOption={answers[index]}
                          disabled
                          showFeedback
                          onSelect={() => { }}
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="analysis">
                {isAnalyzing ? (
                  <div className="flex flex-col items-center justify-center py-20 space-y-4">
                    <Loader2 className="w-10 h-10 text-primary animate-spin" />
                    <p className="text-slate-500 font-medium animate-pulse">Analyzing your performance...</p>
                  </div>
                ) : analysis ? (
                  <QuizAnalysis analysis={analysis.analysis} />
                ) : (
                  <div className="text-center py-20">
                    <BrainCircuit className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">{analysisError || "Analysis not available"}</p>
                    <Button variant="link" onClick={() => generateAnalysis()}>Try Again</Button>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="plan">
                {isAnalyzing ? (
                  <div className="flex flex-col items-center justify-center py-20 space-y-4">
                    <Loader2 className="w-10 h-10 text-primary animate-spin" />
                    <p className="text-slate-500 font-medium animate-pulse">Generating study plan...</p>
                  </div>
                ) : analysis ? (
                  <StudyPlan plan={analysis.studyPlan} />
                ) : (
                  <div className="text-center py-20">
                    <BrainCircuit className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">{analysisError || "Study plan not available"}</p>
                    <Button variant="link" onClick={() => generateAnalysis()}>Try Again</Button>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </div>
  );
};
