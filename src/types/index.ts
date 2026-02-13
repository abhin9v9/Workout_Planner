export type WorkoutCategory = 'Strength' | 'Cardio' | 'Mobility' | 'Custom';
export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface Workout {
    id: string;
    name: string;
    category: WorkoutCategory;
    day: DayOfWeek;
    duration: number; // minutes
    completed: boolean;
}

export interface WeeklyStats {
    total: number;
    completed: number;
    percentage: number;
}
