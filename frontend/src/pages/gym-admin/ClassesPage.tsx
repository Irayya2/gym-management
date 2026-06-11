import { useState } from 'react';
import { Badge, Button, Modal, Input, Select } from '@/components/ui';
import { Plus, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

interface ClassData {
  time: string;
  name: string;
  trainer: string;
  spots: string;
  color: string;
}

const defaultClasses: Record<string, ClassData[]> = {
  Monday: [
    { time: '6:00 AM', name: 'Morning Yoga', trainer: 'Maya J.', spots: '18/25', color: 'bg-emerald-500/10 border-green-500/30 text-green-600' },
    { time: '8:00 AM', name: 'HIIT Blast', trainer: 'Chris H.', spots: '30/30', color: 'bg-red-500/10 border-red-500/30 text-red-600' },
    { time: '5:00 PM', name: 'Boxing', trainer: 'James P.', spots: '12/15', color: 'bg-blue-500/10 border-blue-500/30 text-blue-600' },
    { time: '7:00 PM', name: 'Spin Class', trainer: 'Nina R.', spots: '16/20', color: 'bg-accent-500/10 border-accent-500/30 text-accent-600' },
  ],
  Tuesday: [
    { time: '7:00 AM', name: 'Pilates', trainer: 'Maya J.', spots: '14/20', color: 'bg-emerald-500/10 border-green-500/30 text-green-600' },
    { time: '9:00 AM', name: 'CrossFit', trainer: 'Chris H.', spots: '22/25', color: 'bg-primary-500/10 border-primary-500/30 text-primary-600' },
    { time: '6:00 PM', name: 'Kickboxing', trainer: 'James P.', spots: '10/15', color: 'bg-blue-500/10 border-blue-500/30 text-blue-600' },
  ],
  Wednesday: [
    { time: '6:00 AM', name: 'Morning Yoga', trainer: 'Maya J.', spots: '20/25', color: 'bg-emerald-500/10 border-green-500/30 text-green-600' },
    { time: '10:00 AM', name: 'Zumba', trainer: 'Nina R.', spots: '18/25', color: 'bg-accent-500/10 border-accent-500/30 text-accent-600' },
    { time: '5:00 PM', name: 'HIIT Blast', trainer: 'Chris H.', spots: '28/30', color: 'bg-red-500/10 border-red-500/30 text-red-600' },
  ],
  Thursday: [
    { time: '7:00 AM', name: 'Pilates', trainer: 'Maya J.', spots: '16/20', color: 'bg-emerald-500/10 border-green-500/30 text-green-600' },
    { time: '6:00 PM', name: 'Boxing', trainer: 'James P.', spots: '14/15', color: 'bg-blue-500/10 border-blue-500/30 text-blue-600' },
    { time: '8:00 PM', name: 'Spin Class', trainer: 'Nina R.', spots: '19/20', color: 'bg-accent-500/10 border-accent-500/30 text-accent-600' },
  ],
  Friday: [
    { time: '6:00 AM', name: 'CrossFit', trainer: 'Chris H.', spots: '20/25', color: 'bg-primary-500/10 border-primary-500/30 text-primary-600' },
    { time: '11:00 AM', name: 'Yoga Flow', trainer: 'Maya J.', spots: '15/25', color: 'bg-emerald-500/10 border-green-500/30 text-green-600' },
    { time: '5:00 PM', name: 'Kickboxing', trainer: 'James P.', spots: '8/15', color: 'bg-blue-500/10 border-blue-500/30 text-blue-600' },
  ],
  Saturday: [
    { time: '8:00 AM', name: 'Weekend HIIT', trainer: 'Chris H.', spots: '25/30', color: 'bg-red-500/10 border-red-500/30 text-red-600' },
    { time: '10:00 AM', name: 'Yoga', trainer: 'Maya J.', spots: '22/25', color: 'bg-emerald-500/10 border-green-500/30 text-green-600' },
  ],
  Sunday: [
    { time: '9:00 AM', name: 'Recovery Yoga', trainer: 'Maya J.', spots: '12/25', color: 'bg-emerald-500/10 border-green-500/30 text-green-600' },
  ],
};

const weekDates = [
  'March 3 - 9, 2026',
  'March 10 - 16, 2026',
  'March 17 - 23, 2026',
  'March 24 - 30, 2026'
];

export default function ClassesPage() {
  const [classes, setClasses] = useState<Record<string, ClassData[]>>(defaultClasses);
  const [weekIdx, setWeekIdx] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Form State
  const [className, setClassName] = useState('');
  const [classTime, setClassTime] = useState('');
  const [classTrainer, setClassTrainer] = useState('');
  const [classDay, setClassDay] = useState('Monday');
  const [classSpots, setClassSpots] = useState('20');
  const [classType, setClassType] = useState('Yoga');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handlePrevWeek = () => setWeekIdx(prev => Math.max(0, prev - 1));
  const handleNextWeek = () => setWeekIdx(prev => Math.min(weekDates.length - 1, prev + 1));

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!className || !classTime || !classTrainer) return;

    let colorStr = 'bg-accent-500/10 border-accent-500/30 text-accent-600';
    if (classType === 'Yoga') colorStr = 'bg-emerald-500/10 border-green-500/30 text-green-600';
    if (classType === 'HIIT') colorStr = 'bg-red-500/10 border-red-500/30 text-red-600';
    if (classType === 'Combat') colorStr = 'bg-blue-500/10 border-blue-500/30 text-blue-600';
    if (classType === 'CrossFit') colorStr = 'bg-primary-500/10 border-primary-500/30 text-primary-600';

    const newClass: ClassData = {
      name: className,
      time: classTime,
      trainer: classTrainer,
      spots: `0/${classSpots}`,
      color: colorStr,
    };

    setClasses(prev => {
      const newSchedule = { ...prev };
      if (!newSchedule[classDay]) newSchedule[classDay] = [];
      newSchedule[classDay] = [...newSchedule[classDay], newClass].sort((a, b) => {
        // Simple sort by time logic assuming standard format, could be complex so we'll just put it at end for demo
        return 0; 
      });
      return newSchedule;
    });

    setAddOpen(false);
    setClassName('');
    setClassTime('');
    setClassTrainer('');
    showToast(`Added ${className} to ${classDay}`);
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Class Schedule</h1><p className="text-sm text-[var(--text-secondary)]">Weekly class calendar and management</p></div>
        <Button className="gap-2" onClick={() => setAddOpen(true)}><Plus size={16} /> Add Class</Button>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl animate-fade-in border bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
          <CheckCircle size={18} />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={handlePrevWeek} disabled={weekIdx === 0} className="p-2 rounded-lg hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"><ChevronLeft size={18} /></button>
          <h3 className="font-semibold text-[var(--text-primary)] w-44 text-center">{weekDates[weekIdx]}</h3>
          <button onClick={handleNextWeek} disabled={weekIdx === weekDates.length - 1} className="p-2 rounded-lg hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"><ChevronRight size={18} /></button>
        </div>
        <div className="flex gap-2">
          {[
            { c: 'bg-emerald-500', l: 'Yoga' }, { c: 'bg-red-500', l: 'HIIT' },
            { c: 'bg-blue-500', l: 'Combat' }, { c: 'bg-accent-500', l: 'Cardio' },
            { c: 'bg-primary-500', l: 'CrossFit' }
          ].map(x => (
            <div key={x.l} className="flex items-center gap-1.5 text-xs text-[var(--text-tertiary)]">
              <div className={`w-2.5 h-2.5 rounded-full ${x.c}`} />{x.l}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 overflow-x-auto">
        {days.map(day => (
          <div key={day}>
            <div className="text-center mb-2">
              <p className="text-sm font-semibold text-[var(--text-primary)]">{day.slice(0, 3)}</p>
            </div>
            <div className="space-y-2 min-h-[300px]">
              {(classes[day] || []).map((cls, i) => (
                <div key={i} className={`rounded-lg border p-2.5 ${cls.color} cursor-pointer hover:scale-[1.02] transition-transform`}>
                  <p className="text-xs font-bold">{cls.name}</p>
                  <p className="text-[10px] opacity-75">{cls.time}</p>
                  <p className="text-[10px] opacity-75">{cls.trainer}</p>
                  <Badge variant={cls.spots === cls.spots.split('/')[1] + '/' + cls.spots.split('/')[1] ? 'danger' : 'default'} className={`mt-1 text-[10px] ${cls.spots.split('/')[0] === cls.spots.split('/')[1] ? 'bg-red-500 text-white border-transparent' : ''}`}>
                    {cls.spots === cls.spots.split('/')[1] + '/' + cls.spots.split('/')[1] ? 'Full' : cls.spots}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Class" size="md">
        <form className="space-y-4" onSubmit={handleAddClass}>
          <Input label="Class Name" placeholder="e.g. Morning Yoga" id="class-name" value={className} onChange={e => setClassName(e.target.value)} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Time" placeholder="e.g. 6:00 AM" id="class-time" value={classTime} onChange={e => setClassTime(e.target.value)} required />
            <Input label="Trainer" placeholder="e.g. Maya J." id="class-trainer" value={classTrainer} onChange={e => setClassTrainer(e.target.value)} required />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Select label="Day" value={classDay} onChange={e => setClassDay(e.target.value)} options={days.map(d => ({ value: d, label: d }))} />
            <Input label="Total Spots" type="number" placeholder="25" id="class-spots" value={classSpots} onChange={e => setClassSpots(e.target.value)} required />
          </div>

          <Select label="Class Category (Color Theme)" value={classType} onChange={e => setClassType(e.target.value)} options={[
            { value: 'Yoga', label: 'Yoga / Pilates (Green)' },
            { value: 'HIIT', label: 'HIIT (Red)' },
            { value: 'Combat', label: 'Combat / Boxing (Blue)' },
            { value: 'Cardio', label: 'Cardio / Zumba (Orange)' },
            { value: 'CrossFit', label: 'CrossFit (Primary/Cyan)' },
          ]} />

          <div className="flex gap-2 pt-2 border-t border-[var(--border-color)]">
            <Button type="submit" className="flex-1" disabled={!className || !classTime || !classTrainer}>Add to Schedule</Button>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
