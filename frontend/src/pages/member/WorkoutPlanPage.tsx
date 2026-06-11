import { useState } from 'react';
import { Card, Badge, Button, Modal, Input } from '@/components/ui';
import { Dumbbell, Clock, Flame, CheckCircle, Circle, ClipboardList, Trophy } from 'lucide-react';

const todayWorkout = {
  name: 'Upper Body Strength',
  trainer: 'Chris H.',
  duration: '45 min',
  exercises: [
    { name: 'Bench Press', sets: '4×10', weight: '60 kg', rest: '90s' },
    { name: 'Overhead Press', sets: '3×12', weight: '30 kg', rest: '60s' },
    { name: 'Dumbbell Rows', sets: '4×10', weight: '25 kg', rest: '60s' },
    { name: 'Lateral Raises', sets: '3×15', weight: '10 kg', rest: '45s' },
    { name: 'Bicep Curls', sets: '3×12', weight: '15 kg', rest: '45s' },
    { name: 'Tricep Pushdowns', sets: '3×15', weight: '20 kg', rest: '45s' },
  ],
};

const weekPlan = [
  { day: 'Mon', type: 'Upper Body', done: true },
  { day: 'Tue', type: 'Cardio', done: true },
  { day: 'Wed', type: 'Legs', done: true },
  { day: 'Thu', type: 'Rest', done: true },
  { day: 'Fri', type: 'Full Body', done: false, today: true },
  { day: 'Sat', type: 'HIIT', done: false },
  { day: 'Sun', type: 'Rest', done: false },
];

const workoutHistory = [
  { date: 'Thu, Mar 19', type: 'Rest Day', duration: '—', calories: 0, exercises: 0 },
  { date: 'Wed, Mar 18', type: 'Legs', duration: '50 min', calories: 380, exercises: 6 },
  { date: 'Tue, Mar 17', type: 'Cardio', duration: '30 min', calories: 280, exercises: 4 },
  { date: 'Mon, Mar 16', type: 'Upper Body', duration: '45 min', calories: 320, exercises: 6 },
  { date: 'Sun, Mar 15', type: 'Rest Day', duration: '—', calories: 0, exercises: 0 },
];

