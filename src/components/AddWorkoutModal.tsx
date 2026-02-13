"use client"

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Workout, WorkoutCategory, DayOfWeek } from '@/types';

interface AddWorkoutModalProps {
    onAdd: (workout: Workout) => void;
}

const CATEGORIES: WorkoutCategory[] = ['Strength', 'Cardio', 'Mobility', 'Custom'];
const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function AddWorkoutModal({ onAdd }: AddWorkoutModalProps) {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');
    const [category, setCategory] = useState<WorkoutCategory>('Strength');
    const [day, setDay] = useState<DayOfWeek>('Monday');
    const [duration, setDuration] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !duration) return;

        const newWorkout: Workout = {
            id: crypto.randomUUID(),
            name,
            category,
            day,
            duration: parseInt(duration),
            completed: false,
        };

        onAdd(newWorkout);
        setOpen(false);
        resetForm();
    };

    const resetForm = () => {
        setName('');
        setCategory('Strength');
        setDay('Monday');
        setDuration('');
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md transition-all px-4">
                    <Plus size={18} /> <span className="hidden xs:inline">Add Workout</span><span className="inline xs:hidden">Add</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-slate-800">Add New Workout</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name" className="text-slate-600">Workout Name</Label>
                        <Input
                            id="name"
                            placeholder="e.g. Upper Body Power"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="rounded-xl border-slate-200 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label className="text-slate-600">Category</Label>
                            <Select value={category} onValueChange={(v) => setCategory(v as WorkoutCategory)}>
                                <SelectTrigger className="rounded-xl border-slate-200">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                    {CATEGORIES.map((cat) => (
                                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label className="text-slate-600">Day</Label>
                            <Select value={day} onValueChange={(v) => setDay(v as DayOfWeek)}>
                                <SelectTrigger className="rounded-xl border-slate-200">
                                    <SelectValue placeholder="Select day" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl">
                                    {DAYS.map((d) => (
                                        <SelectItem key={d} value={d}>{d}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="duration" className="text-slate-600">Duration (min)</Label>
                        <Input
                            id="duration"
                            type="number"
                            placeholder="45"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            className="rounded-xl border-slate-200 focus:ring-indigo-500"
                            min="1"
                            required
                        />
                    </div>

                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={resetForm}>
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button type="submit" className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white">
                            Save Workout
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
