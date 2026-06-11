import { Card, Avatar, Badge } from '@/components/ui';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const members = [
  { name: 'Alex Thompson', plan: 'Weight Loss', progress: 72, weight: [82, 81, 80.5, 79.8, 79, 78.5], bodyFat: [18, 17.5, 17, 16.5, 15.8, 15.2] },
  { name: 'Jessica Lee', plan: 'Muscle Gain', progress: 58, weight: [55, 55.5, 56, 56.8, 57.2, 58], bodyFat: [22, 21.5, 21, 20.8, 20.5, 20] },
  { name: 'Ryan Murphy', plan: 'Endurance', progress: 85, weight: [75, 74.5, 74, 73.8, 73.5, 73], bodyFat: [16, 15.5, 15, 14.8, 14.5, 14] },
  { name: 'Sofia Garcia', plan: 'General Fitness', progress: 40, weight: [68, 67.5, 67, 67.2, 67, 66.5], bodyFat: [25, 24.5, 24, 23.8, 23.5, 23] },
];

export default function MemberProgressPage() {
  const [selected, setSelected] = useState(0);
  const member = members[selected];
  const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'];
  const weightData = member.weight.map((w, i) => ({ week: weeks[i], weight: w }));
  const fatData = member.bodyFat.map((f, i) => ({ week: weeks[i], fat: f }));

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Member Progress</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {members.map((m, i) => (
          <Card key={i} hover className={`cursor-pointer text-center ${selected === i ? 'border-primary-500 ring-1 ring-primary-500/20' : ''}`} onClick={() => setSelected(i)}>
            <Avatar name={m.name} size="md" className="mx-auto mb-2" />
            <p className="text-sm font-medium text-[var(--text-primary)]">{m.name}</p>
            <Badge variant="info" className="mt-1">{m.plan}</Badge>
            <div className="mt-2"><div className="w-full h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden"><div className="h-full bg-primary-500 rounded-full" style={{ width: `${m.progress}%` }} /></div><p className="text-xs text-[var(--text-tertiary)] mt-1">{m.progress}%</p></div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-[var(--text-primary)]">Weight Trend</h3><div className="flex items-center gap-1 text-emerald-500 text-sm"><TrendingDown size={16} /> {(member.weight[0] - member.weight[member.weight.length - 1]).toFixed(1)} kg</div></div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={weightData}><CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" /><XAxis dataKey="week" stroke="var(--text-tertiary)" fontSize={12} /><YAxis stroke="var(--text-tertiary)" fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} /><Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} /><Line type="monotone" dataKey="weight" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4' }} /></LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-[var(--text-primary)]">Body Fat %</h3><div className="flex items-center gap-1 text-emerald-500 text-sm"><TrendingDown size={16} /> {(member.bodyFat[0] - member.bodyFat[member.bodyFat.length - 1]).toFixed(1)}%</div></div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={fatData}><CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" /><XAxis dataKey="week" stroke="var(--text-tertiary)" fontSize={12} /><YAxis stroke="var(--text-tertiary)" fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} /><Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} /><Line type="monotone" dataKey="fat" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1' }} /></LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Body Metrics - {member.name}</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { l: 'Current Weight', v: `${member.weight[member.weight.length - 1]} kg`, icon: <TrendingDown size={16} className="text-emerald-500" /> },
            { l: 'Body Fat', v: `${member.bodyFat[member.bodyFat.length - 1]}%`, icon: <TrendingDown size={16} className="text-emerald-500" /> },
            { l: 'Progress', v: `${member.progress}%`, icon: <TrendingUp size={16} className="text-primary-500" /> },
            { l: 'Plan', v: member.plan, icon: null },
          ].map(m => (
            <div key={m.l} className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <p className="text-xs text-[var(--text-tertiary)]">{m.l}</p>
              <div className="flex items-center gap-2 mt-1"><p className="text-lg font-semibold text-[var(--text-primary)]">{m.v}</p>{m.icon}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
