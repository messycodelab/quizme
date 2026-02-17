import { Loader2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const LoadingState = () => (
  <div className="flex flex-col items-center justify-center p-12 space-y-6">
    <div className="relative">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Sparkles className="w-6 h-6 text-primary" />
      </motion.div>
    </div>
    <div className="text-center space-y-2">
      <p className="text-2xl font-black tracking-tight text-primary">
        Crafting your quiz...
      </p>
      <p className="text-sm font-medium text-muted-foreground max-w-[200px] animate-pulse">
        Our AI is generating the perfect set of questions for you.
      </p>
    </div>
  </div>
);
