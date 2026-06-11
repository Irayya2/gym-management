import { StatCard, Card, Badge, Avatar } from '@/components/ui';
import { Users, CalendarDays, Bell, Clock } from 'lucide-react';
import { getStoredUser } from '@/utils/auth';

const assignedMembers = [
  { name: 'Alex Thompson', plan: 'Weight Loss', progress: 72, nextSession: 'Today 10:00 AM' },
  { name: 'Jessica Lee', plan: 'Muscle Gain', progress: 58, nextSession: 'Today 2:00 PM' },
  { name: 'Ryan Murphy', plan: 'Endurance', progress: 85, nextSession: 'Tomorrow 9:00 AM' },
  { name: 'Sofia Garcia', plan: 'General Fitness', progress: 40, nextSession: 'Wed 11:00 AM' },
];

const todayClasses = [
  { name: 'HIIT Blast', time: '8:00 AM', enrolled: 28, capacity: 30, status: 'Upcoming' },
  { name: 'CrossFit', time: '10:00 AM', enrolled: 22, capacity: 25, status: 'Upcoming' },
  { name: 'Boxing', time: '5:00 PM', enrolled: 12, capacity: 15, status: 'Scheduled' },
];

const notifications = [
  { text: 'Alex Thompson completed his workout plan', time: '2 hours ago', type: 'success' },
  { text: 'New class booking: Jessica Lee → HIIT Blast', time: '3 hours ago', type: 'info' },
  { text: 'Ryan Murphy missed yesterday\'s session', time: '1 day ago', type: 'warning' },
  { text: 'Monthly report available for download', time: '2 days ago', type: 'info' },
];

export default function TrainerDashboard() {
  const user = getStoredUser();
  const firstName = (user?.name || 'Trainer').split(' ')[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Trainer Dashboard</h1>
        <p className="text-sm text-[var(--text-secondary)]">Welcome back, {firstName}! Here's your schedule overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Assigned Members" value="28" change="+3 new" changeType="positive" icon={<Users size={22} className="text-primary-500" />} iconBg="bg-primary-500/10" />
        <StatCard title="Today's Classes" value="3" change="Next at 8:00 AM" changeType="positive" icon={<CalendarDays size={22} className="text-blue-500" />} iconBg="bg-blue-500/10" />
        <StatCard title="Sessions This Week" value="18" change="+2 vs last week" changeType="positive" icon={<Clock size={22} className="text-accent-500" />} iconBg="bg-accent-500/10" />
        <StatCard title="Notifications" value="4" change="2 unread" changeType="positive" icon={<Bell size={22} className="text-amber-500" />} iconBg="bg-amber-500/10" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Assigned Members</h3>
          <div className="space-y-3">
            {assignedMembers.map((m, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border-color)] last:border-0">
                <div className="flex items-center gap-3">
                  <Avatar name={m.name} size="sm" />
                  <div><p className="text-sm font-medium text-[var(--text-primary)]">{m.name}</p><p className="text-xs text-[var(--text-tertiary)]">{m.plan}</p></div>
                </div>
                <div className="text-right">
                  <div className="w-16 h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden"><div className="h-full bg-primary-500 rounded-full" style={{ width: `${m.progress}%` }} /></div>
                  <p className="text-xs text-[var(--text-tertiary)] mt-1">{m.nextSession}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Today's Classes</h3>
          <div className="space-y-3">
            {todayClasses.map((c, i) => (
              <div key={i} className="bg-[var(--bg-secondary)] rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-[var(--text-primary)]">{c.name}</p>
                  <Badge variant={c.status === 'Upcoming' ? 'warning' : 'default'}>{c.status}</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-[var(--text-tertiary)]">
                  <span className="flex items-center gap-1"><Clock size={14} />{c.time}</span>
                  <span>{c.enrolled}/{c.capacity} enrolled</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Recent Notifications</h3>
        <div className="space-y-3">
          {notifications.map((n, i) => (
            <div key={i} className="flex items-start gap-3 py-2 border-b border-[var(--border-color)] last:border-0">
              <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.type === 'success' ? 'bg-emerald-500' : n.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`} />
              <div><p className="text-sm text-[var(--text-primary)]">{n.text}</p><p className="text-xs text-[var(--text-tertiary)]">{n.time}</p></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
