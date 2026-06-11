import { useState } from 'react';
import { Card, Badge, Button, Modal } from '@/components/ui';
import { CheckCircle, ArrowRight, Crown, Sparkles } from 'lucide-react';

const plans = [
  { name: 'Basic', price: 1577, features: ['Gym access', 'Locker room', '2 classes/month'], current: false },
  { name: 'Premium', price: 4067, features: ['Unlimited gym access', 'All classes', 'Personal trainer', 'Sauna access', 'Nutrition plan'], current: true },
  { name: 'VIP', price: 7387, features: ['Everything in Premium', '1-on-1 training', 'Priority booking', 'Guest passes', 'Spa access'], current: false },
];

export default function MembershipPage() {
  const [currentPlan, setCurrentPlan] = useState('Premium');
  const [upgradeModal, setUpgradeModal] = useState<{ name: string; price: number } | null>(null);
  const [processing, setProcessing] = useState(false);
  const [toast, setToast] = useState('');

  const handleUpgrade = (plan: { name: string; price: number }) => {
    setProcessing(true);
    setTimeout(() => {
      setCurrentPlan(plan.name);
      setUpgradeModal(null);
      setProcessing(false);
      setToast(`Successfully upgraded to ${plan.name} plan!`);
      setTimeout(() => setToast(''), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Membership Plan</h1>

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl animate-fade-in border bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
          <CheckCircle size={18} />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Current Plan */}
      <Card className="bg-gradient-to-r from-primary-500/10 to-accent-500/10 border-primary-500/30">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2"><Crown size={20} className="text-primary-500" /><Badge variant="success">Active</Badge></div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">{currentPlan} Plan</h2>
            <p className="text-sm text-[var(--text-secondary)]">₹{plans.find(p => p.name === currentPlan)?.price.toLocaleString('en-IN')}/month · Renews Jan 5, 2027</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-[var(--text-primary)]">₹{plans.find(p => p.name === currentPlan)?.price.toLocaleString('en-IN')}<span className="text-base font-normal text-[var(--text-tertiary)]">/mo</span></p>
            <p className="text-xs text-[var(--text-tertiary)]">Next payment: Apr 5, 2026</p>
          </div>
        </div>
      </Card>

      {/* All Plans */}
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map(plan => {
          const isCurrent = plan.name === currentPlan;
          return (
            <Card key={plan.name} className={`flex flex-col ${isCurrent ? 'border-primary-500 ring-1 ring-primary-500/20' : ''}`}>
              {isCurrent && <Badge variant="success" className="self-start mb-2">Current Plan</Badge>}
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{plan.name}</h3>
              <p className="text-3xl font-bold text-[var(--text-primary)] mt-2">₹{plan.price.toLocaleString('en-IN')}<span className="text-base font-normal text-[var(--text-tertiary)]">/mo</span></p>
              <div className="flex-1 mt-4 space-y-2">
                {plan.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-emerald-500 shrink-0" /><span className="text-[var(--text-secondary)]">{f}</span></div>
                ))}
              </div>
              <Button
                variant={isCurrent ? 'outline' : 'primary'}
                fullWidth
                className="mt-6 gap-2"
                disabled={isCurrent}
                onClick={() => !isCurrent && setUpgradeModal(plan)}
              >
                {isCurrent ? 'Current Plan' : <><Sparkles size={16} /> {plan.price > (plans.find(p => p.name === currentPlan)?.price ?? 0) ? 'Upgrade' : 'Switch'} <ArrowRight size={16} /></>}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Upgrade Confirmation Modal */}
      {upgradeModal && (
        <Modal isOpen={Boolean(upgradeModal)} onClose={() => setUpgradeModal(null)} title="Change Plan" size="sm">
          <div className="space-y-4">
            <div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
              <p className="text-sm text-[var(--text-tertiary)]">Switching from</p>
              <p className="text-lg font-bold text-[var(--text-primary)] mt-1">{currentPlan} → {upgradeModal.name}</p>
              <p className="text-2xl font-bold text-primary-500 mt-2">₹{upgradeModal.price.toLocaleString('en-IN')}<span className="text-sm font-normal text-[var(--text-tertiary)]">/mo</span></p>
            </div>
            <p className="text-sm text-[var(--text-secondary)] text-center">Your plan will update immediately. Price will be prorated for this billing cycle.</p>
            <div className="flex gap-2 pt-2">
              <Button
                className="flex-1 gap-2"
                onClick={() => handleUpgrade(upgradeModal)}
                disabled={processing}
              >
                {processing ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                ) : (
                  <><CheckCircle size={16} /> Confirm Change</>
                )}
              </Button>
              <Button variant="outline" onClick={() => setUpgradeModal(null)} disabled={processing}>Cancel</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
