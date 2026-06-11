import { StatCard, Card, Badge } from '@/components/ui';
import { Users, DollarSign, CalendarCheck, Dumbbell, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { getStoredUser } from '@/utils/auth';

const attendanceData = [
  { day: 'Mon', count: 145 }, { day: 'Tue', count: 165 }, { day: 'Wed', count: 132 },
  { day: 'Thu', count: 178 }, { day: 'Fri', count: 156 }, { day: 'Sat', count: 198 }, { day: 'Sun', count: 88 },
];

const revenueData = [
  { month: 'Oct', revenue: 1535500 }, { month: 'Nov', revenue: 1593600 }, { month: 'Dec', revenue: 1743000 },
  { month: 'Jan', revenue: 1867500 }, { month: 'Feb', revenue: 1975400 }, { month: 'Mar', revenue: 2041800 },
];

const classOccupancy = [
  { name: 'Yoga', capacity: 25, enrolled: 23 },
  { name: 'HIIT', capacity: 30, enrolled: 30 },
  { name: 'Spin', capacity: 20, enrolled: 18 },
  { name: 'Boxing', capacity: 15, enrolled: 14 },
  { name: 'Pilates', capacity: 20, enrolled: 16 },
];

export default function GymDashboard() {
  const user = getStoredUser();
  const firstName = (user?.name || 'Admin').split(' ')[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Gym Dashboard</h1>
        <p className="text-sm text-[var(--text-secondary)]">Welcome back, {firstName}! Here's your gym overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Members" value="342" change="+18 this month" changeType="positive" icon={<Users size={22} className="text-primary-500" />} iconBg="bg-primary-500/10" />
        <StatCard title="Monthly Revenue" value="₹20.42L" change="+3.4%" changeType="positive" icon={<DollarSign size={22} className="text-emerald-500" />} iconBg="bg-emerald-500/10" />
        <StatCard title="Today's Attendance" value="156" change="78% of daily avg" changeType="positive" icon={<CalendarCheck size={22} className="text-blue-500" />} iconBg="bg-blue-500/10" />
        <StatCard title="Active Classes" value="12" change="3 today" changeType="positive" icon={<Dumbbell size={22} className="text-accent-500" />} iconBg="bg-accent-500/10" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[var(--text-primary)]">Revenue Trend</h3>
            <div className="flex items-center gap-1 text-emerald-500 text-sm font-medium"><TrendingUp size={16} /> +12%</div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData}>
              <defs><linearGradient id="gymRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/><stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} tickFormatter={v => `₹${(v/100000).toFixed(1)}L`} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="revenue" stroke="#06b6d4" fillOpacity={1} fill="url(#gymRev)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Weekly Attendance</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="day" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Class Occupancy</h3>
        <div className="space-y-3">
          {classOccupancy.map(c => (
            <div key={c.name} className="flex items-center gap-4">
              <span className="text-sm font-medium text-[var(--text-primary)] w-20">{c.name}</span>
              <div className="flex-1 h-3 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${c.enrolled >= c.capacity ? 'bg-red-500' : c.enrolled >= c.capacity * 0.8 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${(c.enrolled / c.capacity) * 100}%` }} />
              </div>
              <span className="text-sm text-[var(--text-secondary)] w-16 text-right">{c.enrolled}/{c.capacity}</span>
              <Badge variant={c.enrolled >= c.capacity ? 'danger' : c.enrolled >= c.capacity * 0.8 ? 'warning' : 'success'}>
                {c.enrolled >= c.capacity ? 'Full' : 'Open'}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
