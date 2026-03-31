import { Badge, Button } from '@/components/ui';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const classes: Record<string, { time: string; name: string; trainer: string; spots: string; color: string }[]> = {
  Monday: [
    { time: '6:00 AM', name: 'Morning Yoga', trainer: 'Maya J.', spots: '18/25', color: 'bg-green-500/10 border-green-500/30 text-green-600' },
    { time: '8:00 AM', name: 'HIIT Blast', trainer: 'Chris H.', spots: '30/30', color: 'bg-red-500/10 border-red-500/30 text-red-600' },
    { time: '5:00 PM', name: 'Boxing', trainer: 'James P.', spots: '12/15', color: 'bg-blue-500/10 border-blue-500/30 text-blue-600' },
    { time: '7:00 PM', name: 'Spin Class', trainer: 'Nina R.', spots: '16/20', color: 'bg-accent-500/10 border-accent-500/30 text-accent-600' },
  ],
  Tuesday: [
    { time: '7:00 AM', name: 'Pilates', trainer: 'Maya J.', spots: '14/20', color: 'bg-green-500/10 border-green-500/30 text-green-600' },
    { time: '9:00 AM', name: 'CrossFit', trainer: 'Chris H.', spots: '22/25', color: 'bg-primary-500/10 border-primary-500/30 text-primary-600' },
    { time: '6:00 PM', name: 'Kickboxing', trainer: 'James P.', spots: '10/15', color: 'bg-blue-500/10 border-blue-500/30 text-blue-600' },
  ],
  Wednesday: [
    { time: '6:00 AM', name: 'Morning Yoga', trainer: 'Maya J.', spots: '20/25', color: 'bg-green-500/10 border-green-500/30 text-green-600' },
    { time: '10:00 AM', name: 'Zumba', trainer: 'Nina R.', spots: '18/25', color: 'bg-accent-500/10 border-accent-500/30 text-accent-600' },
    { time: '5:00 PM', name: 'HIIT Blast', trainer: 'Chris H.', spots: '28/30', color: 'bg-red-500/10 border-red-500/30 text-red-600' },
  ],
  Thursday: [
    { time: '7:00 AM', name: 'Pilates', trainer: 'Maya J.', spots: '16/20', color: 'bg-green-500/10 border-green-500/30 text-green-600' },
    { time: '6:00 PM', name: 'Boxing', trainer: 'James P.', spots: '14/15', color: 'bg-blue-500/10 border-blue-500/30 text-blue-600' },
    { time: '8:00 PM', name: 'Spin Class', trainer: 'Nina R.', spots: '19/20', color: 'bg-accent-500/10 border-accent-500/30 text-accent-600' },
  ],
  Friday: [
    { time: '6:00 AM', name: 'CrossFit', trainer: 'Chris H.', spots: '20/25', color: 'bg-primary-500/10 border-primary-500/30 text-primary-600' },
    { time: '11:00 AM', name: 'Yoga Flow', trainer: 'Maya J.', spots: '15/25', color: 'bg-green-500/10 border-green-500/30 text-green-600' },
    { time: '5:00 PM', name: 'Kickboxing', trainer: 'James P.', spots: '8/15', color: 'bg-blue-500/10 border-blue-500/30 text-blue-600' },
  ],
  Saturday: [
    { time: '8:00 AM', name: 'Weekend HIIT', trainer: 'Chris H.', spots: '25/30', color: 'bg-red-500/10 border-red-500/30 text-red-600' },
    { time: '10:00 AM', name: 'Yoga', trainer: 'Maya J.', spots: '22/25', color: 'bg-green-500/10 border-green-500/30 text-green-600' },
  ],
  Sunday: [
    { time: '9:00 AM', name: 'Recovery Yoga', trainer: 'Maya J.', spots: '12/25', color: 'bg-green-500/10 border-green-500/30 text-green-600' },
  ],
};

export default function ClassesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Class Schedule</h1><p className="text-sm text-[var(--text-secondary)]">Weekly class calendar and management</p></div>
        <Button className="gap-2"><Plus size={16} /> Add Class</Button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] cursor-pointer"><ChevronLeft size={18} /></button>
          <h3 className="font-semibold text-[var(--text-primary)]">March 10 - 16, 2026</h3>
          <button className="p-2 rounded-lg hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] cursor-pointer"><ChevronRight size={18} /></button>
        </div>
        <div className="flex gap-2">
          {[
            { c: 'bg-green-500', l: 'Yoga' }, { c: 'bg-red-500', l: 'HIIT' },
            { c: 'bg-blue-500', l: 'Combat' }, { c: 'bg-accent-500', l: 'Cardio' },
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
                  <Badge variant={cls.spots.startsWith(cls.spots.split('/')[1]) ? 'danger' : 'default'} className="mt-1 text-[10px]">{cls.spots}</Badge>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
