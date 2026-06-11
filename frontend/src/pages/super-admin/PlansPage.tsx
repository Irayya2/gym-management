import { useState } from 'react';
import { Card, Button, Badge, Input, Modal, Toggle } from '@/components/ui';
import { Plus, Edit, Trash2 } from 'lucide-react';

const plansData = [
  { id: 1, name: 'Starter', price: 29, yearly: 290, members: 100, branches: 1, staff: 2, features: ['Member Portal', 'Basic Analytics', 'Email Support', 'Class Scheduling'], active: true },
  { id: 2, name: 'Professional', price: 79, yearly: 790, members: 500, branches: 3, staff: 10, features: ['Everything in Starter', 'Trainer Portal', 'Advanced Analytics', 'Priority Support', 'Custom Branding', 'Payment Processing'], active: true },
  { id: 3, name: 'Enterprise', price: 199, yearly: 1990, members: -1, branches: -1, staff: -1, features: ['Everything in Professional', 'API Access', 'White-label', 'Dedicated Support', 'Custom Integrations', 'SLA'], active: true },
];

export default function PlansPage() {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Subscription Plans</h1>
          <p className="text-sm text-[var(--text-secondary)]">Manage platform subscription plans and pricing</p>
        </div>
        <Button className="gap-2" onClick={() => setEditOpen(true)}><Plus size={16} /> Create Plan</Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plansData.map(plan => (
          <Card key={plan.id} className="flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{plan.name}</h3>
              <Badge variant={plan.active ? 'success' : 'default'}>{plan.active ? 'Active' : 'Inactive'}</Badge>
            </div>
            <div className="mb-4">
              <span className="text-3xl font-bold text-[var(--text-primary)]">₹{plan.price}</span>
              <span className="text-[var(--text-tertiary)]">/mo</span>
              <p className="text-sm text-[var(--text-tertiary)]">₹{plan.yearly}/year</p>
            </div>
            <div className="space-y-2 mb-4 flex-1">
              <div className="text-sm space-y-1.5">
                <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Members</span><span className="font-medium text-[var(--text-primary)]">{plan.members === -1 ? 'Unlimited' : plan.members}</span></div>
                <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Branches</span><span className="font-medium text-[var(--text-primary)]">{plan.branches === -1 ? 'Unlimited' : plan.branches}</span></div>
                <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Staff</span><span className="font-medium text-[var(--text-primary)]">{plan.staff === -1 ? 'Unlimited' : plan.staff}</span></div>
              </div>
              <hr className="border-[var(--border-color)]" />
              <div className="space-y-1.5">
                {plan.features.map(f => (
                  <p key={f} className="text-sm text-[var(--text-secondary)] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />{f}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 gap-1" onClick={() => setEditOpen(true)}><Edit size={14} /> Edit</Button>
              <Button variant="ghost" size="sm" className="text-red-500"><Trash2 size={14} /></Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Create/Edit Modal */}
      <Modal isOpen={editOpen} onClose={() => setEditOpen(false)} title="Manage Plan" size="lg">
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Input label="Plan Name" placeholder="e.g. Professional" id="plan-name" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Monthly Price (₹)" type="number" placeholder="79" id="plan-monthly" />
            <Input label="Yearly Price (₹)" type="number" placeholder="790" id="plan-yearly" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Max Members" placeholder="500" id="plan-members" />
            <Input label="Max Branches" placeholder="3" id="plan-branches" />
            <Input label="Max Staff" placeholder="10" id="plan-staff" />
          </div>
          <Toggle enabled={true} onChange={() => {}} label="Active" />
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">Save Plan</Button>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
