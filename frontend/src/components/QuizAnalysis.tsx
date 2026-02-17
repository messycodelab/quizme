import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, XCircle, Lightbulb } from 'lucide-react';
import type { QuizAnalysis as QuizAnalysisType } from '../types/quiz';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface QuizAnalysisProps {
    analysis: QuizAnalysisType;
}

export const QuizAnalysis = ({ analysis }: QuizAnalysisProps) => {
    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
                {/* Summary Card */}
                <Card className="border-none shadow-lg bg-white/50 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-yellow-500" />
                            Performance Insight
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-slate-600">
                                <span>Score Analysis</span>
                                <span>{analysis.summary.scorePercentage}%</span>
                            </div>
                            <Progress value={analysis.summary.scorePercentage} className="h-2" />
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            {analysis.summary.overallAssessment}
                        </p>
                    </CardContent>
                </Card>

                {/* Strengths Card */}
                <Card className="border-none shadow-lg bg-emerald-50/50 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-bold text-emerald-800 flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            Key Strengths
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {analysis.strengths.map((strength, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-emerald-700">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                    {strength}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Weak Areas */}
                <Card className="border-none shadow-lg bg-red-50/50 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-bold text-red-800 flex items-center gap-2">
                            <XCircle className="w-5 h-5 text-red-600" />
                            Areas for Improvement
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {analysis.weakAreas.map((area, index) => (
                                <div key={index} className="p-3 bg-white/60 rounded-lg space-y-1">
                                    <p className="font-semibold text-red-900 text-sm">{area.concept}</p>
                                    <p className="text-xs text-red-700">{area.reason}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Error Patterns & Focus */}
                <Card className="border-none shadow-lg bg-orange-50/50 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-bold text-orange-800 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-orange-600" />
                            Recommended Focus
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">Error Patterns</p>
                            <ul className="space-y-2">
                                {analysis.errorPatterns.map((pattern, index) => (
                                    <li key={index} className="text-sm text-orange-800 flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                                        {pattern}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">Study Topics</p>
                            <div className="flex flex-wrap gap-2">
                                {analysis.recommendedFocus.map((focus, index) => (
                                    <span key={index} className="text-xs font-medium px-2 py-1 bg-white/60 text-orange-700 rounded-md border border-orange-100">
                                        {focus}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
