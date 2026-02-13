import { Workout } from '@/types';

const STORAGE_KEY = 'workout-planner-data';

export const loadWorkouts = (): Workout[] => {
    if (typeof window === 'undefined') return [];
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to load workouts:', error);
        return [];
    }
};

export const saveWorkouts = (workouts: Workout[]) => {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
    } catch (error) {
        console.error('Failed to save workouts:', error);
    }
};

export const clearWorkouts = () => {
    if (typeof window === 'undefined') return;
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear workouts:', error);
    }
}