export default function WorkoutPlanPage() {
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [logOpen, setLogOpen] = useState(false);
  const [logExerciseIndex, setLogExerciseIndex] = useState(0);

  const toggleExercise = (index: number) => {
    setCompletedExercises(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const openLogModal = (index: number) => {
    setLogExerciseIndex(index);
    setLogOpen(true);
  };

  const progress = todayWorkout.exercises.length > 0
    ? Math.round((completedExercises.length / todayWorkout.exercises.length) * 100)
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Workout Plan</h1>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-32 h-2.5 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-sm font-medium text-[var(--text-secondary)]">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Week Overview */}
      <div className="grid grid-cols-7 gap-2">
        {weekPlan.map(d => (
          <Card key={d.day} className={`text-center py-3 px-2 ${d.today ? 'border-primary-500 ring-1 ring-primary-500/20' : ''}`}>
            <p className="text-xs font-semibold text-[var(--text-tertiary)]">{d.day}</p>
            <p className={`text-sm font-medium mt-1 ${d.today ? 'text-primary-500' : 'text-[var(--text-primary)]'}`}>{d.type}</p>
            {d.done && <Badge variant="success" className="mt-1 text-[10px]">Done</Badge>}
            {d.today && <Badge variant="warning" className="mt-1 text-[10px]">Today</Badge>}
          </Card>
        ))}
      </div>

      {/* Today's Workout */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">{todayWorkout.name}</h3>
            <p className="text-sm text-[var(--text-tertiary)]">Assigned by {todayWorkout.trainer}</p>
          </div>
          <div className="flex gap-3">
            <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)]"><Clock size={14} />{todayWorkout.duration}</div>
            <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)]"><Flame size={14} />~350 cal</div>
          </div>
        </div>

        <div className="space-y-2">
          {todayWorkout.exercises.map((ex, i) => {
            const done = completedExercises.includes(i);
            return (
              <div key={i} className={`flex items-center gap-4 p-3 rounded-lg transition-all cursor-pointer
                ${done ? 'bg-emerald-500/5 border border-green-500/20' : 'bg-[var(--bg-secondary)] hover:bg-[var(--hover-bg)]'}`}
                onClick={() => toggleExercise(i)}>
                <button className="shrink-0 cursor-pointer" onClick={e => { e.stopPropagation(); toggleExercise(i); }}>
                  {done
                    ? <CheckCircle size={22} className="text-emerald-500" />
                    : <Circle size={22} className="text-[var(--text-tertiary)]" />
                  }
                </button>
                <div className={`w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white text-sm font-bold ${done ? 'opacity-50' : ''}`}>{i + 1}</div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${done ? 'line-through text-[var(--text-tertiary)]' : 'text-[var(--text-primary)]'}`}>{ex.name}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">Rest: {ex.rest}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[var(--text-primary)]">{ex.sets}</p>
                  <p className="text-xs text-primary-500">{ex.weight}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={e => { e.stopPropagation(); openLogModal(i); }} className="shrink-0">
                  <ClipboardList size={16} />
                </Button>
              </div>
            );
          })}
        </div>

        {/* Completion Summary */}
        {completedExercises.length === todayWorkout.exercises.length && (
          <div className="mt-4 p-4 bg-gradient-to-r from-green-500/10 to-accent-500/10 rounded-xl border border-green-500/20 flex items-center gap-3">
            <Trophy size={24} className="text-amber-500" />
            <div>
              <p className="font-semibold text-[var(--text-primary)]">Workout Complete! 🎉</p>
              <p className="text-sm text-[var(--text-secondary)]">Great job finishing all {todayWorkout.exercises.length} exercises.</p>
            </div>
          </div>
        )}
      </Card>

      {/* Workout History */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Recent Workout History</h3>
        <div className="space-y-2">
          {workoutHistory.map((w, i) => (
            <div key={i} className="flex items-center justify-between py-3 px-4 bg-[var(--bg-secondary)] rounded-lg">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${w.type === 'Rest Day' ? 'bg-[var(--bg-tertiary)]' : 'bg-primary-500/10'}`}>
                  <Dumbbell size={18} className={w.type === 'Rest Day' ? 'text-[var(--text-tertiary)]' : 'text-primary-500'} />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{w.date}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{w.type}</p>
                </div>
              </div>
              {w.type !== 'Rest Day' ? (
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-[var(--text-secondary)]">{w.duration}</span>
                  <span className="text-primary-500">{w.calories} cal</span>
                  <Badge variant="success">{w.exercises} exercises</Badge>
                </div>
              ) : (
                <Badge variant="default">Rest</Badge>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Log Workout Modal */}
      <Modal isOpen={logOpen} onClose={() => setLogOpen(false)} title={`Log: ${todayWorkout.exercises[logExerciseIndex]?.name ?? ''}`} size="md">
        <form className="space-y-4" onSubmit={e => { e.preventDefault(); setLogOpen(false); if (!completedExercises.includes(logExerciseIndex)) toggleExercise(logExerciseIndex); }}>
          <p className="text-sm text-[var(--text-secondary)]">Record your actual performance for this exercise.</p>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Sets" placeholder="4" type="number" id="log-sets" />
            <Input label="Reps" placeholder="10" type="number" id="log-reps" />
            <Input label="Weight (kg)" placeholder="60" type="number" id="log-weight" />
          </div>
          <Input label="Notes (optional)" placeholder="Felt strong today..." id="log-notes" />
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1 gap-2"><CheckCircle size={16} /> Save & Complete</Button>
            <Button variant="outline" onClick={() => setLogOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
