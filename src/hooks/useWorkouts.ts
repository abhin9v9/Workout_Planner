import { useState, useEffect } from 'react';
import { loadWorkouts, saveWorkouts, clearWorkouts } from '@/lib/storage';
import { Workout } from '@/types';

export const useWorkouts = () => {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);

    // Load initial data
    useEffect(() => {
        const data = loadWorkouts();
        setWorkouts(data);
        setLoading(false);
    }, []);

    // Sync to local storage
    useEffect(() => {
        if (!loading) {
            saveWorkouts(workouts);
        }
    }, [workouts, loading]);

    const addWorkout = (workout: Workout) => {
        setWorkouts((prev) => [...prev, workout]);
    };

    const removeWorkout = (id: string) => {
        setWorkouts((prev) => prev.filter((w) => w.id !== id));
    };

    const toggleCompletion = (id: string) => {
        setWorkouts((prev) =>
            prev.map((w) =>
                w.id === id ? { ...w, completed: !w.completed } : w
            )
        );
    };

    const resetWeek = () => {
        if (confirm('Are you sure you want to delete all workouts?')) {
            setWorkouts([]);
            clearWorkouts();
        }
    };

    const getDayWorkouts = (day: string) => {
        return workouts.filter((w) => w.day === day);
    };

    const stats = {
        total: workouts.length,
        completed: workouts.filter((w) => w.completed).length,
        percentage: workouts.length > 0
            ? Math.round((workouts.filter((w) => w.completed).length / workouts.length) * 100)
            : 0,
    };

    return {
        workouts,
        addWorkout,
        removeWorkout,
        toggleCompletion,
        resetWeek,
        getDayWorkouts,
        stats,
        loading,
    };
};
