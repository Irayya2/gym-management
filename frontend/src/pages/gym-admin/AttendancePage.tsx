import { useState } from 'react';
import { Card, Badge, Button, Input, Modal, Avatar, StatCard, DataTable } from '@/components/ui';
import { CalendarCheck, Users, Clock, TrendingUp, Search, UserPlus } from 'lucide-react';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// ── Mock Data ────────────────────────────────────────
const todayLog = [
  { id: 1, name: 'Alex Thompson', checkIn: '6:15 AM', checkOut: '7:45 AM', duration: '1h 30m', type: 'Gym' },
  { id: 2, name: 'Ryan Murphy', checkIn: '7:00 AM', checkOut: '8:30 AM', duration: '1h 30m', type: 'Gym' },
  { id: 3, name: 'Jessica Lee', checkIn: '8:00 AM', checkOut: '9:15 AM', duration: '1h 15m', type: 'Class' },
  { id: 4, name: 'Daniel Kim', checkIn: '9:30 AM', checkOut: '11:00 AM', duration: '1h 30m', type: 'Gym' },
  { id: 5, name: 'Olivia Martinez', checkIn: '10:00 AM', checkOut: '—', duration: 'In Progress', type: 'Gym' },
  { id: 6, name: 'Emma Wilson', checkIn: '11:15 AM', checkOut: '—', duration: 'In Progress', type: 'Class' },
];

const weeklyData = [
  { day: 'Mon', count: 145 }, { day: 'Tue', count: 165 }, { day: 'Wed', count: 132 },
  { day: 'Thu', count: 178 }, { day: 'Fri', count: 156 }, { day: 'Sat', count: 198 }, { day: 'Sun', count: 88 },
];

const monthlyTrend = [
  { date: 'Week 1', attendance: 820 }, { date: 'Week 2', attendance: 940 },
  { date: 'Week 3', attendance: 890 }, { date: 'Week 4', attendance: 1020 },
];

const peakHours = [
  { hour: '6AM', count: 45 }, { hour: '7AM', count: 78 }, { hour: '8AM', count: 92 },
  { hour: '9AM', count: 65 }, { hour: '10AM', count: 58 }, { hour: '11AM', count: 42 },
  { hour: '12PM', count: 38 }, { hour: '1PM', count: 30 }, { hour: '2PM', count: 25 },
  { hour: '3PM', count: 35 }, { hour: '4PM', count: 55 }, { hour: '5PM', count: 88 },
  { hour: '6PM', count: 95 }, { hour: '7PM', count: 72 }, { hour: '8PM', count: 48 },
];

export default function AttendancePage() {
  const [markOpen, setMarkOpen] = useState(false);

  const columns = [
    { key: 'name', header: 'Member', render: (item: Record<string, unknown>) => (
      <div className="flex items-center gap-3">
        <Avatar name={String(item.name)} size="sm" />
        <span className="font-medium">{String(item.name)}</span>
      </div>
    )},
    { key: 'checkIn', header: 'Check In', render: (item: Record<string, unknown>) => (
      <span className="text-emerald-500 font-medium">{String(item.checkIn)}</span>
    )},
    { key: 'checkOut', header: 'Check Out', render: (item: Record<string, unknown>) => (
      <span className={item.checkOut === '—' ? 'text-[var(--text-tertiary)]' : 'text-red-400'}>{String(item.checkOut)}</span>
    )},
    { key: 'duration', header: 'Duration', render: (item: Record<string, unknown>) => (
      <Badge variant={item.duration === 'In Progress' ? 'warning' : 'success'}>{String(item.duration)}</Badge>
    )},
    { key: 'type', header: 'Type', render: (item: Record<string, unknown>) => (
      <Badge variant={item.type === 'Class' ? 'info' : 'default'}>{String(item.type)}</Badge>
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Attendance Tracking</h1>
          <p className="text-sm text-[var(--text-secondary)]">Monitor gym check-ins and attendance patterns</p>
        </div>
        <Button className="gap-2" onClick={() => setMarkOpen(true)}><UserPlus size={16} /> Mark Attendance</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Today's Check-ins" value="156" change="+12 vs yesterday" changeType="positive" icon={<CalendarCheck size={22} className="text-primary-500" />} iconBg="bg-primary-500/10" />
        <StatCard title="Average Daily" value="148" change="Last 30 days" changeType="positive" icon={<Users size={22} className="text-blue-500" />} iconBg="bg-blue-500/10" />
        <StatCard title="Peak Hour" value="6 PM" change="95 check-ins" changeType="positive" icon={<Clock size={22} className="text-accent-500" />} iconBg="bg-accent-500/10" />
        <StatCard title="Monthly Total" value="3,670" change="+8.5% vs last month" changeType="positive" icon={<TrendingUp size={22} className="text-emerald-500" />} iconBg="bg-emerald-500/10" />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Weekly Attendance</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="day" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Monthly Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthlyTrend}>
              <defs><linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/><stop offset="95%" stopColor="#22c55e" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="date" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="attendance" stroke="#22c55e" fillOpacity={1} fill="url(#attGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Peak Hours */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Peak Hours Distribution</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={peakHours}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="hour" stroke="var(--text-tertiary)" fontSize={10} />
            <YAxis stroke="var(--text-tertiary)" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
            <Bar dataKey="count" fill="#06b6d4" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Today's Log */}
      <Card className="p-0">
        <div className="p-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <h3 className="font-semibold text-[var(--text-primary)]">Today's Attendance Log</h3>
          <Input placeholder="Search..." icon={<Search size={16} />} className="max-w-xs" id="search-attendance" />
        </div>
        <DataTable columns={columns} data={todayLog} />
      </Card>

      {/* Mark Attendance Modal */}
      <Modal isOpen={markOpen} onClose={() => setMarkOpen(false)} title="Mark Attendance" size="md">
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Input label="Member Name or ID" placeholder="Search member..." icon={<Search size={16} />} id="att-member" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Check-in Time" type="time" id="att-in" />
            <Input label="Check-out Time" type="time" id="att-out" />
          </div>
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1 gap-2"><CalendarCheck size={16} />Mark Check-in</Button>
            <Button variant="outline" onClick={() => setMarkOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
