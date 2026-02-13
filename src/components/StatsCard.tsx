"use client"

import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Activity, CheckCircle, Award, Target, Trophy } from 'lucide-react';

interface StatsProps {
    total: number;
    completed: number;
    percentage: number;
}

export function StatsCard({ total, completed, percentage }: StatsProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-8">

            {/* Total Goal Card */}
            <Card className="rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all bg-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Target size={80} className="text-indigo-600 transform rotate-12 translate-x-4 -translate-y-4" />
                </div>
                <CardContent className="p-5 flex flex-col justify-between h-full relative z-10">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Weekly Goal</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-1">{total}</h3>
                        </div>
                        <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600 shrink-0">
                            <Target size={20} />
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 font-medium">workouts planned</p>
                </CardContent>
            </Card>

            {/* Completed Card */}
            <Card className="rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all bg-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Trophy size={80} className="text-emerald-600 transform rotate-12 translate-x-4 -translate-y-4" />
                </div>
                <CardContent className="p-5 flex flex-col justify-between h-full relative z-10">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Completed</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-1">{completed}</h3>
                        </div>
                        <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600 shrink-0">
                            <CheckCircle size={20} />
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 font-medium">workouts done</p>
                </CardContent>
            </Card>

            {/* Progress Card */}
            <Card className="rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all bg-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Award size={80} className="text-amber-500 transform rotate-12 translate-x-4 -translate-y-4" />
                </div>
                <CardContent className="p-5 flex flex-col justify-between h-full relative z-10">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Overall Progress</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-1">{percentage}%</h3>
                        </div>
                        <div className="bg-amber-50 p-2 rounded-lg text-amber-600 shrink-0">
                            <Award size={20} />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Progress
                            value={percentage}
                            className="h-2 bg-slate-100 [&>[data-slot=progress-indicator]]:bg-amber-500 [&>[data-slot=progress-indicator]]:transition-all [&>[data-slot=progress-indicator]]:duration-1000"
                        />
                        <p className="text-[10px] text-slate-400 font-medium text-right">{percentage === 100 ? "Great job!" : "Keep going!"}</p>
                    </div>
                </CardContent>
            </Card>

        </div>
    );
}
