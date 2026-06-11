import { useState, useEffect } from 'react';
import { StatCard, Card, Badge } from '@/components/ui';
import { Activity, Calendar, Award, TrendingUp, Flame, Clock } from 'lucide-react';
import { getStoredUser, apiFetch } from '@/utils/auth';

const upcomingClasses = [
  { name: 'Morning Yoga', trainer: 'Maya J.', time: 'Today, 6:00 AM', spots: '18/25', status: 'Booked' },
  { name: 'HIIT Blast', trainer: 'Chris H.', time: 'Tomorrow, 8:00 AM', spots: '22/30', status: 'Booked' },
  { name: 'Boxing', trainer: 'James P.', time: 'Wed, 5:00 PM', spots: '10/15', status: 'Available' },
];

const workoutSummary = [
  { day: 'Mon', type: 'Upper Body', duration: '45 min', calories: 320 },
  { day: 'Tue', type: 'Cardio', duration: '30 min', calories: 280 },
  { day: 'Wed', type: 'Legs', duration: '50 min', calories: 380 },
  { day: 'Thu', type: 'Rest', duration: '—', calories: 0 },
  { day: 'Fri', type: 'Full Body', duration: '55 min', calories: 420 },
];

export default function MemberDashboard() {
  const stored = getStoredUser();
  const [user, setUser] = useState<{ name: string; email: string; role: string; created_at?: string } | null>(null);

  useEffect(() => {
    apiFetch<{ name: string; email: string; role: string; created_at?: string }>('/api/me')
      .then(setUser)
      .catch(() => {});
  }, []);

  const displayName = user?.name || stored?.name || 'Member';
  const firstName = displayName.split(' ')[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Welcome back, {firstName}! 💪</h1>
        <p className="text-sm text-[var(--text-secondary)]">Here's your fitness overview for this week</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Workouts This Week" value="4" change="1 more than last week" changeType="positive" icon={<Activity size={22} className="text-primary-500" />} iconBg="bg-primary-500/10" />
        <StatCard title="Calories Burned" value="1,400" change="+12% vs last week" changeType="positive" icon={<Flame size={22} className="text-red-500" />} iconBg="bg-red-500/10" />
        <StatCard title="Streak" value="12 days" change="Personal best!" changeType="positive" icon={<Award size={22} className="text-amber-500" />} iconBg="bg-amber-500/10" />
        <StatCard title="Next Class" value="6:00 AM" change="Morning Yoga" changeType="positive" icon={<Clock size={22} className="text-blue-500" />} iconBg="bg-blue-500/10" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Membership Status */}
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Membership Status</h3>
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm opacity-80">Premium Plan</span>
              <Badge className="bg-white/20 text-white border-0">Active</Badge>
            </div>
            <p className="text-2xl font-bold">{displayName}</p>
            <p className="text-sm opacity-80 mt-1">Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '—'}</p>
            <div className="flex justify-between mt-4 pt-3 border-t border-white/20">
              <div><p className="text-xs opacity-60">Role</p><p className="text-sm font-medium">{user?.role || stored?.role || '—'}</p></div>
              <div><p className="text-xs opacity-60">Email</p><p className="text-sm font-medium">{user?.email || stored?.email || '—'}</p></div>
            </div>
          </div>
        </Card>

        {/* Upcoming Classes */}
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Upcoming Classes</h3>
          <div className="space-y-3">
            {upcomingClasses.map((c, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border-color)] last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500"><Calendar size={18} /></div>
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{c.name}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{c.trainer} · {c.time}</p>
                  </div>
                </div>
                <Badge variant={c.status === 'Booked' ? 'success' : 'default'}>{c.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Workout Summary */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4">This Week's Workouts</h3>
        <div className="grid grid-cols-5 gap-3">
          {workoutSummary.map(w => (
            <div key={w.day} className={`rounded-lg p-3 text-center border ${w.type === 'Rest' ? 'border-[var(--border-color)] bg-[var(--bg-secondary)]' : 'border-primary-500/20 bg-primary-500/5'}`}>
              <p className="text-xs font-semibold text-[var(--text-tertiary)]">{w.day}</p>
              <p className="text-sm font-medium text-[var(--text-primary)] mt-1">{w.type}</p>
              {w.type !== 'Rest' && (
                <>
                  <p className="text-xs text-[var(--text-tertiary)] mt-1">{w.duration}</p>
                  <p className="text-xs text-primary-500 font-medium">{w.calories} cal</p>
                </>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Fitness Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: 'Body Weight', v: '78.5 kg', c: '-1.5 kg', icon: <TrendingUp size={18} /> },
          { l: 'Body Fat', v: '15.2%', c: '-0.8%', icon: <TrendingUp size={18} /> },
          { l: 'BMI', v: '23.8', c: 'Normal', icon: <Activity size={18} /> },
          { l: 'Muscle Mass', v: '38.2 kg', c: '+0.5 kg', icon: <Award size={18} /> },
        ].map(s => (
          <Card key={s.l} className="text-center">
            <div className="text-primary-500 flex justify-center mb-2">{s.icon}</div>
            <p className="text-xl font-bold text-[var(--text-primary)]">{s.v}</p>
            <p className="text-sm text-[var(--text-tertiary)]">{s.l}</p>
            <p className="text-xs text-emerald-500 mt-1">{s.c}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
