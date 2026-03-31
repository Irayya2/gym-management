import { Card, Badge, Button } from '@/components/ui';
import { CheckCircle, ArrowRight, Crown } from 'lucide-react';

const plans = [
  { name: 'Basic', price: 1577, features: ['Gym access', 'Locker room', '2 classes/month'], current: false },
  { name: 'Premium', price: 4067, features: ['Unlimited gym access', 'All classes', 'Personal trainer', 'Sauna access', 'Nutrition plan'], current: true },
  { name: 'VIP', price: 7387, features: ['Everything in Premium', '1-on-1 training', 'Priority booking', 'Guest passes', 'Spa access'], current: false },
];

export default function MembershipPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Membership Plan</h1>

      {/* Current Plan */}
      <Card className="bg-gradient-to-r from-primary-500/10 to-accent-500/10 border-primary-500/30">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2"><Crown size={20} className="text-primary-500" /><Badge variant="success">Active</Badge></div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">Premium Plan</h2>
            <p className="text-sm text-[var(--text-secondary)]">₹4,067/month · Renews Jan 5, 2027</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-[var(--text-primary)]">₹4,067<span className="text-base font-normal text-[var(--text-tertiary)]">/mo</span></p>
            <p className="text-xs text-[var(--text-tertiary)]">Next payment: Apr 5, 2026</p>
          </div>
        </div>
      </Card>

      {/* All Plans */}
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map(plan => (
          <Card key={plan.name} className={`flex flex-col ${plan.current ? 'border-primary-500 ring-1 ring-primary-500/20' : ''}`}>
            {plan.current && <Badge variant="success" className="self-start mb-2">Current Plan</Badge>}
            <h3 className="text-lg font-bold text-[var(--text-primary)]">{plan.name}</h3>
            <p className="text-3xl font-bold text-[var(--text-primary)] mt-2">₹{plan.price.toLocaleString('en-IN')}<span className="text-base font-normal text-[var(--text-tertiary)]">/mo</span></p>
            <div className="flex-1 mt-4 space-y-2">
              {plan.features.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-green-500 shrink-0" /><span className="text-[var(--text-secondary)]">{f}</span></div>
              ))}
            </div>
            <Button variant={plan.current ? 'outline' : 'primary'} fullWidth className="mt-6 gap-2">
              {plan.current ? 'Current Plan' : <>Upgrade <ArrowRight size={16} /></>}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
