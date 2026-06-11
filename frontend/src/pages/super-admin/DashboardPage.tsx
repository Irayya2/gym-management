import { StatCard, Card, Badge, DataTable } from '@/components/ui';
import { Building2, CreditCard, DollarSign, Activity, TrendingUp, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { getStoredUser } from '@/utils/auth';

const revenueData = [
  { month: 'Jul', revenue: 32000 }, { month: 'Aug', revenue: 36000 }, { month: 'Sep', revenue: 39000 },
  { month: 'Oct', revenue: 42000 }, { month: 'Nov', revenue: 45000 }, { month: 'Dec', revenue: 48000 },
  { month: 'Jan', revenue: 52000 }, { month: 'Feb', revenue: 55000 }, { month: 'Mar', revenue: 58200 },
];

const gymGrowthData = [
  { month: 'Jul', gyms: 180 }, { month: 'Aug', gyms: 210 }, { month: 'Sep', gyms: 245 },
  { month: 'Oct', gyms: 280 }, { month: 'Nov', gyms: 310 }, { month: 'Dec', gyms: 342 },
  { month: 'Jan', gyms: 378 }, { month: 'Feb', gyms: 410 }, { month: 'Mar', gyms: 456 },
];

const recentGyms = [
  { name: 'FitZone Premium', owner: 'Sarah Chen', plan: 'Professional', status: 'Active', date: 'Mar 15, 2026' },
  { name: 'IronWorks Gym', owner: 'Marcus Lee', plan: 'Enterprise', status: 'Active', date: 'Mar 14, 2026' },
  { name: 'FlexFit Studio', owner: 'Priya Sharma', plan: 'Starter', status: 'Trial', date: 'Mar 14, 2026' },
  { name: 'PowerHouse', owner: 'David Kim', plan: 'Professional', status: 'Active', date: 'Mar 13, 2026' },
  { name: 'Muscle Factory', owner: 'Jake Wilson', plan: 'Starter', status: 'Trial', date: 'Mar 12, 2026' },
];

const gymColumns = [
  { key: 'name', header: 'Gym Name' },
  { key: 'owner', header: 'Owner' },
  { key: 'plan', header: 'Plan', render: (item: Record<string, unknown>) => <Badge variant="info">{String(item.plan)}</Badge> },
  { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => <Badge variant={item.status === 'Active' ? 'success' : 'warning'}>{String(item.status)}</Badge> },
  { key: 'date', header: 'Registered' },
];

export default function SuperAdminDashboard() {
  const user = getStoredUser();
  const firstName = (user?.name || 'Admin').split(' ')[0];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Platform Overview</h1>
        <p className="text-sm text-[var(--text-secondary)]">Welcome back, {firstName}! Here's what's happening across the platform.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Gyms" value="456" change="+12 this month" changeType="positive" icon={<Building2 size={22} className="text-primary-500" />} iconBg="bg-primary-500/10" />
        <StatCard title="Active Subscriptions" value="398" change="+8.3%" changeType="positive" icon={<CreditCard size={22} className="text-accent-500" />} iconBg="bg-accent-500/10" />
        <StatCard title="Monthly Revenue" value="₹48.3L" change="+5.8%" changeType="positive" icon={<DollarSign size={22} className="text-green-500" />} iconBg="bg-green-500/10" />
        <StatCard title="System Health" value="99.9%" change="All systems normal" changeType="positive" icon={<Activity size={22} className="text-blue-500" />} iconBg="bg-blue-500/10" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Revenue Overview</h3>
              <p className="text-sm text-[var(--text-tertiary)]">Monthly platform revenue</p>
            </div>
            <div className="flex items-center gap-1 text-green-500 text-sm font-medium">
              <TrendingUp size={16} /> +12.5%
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="revenue" stroke="#06b6d4" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Gym Growth</h3>
              <p className="text-sm text-[var(--text-tertiary)]">New gym registrations</p>
            </div>
            <div className="flex items-center gap-1 text-green-500 text-sm font-medium">
              <ArrowUpRight size={16} /> +22%
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={gymGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="gyms" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Gyms */}
      <Card className="p-0">
        <div className="px-5 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <h3 className="font-semibold text-[var(--text-primary)]">Recent Registrations</h3>
          <span className="text-sm text-primary-500 cursor-pointer hover:text-primary-400">View All →</span>
        </div>
        <DataTable columns={gymColumns} data={recentGyms} />
      </Card>
    </div>
  );
}
