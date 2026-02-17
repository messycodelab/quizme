import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Trophy, Target, Award } from "lucide-react";

interface QuizSummaryProps {
  total: number;
  score: number;
}

import { motion } from "framer-motion";

export const QuizSummary = ({ total, score }: QuizSummaryProps) => {
  const percentage = Math.round((score / total) * 100);

  let feedback = "Good effort! Review the explanations to improve.";
  let Icon = Target;
  let colorClass = "text-blue-500 bg-blue-500/10";

  if (percentage === 100) {
    feedback = "Perfect score! You're a Constitution expert!";
    Icon = Trophy;
    colorClass = "text-yellow-500 bg-yellow-500/10";
  } else if (percentage >= 70) {
    feedback = "Great job! You have a solid understanding.";
    Icon = Award;
    colorClass = "text-emerald-500 bg-emerald-500/10";
  }

  return (
    <Card className="w-full mb-8 overflow-hidden border-2 shadow-2xl relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary/50 to-primary" />
      <CardHeader className="bg-primary/5 pb-6 pt-8">
        <div className="flex items-center justify-between">
          <CardTitle className="text-3xl font-black tracking-tighter">Your Score</CardTitle>
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 12 }}
            className={cn("p-3 rounded-2xl shadow-inner", colorClass)}
          >
            <Icon className="w-10 h-10" />
          </motion.div>
        </div>
      </CardHeader>
      <CardContent className="pt-10 pb-8 space-y-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="relative"
          >
            <span className="text-7xl font-black text-primary tracking-tighter">
              {score}<span className="text-3xl text-muted-foreground/40 mx-1">/</span>{total}
            </span>
          </motion.div>
          <p className="text-xl font-bold max-w-[250px] leading-tight">{feedback}</p>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mastery Level</span>
            <span className="text-2xl font-black text-primary">{percentage}%</span>
          </div>
          <div className="h-4 bg-muted rounded-full overflow-hidden border-2 border-muted shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ delay: 0.6, duration: 1, ease: "circOut" }}
              className={cn(
                "h-full bg-primary relative",
                percentage >= 70 ? "bg-emerald-500" : percentage >= 40 ? "bg-primary" : "bg-destructive"
              )}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="bg-muted/30 p-5 rounded-2xl text-center border-2 border-transparent hover:border-muted-foreground/10 transition-colors">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Total Questions</p>
            <p className="text-3xl font-black">{total}</p>
          </div>
          <div className="bg-muted/30 p-5 rounded-2xl text-center border-2 border-transparent hover:border-muted-foreground/10 transition-colors">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Correct Hits</p>
            <p className="text-3xl font-black text-emerald-600">{score}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
