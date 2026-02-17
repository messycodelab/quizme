import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Difficulty } from '../types/quiz';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { LayoutGrid, BookOpen, Timer, Zap, Sparkles, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';

const formSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(3, 'Select a topic to continue')
    .max(120, 'Keep topics under 120 characters'),
  numQuestions: z
    .coerce.number({ invalid_type_error: 'Enter a number' })
    .int('Use whole numbers only')
    .min(5, 'Minimum of 5 questions')
    .max(50, 'Maximum of 50 questions'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
  timeLimit: z
    .coerce.number()
    .min(30, 'Minimum 30 seconds')
    .max(1800, 'Maximum 30 minutes'),
});

export type QuizParametersFormValues = z.infer<typeof formSchema>;

interface QuizParametersFormProps {
  onSubmit: (values: QuizParametersFormValues) => void;
  isSubmitting: boolean;
}

const difficultyOptions: { label: string; value: Difficulty }[] = [
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
];

const constitutionTopics = [
  'Fundamental Rights',
  'Directive Principles of State Policy',
  'Fundamental Duties',
  'Union Parliament Structure',
  'Supreme Court and Judiciary',
  'Centre-State Relations',
  'Emergency Provisions',
  'Schedules of the Constitution',
  'Amendment Procedure (Article 368)',
  'Panchayati Raj Institutions',
];

export const QuizParametersForm = ({ onSubmit, isSubmitting }: QuizParametersFormProps) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<QuizParametersFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
      numQuestions: 5,
      difficulty: 'medium',
      timeLimit: 300, // 5 minutes default
    },
  });

  const numQuestions = watch('numQuestions');
  const timeLimit = watch('timeLimit');

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m ${secs > 0 ? `${secs}s` : ''}`;
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="shadow-2xl border-none bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden ring-1 ring-slate-900/5">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="p-8 space-y-8">
              {/* Topic Selection */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <LayoutGrid className="w-4 h-4" />
                  </div>
                  <Label className="text-sm font-bold text-slate-700">Select Topic</Label>
                </div>
                <Select
                  onValueChange={(value: string) => setValue('topic', value, { shouldValidate: true })}
                >
                  <SelectTrigger className={cn(
                    errors.topic && "border-destructive ring-destructive/20",
                    "h-12 rounded-xl bg-slate-50 border-slate-200 shadow-sm text-sm font-medium text-slate-900 px-4 focus:ring-2 focus:ring-indigo-500/20 transition-all hover:bg-slate-100/80"
                  )}>
                    <SelectValue placeholder="Choose a subject..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                    {constitutionTopics.map((topic) => (
                      <SelectItem key={topic} value={topic} className="rounded-lg text-sm font-medium focus:bg-indigo-50 focus:text-indigo-700 cursor-pointer my-1">
                        {topic}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.topic && (
                  <p className="text-xs font-semibold text-destructive ml-1">{errors.topic.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-8">
                {/* Questions Slider */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <Label className="text-sm font-bold text-slate-700">Questions</Label>
                    </div>
                    <span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md text-xs font-bold border border-slate-200">
                      {numQuestions ?? 5}
                    </span>
                  </div>
                  <div className="pt-2 px-1">
                    <input
                      type="range"
                      min={5}
                      max={50}
                      value={numQuestions ?? 5}
                      onChange={(event) =>
                        setValue('numQuestions', Number(event.target.value), { shouldValidate: true })
                      }
                      className="w-full h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-indigo-600"
                    />
                    <div className="flex justify-between mt-2 text-[10px] font-medium text-slate-400">
                      <span>5</span>
                      <span>50</span>
                    </div>
                  </div>
                </div>

                {/* Time Limit Slider */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                        <Timer className="w-4 h-4" />
                      </div>
                      <Label className="text-sm font-bold text-slate-700">Duration</Label>
                    </div>
                    <span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md text-xs font-bold border border-slate-200">
                      {formatTime(timeLimit ?? 300)}
                    </span>
                  </div>
                  <div className="pt-2 px-1">
                    <input
                      type="range"
                      min={30}
                      max={1800}
                      step={30}
                      value={timeLimit ?? 300}
                      onChange={(event) =>
                        setValue('timeLimit', Number(event.target.value), { shouldValidate: true })
                      }
                      className="w-full h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-indigo-600"
                    />
                    <div className="flex justify-between mt-2 text-[10px] font-medium text-slate-400">
                      <span>30s</span>
                      <span>30m</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Difficulty Level */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Zap className="w-4 h-4" />
                  </div>
                  <Label className="text-sm font-bold text-slate-700">Difficulty</Label>
                </div>
                <div className="flex p-1 bg-slate-100/80 rounded-xl">
                  {difficultyOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setValue('difficulty', option.value, { shouldValidate: true })}
                      className={cn(
                        "flex-1 px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200",
                        watch('difficulty') === option.value
                          ? "bg-white text-indigo-600 shadow-sm ring-1 ring-slate-900/5"
                          : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-base font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98] group"
                >
                  <span className="flex items-center gap-2">
                    {isSubmitting ? 'Creating...' : 'Start Quiz'}
                    {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />}
                  </span>
                </Button>
              </div>
            </CardContent>
          </form>
        </Card>
      </motion.div>

      {/* Features Footer - Subtle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap items-center justify-center gap-6 md:gap-10 pb-8"
      >
        <div className="flex items-center gap-2 text-slate-500/80">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="text-xs font-semibold">AI Generated</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500/80">
          <TrendingUp className="w-3.5 h-3.5" />
          <span className="text-xs font-semibold">Smart Difficulty</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500/80">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="text-xs font-semibold">Instant Feedback</span>
        </div>
      </motion.div>
    </div>
  );
};
