import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface ErrorBannerProps {
  message: string;
}

import { motion } from "framer-motion";

export const ErrorBanner = ({ message }: ErrorBannerProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="max-w-md mx-auto mb-6"
  >
    <Alert variant="destructive" className="border-2 shadow-lg shadow-destructive/10 bg-destructive/5">
      <AlertCircle className="h-5 w-5" />
      <AlertTitle className="font-black tracking-tight">System Error</AlertTitle>
      <AlertDescription className="font-medium opacity-90">{message}</AlertDescription>
    </Alert>
  </motion.div>
);
