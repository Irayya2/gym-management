import { Card } from '@/components/ui';
import { TrendingDown, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const weightData = [
  { week: 'W1', weight: 82 }, { week: 'W2', weight: 81.5 }, { week: 'W3', weight: 81 },
  { week: 'W4', weight: 80.5 }, { week: 'W5', weight: 80.2 }, { week: 'W6', weight: 79.8 },
  { week: 'W7', weight: 79.5 }, { week: 'W8', weight: 79 }, { week: 'W9', weight: 78.8 }, { week: 'W10', weight: 78.5 },
];

const bodyFatData = [
  { week: 'W1', fat: 18 }, { week: 'W2', fat: 17.8 }, { week: 'W3', fat: 17.5 },
  { week: 'W4', fat: 17.2 }, { week: 'W5', fat: 16.8 }, { week: 'W6', fat: 16.5 },
  { week: 'W7', fat: 16.2 }, { week: 'W8', fat: 15.8 }, { week: 'W9', fat: 15.5 }, { week: 'W10', fat: 15.2 },
];

const performanceData = [
  { exercise: 'Bench Press', start: 50, current: 60 },
  { exercise: 'Squat', start: 70, current: 95 },
  { exercise: 'Deadlift', start: 80, current: 110 },
  { exercise: 'Overhead Press', start: 25, current: 35 },
  { exercise: '5K Run', start: 32, current: 26 },
];

export default function ProgressPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Progress Tracking</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: 'Weight Lost', v: '3.5 kg', c: 'text-emerald-500' },
          { l: 'Body Fat Lost', v: '2.8%', c: 'text-emerald-500' },
          { l: 'Workouts Done', v: '48', c: 'text-primary-500' },
          { l: 'Streak', v: '12 days', c: 'text-amber-500' },
        ].map(s => (
          <Card key={s.l} className="text-center">
            <p className={`text-2xl font-bold ${s.c}`}>{s.v}</p>
            <p className="text-sm text-[var(--text-tertiary)]">{s.l}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[var(--text-primary)]">Weight Progress</h3>
            <div className="flex items-center gap-1 text-emerald-500 text-sm"><TrendingDown size={16} />-3.5 kg</div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={weightData}>
              <defs><linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/><stop offset="95%" stopColor="#22c55e" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="week" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="weight" stroke="#22c55e" fillOpacity={1} fill="url(#wGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[var(--text-primary)]">Body Fat %</h3>
            <div className="flex items-center gap-1 text-emerald-500 text-sm"><TrendingDown size={16} />-2.8%</div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={bodyFatData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="week" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Line type="monotone" dataKey="fat" stroke="#FFD700" strokeWidth={2} dot={{ fill: '#FFD700' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2"><Activity size={18} className="text-primary-500" /> Performance Gains</h3>
        <div className="space-y-4">
          {performanceData.map(p => (
            <div key={p.exercise}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-[var(--text-secondary)]">{p.exercise}</span>
                <span className="font-medium text-[var(--text-primary)]">{p.start} → {p.current} {p.exercise === '5K Run' ? 'min' : 'kg'}</span>
              </div>
              <div className="flex gap-1">
                <div className="h-3 bg-[var(--bg-tertiary)] rounded-full flex-1 overflow-hidden">
                  <div className="h-full bg-primary-500/40 rounded-full" style={{ width: `${(p.start / Math.max(p.start, p.current)) * 100}%` }} />
                </div>
                <div className="h-3 bg-[var(--bg-tertiary)] rounded-full flex-1 overflow-hidden">
                  <div className="h-full bg-primary-500 rounded-full" style={{ width: `${(p.current / Math.max(p.start, p.current)) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
