import { useState } from 'react';
import { Card, Button, Input, Badge, Modal } from '@/components/ui';
import { Plus, Trash2, Copy, Dumbbell } from 'lucide-react';

const existingPlans = [
  { id: 1, name: 'Beginner Full Body', exercises: 6, duration: '45 min', assignedTo: 'Alex Thompson', level: 'Beginner' },
  { id: 2, name: 'Advanced Strength', exercises: 8, duration: '60 min', assignedTo: 'Ryan Murphy', level: 'Advanced' },
  { id: 3, name: 'Weight Loss HIIT', exercises: 10, duration: '40 min', assignedTo: 'Jessica Lee', level: 'Intermediate' },
];

const exerciseLibrary = [
  { name: 'Bench Press', muscle: 'Chest', equipment: 'Barbell' },
  { name: 'Squat', muscle: 'Legs', equipment: 'Barbell' },
  { name: 'Deadlift', muscle: 'Back', equipment: 'Barbell' },
  { name: 'Overhead Press', muscle: 'Shoulders', equipment: 'Barbell' },
  { name: 'Pull-ups', muscle: 'Back', equipment: 'Bodyweight' },
  { name: 'Lunges', muscle: 'Legs', equipment: 'Dumbbells' },
  { name: 'Plank', muscle: 'Core', equipment: 'Bodyweight' },
  { name: 'Bicep Curls', muscle: 'Arms', equipment: 'Dumbbells' },
];

export default function WorkoutCreatorPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedExercises, setSelectedExercises] = useState<string[]>([]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Workout Plan Creator</h1><p className="text-sm text-[var(--text-secondary)]">Create and manage workout routines</p></div>
        <Button className="gap-2" onClick={() => setCreateOpen(true)}><Plus size={16} /> Create Plan</Button>
      </div>

      {/* Existing Plans */}
      <div className="grid md:grid-cols-3 gap-4">
        {existingPlans.map(plan => (
          <Card key={plan.id} hover>
            <div className="flex items-center justify-between mb-3">
              <Badge variant={plan.level === 'Beginner' ? 'success' : plan.level === 'Intermediate' ? 'warning' : 'danger'}>{plan.level}</Badge>
              <div className="flex gap-1">
                <button className="p-1 rounded hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] cursor-pointer"><Copy size={14} /></button>
                <button className="p-1 rounded hover:bg-[var(--hover-bg)] text-red-500 cursor-pointer"><Trash2 size={14} /></button>
              </div>
            </div>
            <h3 className="font-semibold text-[var(--text-primary)]">{plan.name}</h3>
            <p className="text-sm text-[var(--text-tertiary)] mt-1">{plan.exercises} exercises · {plan.duration}</p>
            <p className="text-xs text-primary-500 mt-2">Assigned to: {plan.assignedTo}</p>
          </Card>
        ))}
      </div>

      {/* Exercise Library */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2"><Dumbbell size={18} className="text-primary-500" /> Exercise Library</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {exerciseLibrary.map(ex => (
            <div key={ex.name} className="bg-[var(--bg-secondary)] rounded-lg p-3 hover:bg-[var(--hover-bg)] cursor-pointer transition-colors">
              <p className="text-sm font-medium text-[var(--text-primary)]">{ex.name}</p>
              <div className="flex gap-2 mt-1">
                <Badge variant="info">{ex.muscle}</Badge>
                <span className="text-xs text-[var(--text-tertiary)]">{ex.equipment}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Create Modal */}
      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Create Workout Plan" size="lg">
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Input label="Plan Name" placeholder="e.g. Beginner Full Body" id="wp-name" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Duration" placeholder="45 min" id="wp-duration" />
            <Input label="Assign To" placeholder="Member name" id="wp-assign" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Select Exercises</label>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {exerciseLibrary.map(ex => (
                <label key={ex.name} className="flex items-center gap-2 p-2 rounded-lg hover:bg-[var(--hover-bg)] cursor-pointer">
                  <input type="checkbox" className="accent-primary-500" checked={selectedExercises.includes(ex.name)} onChange={() => setSelectedExercises(prev => prev.includes(ex.name) ? prev.filter(e => e !== ex.name) : [...prev, ex.name])} />
                  <span className="text-sm text-[var(--text-primary)]">{ex.name}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">Create Plan</Button>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
