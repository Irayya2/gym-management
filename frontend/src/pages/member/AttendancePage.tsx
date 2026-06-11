import { Card, Badge, StatCard } from '@/components/ui';
import { CalendarCheck, Flame, Award, TrendingUp, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// ── Mock Data ────────────────────────────────────────
const currentMonth = 'March 2026';
const daysInMonth = 31;
const today = 20;
const attendedDays = [1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20];
const missedDays = [4, 9, 16];

const recentCheckins = [
  { date: 'Mar 20', checkIn: '6:30 AM', checkOut: '8:00 AM', duration: '1h 30m' },
  { date: 'Mar 19', checkIn: '7:00 AM', checkOut: '8:30 AM', duration: '1h 30m' },
  { date: 'Mar 18', checkIn: '6:15 AM', checkOut: '7:45 AM', duration: '1h 30m' },
  { date: 'Mar 17', checkIn: '5:45 AM', checkOut: '7:30 AM', duration: '1h 45m' },
  { date: 'Mar 15', checkIn: '7:00 AM', checkOut: '8:15 AM', duration: '1h 15m' },
  { date: 'Mar 14', checkIn: '6:00 AM', checkOut: '7:45 AM', duration: '1h 45m' },
  { date: 'Mar 13', checkIn: '6:30 AM', checkOut: '8:00 AM', duration: '1h 30m' },
  { date: 'Mar 12', checkIn: '7:15 AM', checkOut: '8:30 AM', duration: '1h 15m' },
];

const weeklyPattern = [
  { day: 'Mon', visits: 4 }, { day: 'Tue', visits: 3 }, { day: 'Wed', visits: 4 },
  { day: 'Thu', visits: 2 }, { day: 'Fri', visits: 4 }, { day: 'Sat', visits: 3 }, { day: 'Sun', visits: 1 },
];

const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
// March 2026 starts on Sunday (day 0)
const startDay = 0;

export default function MemberAttendancePage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">My Attendance</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="This Month" value="17" change="out of 20 days" changeType="positive" icon={<CalendarCheck size={22} className="text-primary-500" />} iconBg="bg-primary-500/10" />
        <StatCard title="Current Streak" value="4 days" change="Keep it going!" changeType="positive" icon={<Flame size={22} className="text-red-500" />} iconBg="bg-red-500/10" />
        <StatCard title="Best Streak" value="12 days" change="Set on Mar 15" changeType="positive" icon={<Award size={22} className="text-amber-500" />} iconBg="bg-amber-500/10" />
        <StatCard title="Attendance Rate" value="85%" change="+5% vs last month" changeType="positive" icon={<TrendingUp size={22} className="text-emerald-500" />} iconBg="bg-emerald-500/10" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Calendar */}
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">{currentMonth}</h3>
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {dayNames.map((d, i) => (
              <div key={i} className="text-center text-xs font-semibold text-[var(--text-tertiary)] py-1">{d}</div>
            ))}
          </div>
          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for offset */}
            {Array.from({ length: startDay }).map((_, i) => (
              <div key={`e-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isAttended = attendedDays.includes(day);
              const isMissed = missedDays.includes(day);
              const isToday = day === today;
              const isFuture = day > today;
              return (
                <div
                  key={day}
                  className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all
                    ${isToday ? 'ring-2 ring-primary-500 ring-offset-1 ring-offset-[var(--bg-card)]' : ''}
                    ${isAttended ? 'bg-emerald-500/15 text-emerald-500' : ''}
                    ${isMissed ? 'bg-red-500/15 text-red-500' : ''}
                    ${isFuture ? 'text-[var(--text-tertiary)] opacity-40' : ''}
                    ${!isAttended && !isMissed && !isFuture ? 'text-[var(--text-secondary)]' : ''}
                  `}
                >
                  {day}
                </div>
              );
            })}
          </div>
          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[var(--border-color)]">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-emerald-500/20 border border-green-500/40" /><span className="text-xs text-[var(--text-tertiary)]">Attended</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-red-500/20 border border-red-500/40" /><span className="text-xs text-[var(--text-tertiary)]">Missed</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded ring-2 ring-primary-500" /><span className="text-xs text-[var(--text-tertiary)]">Today</span></div>
          </div>
        </Card>

        {/* Weekly Pattern */}
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Weekly Visit Pattern</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyPattern}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="day" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="visits" fill="#FFD700" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Check-ins */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Recent Check-ins</h3>
        <div className="space-y-2">
          {recentCheckins.map((c, i) => (
            <div key={i} className="flex items-center justify-between py-3 px-4 bg-[var(--bg-secondary)] rounded-lg hover:bg-[var(--hover-bg)] transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <CalendarCheck size={18} className="text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{c.date}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{c.checkIn} — {c.checkOut}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)]">
                  <Clock size={14} /> {c.duration}
                </div>
                <Badge variant="success">Completed</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
