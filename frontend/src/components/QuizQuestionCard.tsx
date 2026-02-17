import { cn } from '@/lib/utils';
import type { QuizQuestion } from '../types/quiz';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface QuizQuestionCardProps {
  question: QuizQuestion;
  index: number;
  selectedOption?: string;
  disabled?: boolean;
  showFeedback?: boolean;
  onSelect: (option: string) => void;
}

export const QuizQuestionCard = ({
  question,
  index,
  selectedOption,
  disabled,
  showFeedback,
  onSelect,
}: QuizQuestionCardProps) => (
  <Card className="mb-6 overflow-hidden shadow-lg border-primary/5 hover:border-primary/20 transition-colors duration-500">
    <CardHeader className="bg-primary/5 border-b">
      <CardTitle className="text-xl font-black tracking-tight flex items-start gap-4">
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm shrink-0">
          {index + 1}
        </span>
        <span className="leading-tight">{question.question}</span>
      </CardTitle>
    </CardHeader>
    <CardContent className="pt-8 space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {question.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrect = showFeedback && option === question.correctAnswer;
          const isIncorrectSelection = showFeedback && isSelected && !isCorrect;

          return (
            <motion.div
              key={option}
              whileHover={!disabled ? { x: 4 } : {}}
              whileTap={!disabled ? { scale: 0.98 } : {}}
            >
              <Button
                variant={isSelected ? "default" : "outline"}
                disabled={disabled}
                className={cn(
                  "w-full h-auto py-5 px-6 justify-start text-left whitespace-normal text-md font-bold transition-all duration-300 rounded-xl border-2",
                  isSelected && !showFeedback && "ring-4 ring-primary/20 bg-primary text-primary-foreground",
                  isCorrect && "bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-500/20",
                  isIncorrectSelection && "bg-destructive hover:bg-destructive/90 text-white border-destructive shadow-lg shadow-destructive/20"
                )}
                onClick={() => onSelect(option)}
              >
                <div className="flex items-center w-full gap-3">
                  <span className={cn(
                    "flex items-center justify-center w-6 h-6 rounded-full border-2 text-xs shrink-0",
                    isSelected ? "border-current" : "border-muted-foreground/30 text-muted-foreground"
                  )}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isCorrect && <CheckCircle2 className="w-6 h-6 ml-2" />}
                  {isIncorrectSelection && <XCircle className="w-6 h-6 ml-2" />}
                </div>
              </Button>
            </motion.div>
          );
        })}
      </div>
      {showFeedback && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-6 rounded-2xl bg-muted/50 text-sm border-2 border-primary/10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <p className="font-black uppercase tracking-widest text-[10px] text-primary mb-2">Explanation</p>
          <p className="text-foreground leading-relaxed font-medium">{question.explanation}</p>
        </motion.div>
      )}
    </CardContent>
  </Card>
);
