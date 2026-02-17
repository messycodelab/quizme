import { motion } from 'framer-motion';
import { Calendar, CheckSquare, Target, Trophy, ArrowRight } from 'lucide-react';
import type { StudyPlan as StudyPlanType } from '../types/quiz';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

interface StudyPlanProps {
    plan: StudyPlanType;
}

export const StudyPlan = ({ plan }: StudyPlanProps) => {
    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-2 text-center max-w-2xl mx-auto"
            >
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                    Your Personalized Study Plan
                </h2>
                <p className="text-slate-500">{plan.overview}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Daily Plan - Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="border-none shadow-lg overflow-hidden">
                        <CardHeader className="bg-slate-50 border-b border-slate-100">
                            <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-indigo-500" />
                                Action Plan
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Accordion type="single" collapsible className="w-full">
                                {plan.dailyPlan.map((day, index) => (
                                    <AccordionItem key={day.day} value={`day-${day.day}`} className="border-slate-100">
                                        <AccordionTrigger className="px-6 py-4 hover:bg-slate-50/50 hover:no-underline">
                                            <div className="flex items-center gap-4 text-left">
                                                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600">
                                                    <span className="text-[10px] uppercase font-bold tracking-wider">Day</span>
                                                    <span className="text-lg font-black">{day.day}</span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-800">{day.focus}</p>
                                                    <p className="text-xs text-slate-500 font-medium">Est. {day.estimatedTimeMinutes} mins</p>
                                                </div>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="px-6 pb-6 pt-2 bg-slate-50/30">
                                            <ul className="space-y-3">
                                                {day.tasks.map((task, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                                                        <CheckSquare className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                                                        {task}
                                                    </li>
                                                ))}
                                            </ul>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar - Strategy & Targets */}
                <div className="space-y-6">
                    {/* Strategy */}
                    <Card className="border-none shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
                                <Target className="w-4 h-4 text-slate-500" />
                                Revision Strategy
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {plan.revisionStrategy.map((strategy, i) => (
                                    <li key={i} className="text-sm text-slate-600 flex gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                                        {strategy}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Success Criteria */}
                    <Card className="border-none shadow-lg bg-gradient-to-br from-indigo-600 to-violet-700 text-white">
                        <CardHeader>
                            <CardTitle className="text-base font-bold flex items-center gap-2 text-white/90">
                                <Trophy className="w-4 h-4" />
                                Success Criteria
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {plan.completionCriteria.map((criteria, i) => (
                                    <li key={i} className="text-sm text-indigo-50 flex gap-2">
                                        <CheckSquare className="w-4 h-4 mt-0.5 opacity-80 shrink-0" />
                                        {criteria}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Next Actions */}
                    <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 pl-1">Next Steps</p>
                        {plan.nextActions.map((action, i) => (
                            <div key={i} className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-3 text-sm font-medium text-slate-700">
                                <ArrowRight className="w-4 h-4 text-indigo-500" />
                                {action}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
