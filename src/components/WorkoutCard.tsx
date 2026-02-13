"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, Trash2, Clock } from 'lucide-react';
import { Workout } from '@/types';
import { cn } from '@/lib/utils';

interface WorkoutCardProps {
    workout: Workout;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    compact?: boolean; // Added compact mode for weekly view
}

const CATEGORY_COLORS: Record<string, string> = {
    Strength: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    Cardio: 'bg-pink-100 text-pink-700 border-pink-200',
    Mobility: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Custom: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function WorkoutCard({ workout, onComplete, onDelete, compact = false }: WorkoutCardProps) {
    return (
        <Card
            className={cn(
                "rounded-xl transition-all duration-300 border shadow-sm hover:shadow-md relative overflow-hidden group",
                workout.completed ? "bg-slate-50 border-slate-200 opacity-80" : "bg-white border-slate-100 hover:border-indigo-200",
                compact ? "p-0" : ""
            )}
        >
            <div
                className={cn(
                    "absolute left-0 top-0 bottom-0 w-1 transition-colors",
                    workout.completed ? "bg-slate-300" : "bg-indigo-500"
                )}
            />

            <CardContent className={cn("flex items-center justify-between gap-3", compact ? "p-3 pl-4" : "p-4 pl-5")}>
                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                    {!compact && (
                        <div className="flex items-center gap-2 mb-1">
                            <span className={cn(
                                "text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border",
                                CATEGORY_COLORS[workout.category] || CATEGORY_COLORS.Custom
                            )}>
                                {workout.category}
                            </span>
                        </div>
                    )}

                    <h3 className={cn(
                        "font-semibold text-slate-800 truncate transition-all leading-tight",
                        workout.completed && "line-through text-slate-400",
                        compact ? "text-sm" : "text-base"
                    )}>
                        {workout.name}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        {compact && (
                            <span className={cn(
                                "w-2 h-2 rounded-full",
                                CATEGORY_COLORS[workout.category]?.replace('text-', 'bg-').split(' ')[0] || "bg-slate-400"
                            )} title={workout.category} />
                        )}
                        <div className="flex items-center gap-1">
                            <Clock size={10} />
                            <span>{workout.duration}m</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                    <Button
                        size="icon"
                        variant="ghost"
                        className={cn(
                            "rounded-full transition-all",
                            compact ? "h-7 w-7" : "h-9 w-9",
                            workout.completed
                                ? "text-green-600 bg-green-50 hover:bg-green-100"
                                : "text-slate-300 hover:text-green-600 hover:bg-green-50 border border-slate-100 hover:border-green-200"
                        )}
                        onClick={(e) => {
                            e.stopPropagation();
                            onComplete(workout.id);
                        }}
                        title={workout.completed ? "Mark incomplete" : "Complete workout"}
                    >
                        <Check size={compact ? 14 : 16} className={cn(workout.completed && "opacity-100")} />
                    </Button>

                    <Button
                        size="icon"
                        variant="ghost"
                        className={cn(
                            "rounded-full text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100",
                            compact ? "h-7 w-7" : "h-9 w-9"
                        )}
                        onClick={(e) => {
                            e.stopPropagation();
                            if (confirm('Delete this workout?')) onDelete(workout.id);
                        }}
                    >
                        <Trash2 size={compact ? 14 : 16} />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
