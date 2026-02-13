"use client"

import { useWorkouts } from '@/hooks/useWorkouts';
import { AddWorkoutModal } from '@/components/AddWorkoutModal';
import { StatsCard } from '@/components/StatsCard';
import { WorkoutCard } from '@/components/WorkoutCard';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { DayOfWeek } from '@/types';

const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function Home() {
  const { workouts, addWorkout, removeWorkout, toggleCompletion, resetWeek, getDayWorkouts, stats, loading } = useWorkouts();

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }) as DayOfWeek;
  const todaysWorkouts = getDayWorkouts(today);
  const currentDayName = DAYS.includes(today) ? today : 'Monday';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 overflow-x-hidden">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm backdrop-blur-sm bg-white/80">
        <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-indigo-200 shadow-md">
              W
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight hidden sm:block">Workout<span className="text-indigo-600">Planner</span></h1>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-slate-500 hover:text-red-600 hover:bg-red-50 border-slate-200"
              onClick={resetWeek}
              title="Reset Weekly Progress"
            >
              <RotateCcw size={14} className="mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Reset</span>
            </Button>
            <AddWorkoutModal onAdd={addWorkout} />
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-4 py-6">

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

            {/* Left Column: Dashboard Overview (Takes 4 cols on desktop) */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">

              {/* Stats Section */}
              <section>
                <div className="flex items-center justify-between mb-3 px-1">
                  <h2 className="text-base font-semibold text-slate-700 uppercase tracking-wider">Weekly Overview</h2>
                </div>
                <StatsCard total={stats.total} completed={stats.completed} percentage={stats.percentage} />
              </section>

              {/* Today's Section */}
              <section>
                <div className="flex items-center justify-between mb-3 px-1">
                  <h2 className="text-base font-semibold text-slate-700 uppercase tracking-wider">Today ({currentDayName})</h2>
                  <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                    {todaysWorkouts.filter(w => w.completed).length}/{todaysWorkouts.length} Done
                  </span>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-1 min-h-[150px]">
                  {todaysWorkouts.length > 0 ? (
                    <div className="grid gap-2 p-2">
                      {todaysWorkouts.map((workout) => (
                        <WorkoutCard
                          key={workout.id}
                          workout={workout}
                          onComplete={toggleCompletion}
                          onDelete={removeWorkout}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                      <div className="h-10 w-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-300 mb-2">
                        <span className="text-xl">😴</span>
                      </div>
                      <p className="text-slate-500 text-sm font-medium">No workouts today</p>
                      <p className="text-slate-400 text-xs mt-1">Enjoy your rest day!</p>
                    </div>
                  )}
                </div>
              </section>
            </div>

            {/* Right Column: Weekly Schedule (Takes 8 cols on desktop) */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-4 px-1">
                <h2 className="text-base font-semibold text-slate-700 uppercase tracking-wider">Weekly Schedule</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {DAYS.map((day) => {
                  const dayWorkouts = getDayWorkouts(day);
                  const isToday = day === currentDayName;
                  const isCompleted = dayWorkouts.length > 0 && dayWorkouts.every(w => w.completed);

                  return (
                    <div key={day} className={`
                      flex flex-col rounded-2xl border transition-all duration-300
                      ${isToday
                        ? 'bg-white border-indigo-200 shadow-md ring-1 ring-indigo-100'
                        : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm'
                      }
                    `}>
                      {/* Day Header */}
                      <div className={`p-3 border-b flex items-center justify-between ${isToday ? 'bg-indigo-50/50 border-indigo-100' : 'bg-slate-50/50 border-slate-50'}`}>
                        <div className="flex items-center gap-2">
                          <h3 className={`font-semibold text-sm ${isToday ? 'text-indigo-700' : 'text-slate-600'}`}>{day}</h3>
                          {isToday && <span className="text-[10px] font-bold bg-indigo-600 text-white px-1.5 py-0.5 rounded">TODAY</span>}
                        </div>
                        {isCompleted && (
                          <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-100 flex items-center gap-1">
                            ALL DONE
                          </span>
                        )}
                      </div>

                      {/* Workouts List */}
                      <div className="p-2 min-h-[140px] flex flex-col gap-2">
                        {dayWorkouts.length > 0 ? (
                          dayWorkouts.map((workout) => (
                            <WorkoutCard
                              key={workout.id}
                              workout={workout}
                              onComplete={toggleCompletion}
                              onDelete={removeWorkout}
                              compact={true}
                            />
                          ))
                        ) : (
                          <div className="flex-1 flex flex-col items-center justify-center text-slate-300 py-4 opacity-50">
                            <span className="text-xs italic bg-slate-50 px-3 py-1 rounded-full">Rest Day</span>
                          </div>
                        )}
                      </div>

                      {/* Footer / Add hint */}
                      <div className="p-2 pt-0">
                        {/* Placeholder for potential quick-add later */}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}
