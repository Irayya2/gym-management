import { Card, Badge } from '@/components/ui';
import { DollarSign, TrendingUp, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

const monthlyRevenue = [
  { month: 'Apr', revenue: 3154000 }, { month: 'May', revenue: 3320000 }, { month: 'Jun', revenue: 3527500 },
  { month: 'Jul', revenue: 3735000 }, { month: 'Aug', revenue: 3942500 }, { month: 'Sep', revenue: 4077000 },
  { month: 'Oct', revenue: 4233000 }, { month: 'Nov', revenue: 4445500 }, { month: 'Dec', revenue: 4565000 },
  { month: 'Jan', revenue: 4689500 }, { month: 'Feb', revenue: 4731000 }, { month: 'Mar', revenue: 4828600 },
];

const planDistribution = [
  { name: 'Starter', value: 180, color: '#06b6d4' },
  { name: 'Professional', value: 195, color: '#6366f1' },
  { name: 'Enterprise', value: 81, color: '#3b82f6' },
];

const topGyms = [
  { name: 'Elite Athletics', revenue: 796800, plan: 'Enterprise' },
  { name: 'IronWorks Gym', revenue: 590960, plan: 'Enterprise' },
  { name: 'PowerHouse', revenue: 345280, plan: 'Professional' },
  { name: 'FitZone Premium', revenue: 235720, plan: 'Professional' },
  { name: 'Zen Fitness', revenue: 185920, plan: 'Professional' },
];

const paymentData = [
  { month: 'Oct', successful: 380, failed: 12 }, { month: 'Nov', successful: 392, failed: 8 },
  { month: 'Dec', successful: 405, failed: 15 }, { month: 'Jan', successful: 410, failed: 10 },
  { month: 'Feb', successful: 420, failed: 6 }, { month: 'Mar', successful: 432, failed: 9 },
];

export default function RevenuePage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Revenue Analytics</h1>
        <p className="text-sm text-[var(--text-secondary)]">Track platform revenue, subscriptions, and payment metrics</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: '₹48.3M', change: '+12.5%', icon: <DollarSign size={20} />, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'MRR', value: '₹4.83M', change: '+5.8%', icon: <TrendingUp size={20} />, color: 'text-primary-500', bg: 'bg-primary-500/10' },
          { label: 'Avg Revenue/Gym', value: '₹10,541', change: '+3.2%', icon: <ArrowUpRight size={20} />, color: 'text-accent-500', bg: 'bg-accent-500/10' },
          { label: 'Churn Rate', value: '2.1%', change: '-0.3%', icon: <TrendingUp size={20} />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        ].map(s => (
          <Card key={s.label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-[var(--text-secondary)]">{s.label}</p>
                <p className="text-2xl font-bold text-[var(--text-primary)] mt-1">{s.value}</p>
                <p className={`text-sm font-medium ${s.color} mt-0.5`}>{s.change}</p>
              </div>
              <div className={`p-2.5 rounded-lg ${s.bg} ${s.color}`}>{s.icon}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="font-semibold text-[var(--text-primary)] mb-1">Monthly Revenue Trend</h3>
          <p className="text-sm text-[var(--text-tertiary)] mb-4">Last 12 months</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} tickFormatter={v => `₹${(v/100000).toFixed(1)}L`} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="revenue" stroke="#06b6d4" fillOpacity={1} fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-1">Plan Distribution</h3>
          <p className="text-sm text-[var(--text-tertiary)] mb-4">Active subscriptions</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={planDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={5} dataKey="value">
                {planDistribution.map((entry, index) => <Cell key={index} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {planDistribution.map(p => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-[var(--text-secondary)]">{p.name}</span>
                </div>
                <span className="font-medium text-[var(--text-primary)]">{p.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Top Paying Gyms</h3>
          <div className="space-y-3">
            {topGyms.map((g, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border-color)] last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[var(--text-tertiary)] w-5">{i + 1}</span>
                  <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-bold">
                    {g.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{g.name}</p>
                    <Badge variant="info">{g.plan}</Badge>
                  </div>
                </div>
                <p className="text-sm font-semibold text-emerald-500">₹{(g.revenue/100000).toFixed(1)}L/mo</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-1">Payment Reports</h3>
          <p className="text-sm text-[var(--text-tertiary)] mb-4">Successful vs failed payments</p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={paymentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="successful" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
