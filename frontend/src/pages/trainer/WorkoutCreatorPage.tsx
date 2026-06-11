import { useState } from 'react';
import { Card, Button, Input, Badge, Modal } from '@/components/ui';
import { Plus, Trash2, Copy, Dumbbell, CheckCircle, Search } from 'lucide-react';

interface WorkoutPlan {
  id: number;
  name: string;
  exercises: number;
  duration: string;
  assignedTo: string;
  level: string;
}

const defaultPlans = [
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
  const [plans, setPlans] = useState<WorkoutPlan[]>(defaultPlans);
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [toast, setToast] = useState('');
  
  // Form State
  const [planName, setPlanName] = useState('');
  const [duration, setDuration] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [level, setLevel] = useState('Beginner');
  const [selectedExercises, setSelectedExercises] = useState<string[]>([]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planName || selectedExercises.length === 0) return;

    const newPlan: WorkoutPlan = {
      id: Date.now(),
      name: planName,
      exercises: selectedExercises.length,
      duration: duration || '45 min',
      assignedTo: assignedTo || 'Unassigned',
      level: level,
    };

    setPlans([newPlan, ...plans]);
    setCreateOpen(false);
    
    // Reset form
    setPlanName('');
    setDuration('');
    setAssignedTo('');
    setLevel('Beginner');
    setSelectedExercises([]);
    
    showToast(`Created workout plan: ${newPlan.name}`);
  };

  const handleCopy = (plan: WorkoutPlan) => {
    const copiedPlan = {
      ...plan,
      id: Date.now(),
      name: `${plan.name} (Copy)`,
    };
    setPlans([copiedPlan, ...plans]);
    showToast(`Duplicated: ${plan.name}`);
  };

  const handleDelete = () => {
    if (deleteConfirm === null) return;
    const planName = plans.find(p => p.id === deleteConfirm)?.name;
    setPlans(plans.filter(p => p.id !== deleteConfirm));
    setDeleteConfirm(null);
    showToast(`Deleted plan: ${planName}`);
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Workout Plan Creator</h1>
          <p className="text-sm text-[var(--text-secondary)]">Create and manage workout routines</p>
        </div>
        <Button className="gap-2" onClick={() => setCreateOpen(true)}><Plus size={16} /> Create Plan</Button>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl animate-fade-in border bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
          <CheckCircle size={18} />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Existing Plans */}
      {plans.length === 0 ? (
        <Card className="text-center py-12">
          <div className="flex justify-center mb-4"><Dumbbell size={48} className="text-[var(--border-color)]" /></div>
          <p className="text-lg font-medium text-[var(--text-primary)]">No workout plans</p>
          <p className="text-sm text-[var(--text-secondary)] mt-1 mb-6">Create your first workout plan to get started.</p>
          <Button onClick={() => setCreateOpen(true)}>Create Plan</Button>
        </Card>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {plans.map(plan => (
            <Card key={plan.id} hover>
              <div className="flex items-center justify-between mb-3">
                <Badge variant={plan.level === 'Beginner' ? 'success' : plan.level === 'Intermediate' ? 'warning' : 'danger'}>{plan.level}</Badge>
                <div className="flex gap-1">
                  <button onClick={() => handleCopy(plan)} className="p-1 rounded hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] cursor-pointer transition-colors" title="Duplicate">
                    <Copy size={14} />
                  </button>
                  <button onClick={() => setDeleteConfirm(plan.id)} className="p-1 rounded hover:bg-red-500/10 hover:text-red-500 text-[var(--text-tertiary)] cursor-pointer transition-colors" title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-[var(--text-primary)]">{plan.name}</h3>
              <p className="text-sm text-[var(--text-tertiary)] mt-1">{plan.exercises} exercises · {plan.duration}</p>
              <p className="text-xs text-primary-500 mt-2">Assigned to: {plan.assignedTo}</p>
            </Card>
          ))}
        </div>
      )}

      {/* Exercise Library */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-[var(--text-primary)] flex items-center gap-2">
            <Dumbbell size={18} className="text-primary-500" /> Exercise Library
          </h3>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
            <input type="text" placeholder="Search exercises..." className="pl-8 py-1.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-primary-500" />
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {exerciseLibrary.map(ex => (
            <div key={ex.name} className="bg-[var(--bg-secondary)] rounded-lg p-3 border border-transparent hover:border-primary-500/30 hover:bg-primary-500/5 cursor-pointer transition-colors">
              <p className="text-sm font-medium text-[var(--text-primary)]">{ex.name}</p>
              <div className="flex justify-between items-center mt-1">
                <div className="flex gap-2">
                  <Badge variant="info">{ex.muscle}</Badge>
                </div>
                <span className="text-xs text-[var(--text-tertiary)]">{ex.equipment}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Create Modal */}
      {createOpen && (
        <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Create Workout Plan" size="lg">
          <form className="space-y-4" onSubmit={handleCreate}>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Plan Name *" value={planName} onChange={e => setPlanName(e.target.value)} placeholder="e.g. Full Body Split" id="wp-name" />
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[var(--text-secondary)]">Difficulty Level</label>
                <select value={level} onChange={e => setLevel(e.target.value)} className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-primary-500">
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Input label="Duration" value={duration} onChange={e => setDuration(e.target.value)} placeholder="e.g. 45 min" id="wp-duration" />
              <Input label="Assign To Member" value={assignedTo} onChange={e => setAssignedTo(e.target.value)} placeholder="e.g. John Doe" id="wp-assign" />
            </div>
            
            <div className="pt-2">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-[var(--text-secondary)]">Select Exercises *</label>
                <span className="text-xs text-primary-500 font-medium">{selectedExercises.length} selected</span>
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1 bg-[var(--bg-secondary)]/50 rounded-lg border border-[var(--border-color)]">
                {exerciseLibrary.map(ex => {
                  const isSelected = selectedExercises.includes(ex.name);
                  return (
                    <label key={ex.name} className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors border ${isSelected ? 'bg-primary-500/10 border-primary-500/30' : 'bg-[var(--bg-card)] border-transparent hover:border-[var(--border-color)]'}`}>
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 accent-primary-500 rounded border-[var(--border-color)]" 
                        checked={isSelected} 
                        onChange={() => setSelectedExercises(prev => prev.includes(ex.name) ? prev.filter(e => e !== ex.name) : [...prev, ex.name])} 
                      />
                      <div className="flex-1">
                        <span className={`text-sm block ${isSelected ? 'text-primary-500 font-medium' : 'text-[var(--text-primary)]'}`}>{ex.name}</span>
                        <span className="text-xs text-[var(--text-tertiary)]">{ex.muscle}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="flex gap-2 pt-4 border-t border-[var(--border-color)]">
              <Button type="submit" className="flex-1" disabled={!planName || selectedExercises.length === 0}>
                Create Plan
              </Button>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm !== null && (
        <Modal isOpen={deleteConfirm !== null} onClose={() => setDeleteConfirm(null)} title="Delete Plan" size="sm">
          <div className="space-y-4">
            <p className="text-[var(--text-primary)]">Are you sure you want to delete the plan <strong>{plans.find(p => p.id === deleteConfirm)?.name}</strong>?</p>
            <p className="text-sm text-[var(--text-tertiary)]">This action cannot be undone.</p>
            <div className="flex gap-2 pt-2">
              <Button variant="danger" className="flex-1" onClick={handleDelete}>Delete Plan</Button>
              <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
