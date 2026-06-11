import { useState } from 'react';
import { Card, Badge, Button, Input, Modal, Avatar } from '@/components/ui';
import { Plus, Trash2, Copy, Apple, Users, ClipboardList, UtensilsCrossed } from 'lucide-react';

// ── Existing Diet Plans ──────────────────────────────
const existingPlans = [
  { id: 1, name: 'High Protein — Muscle Gain', calories: 2400, meals: 4, assignedTo: 'Alex Thompson', type: 'Muscle Gain' },
  { id: 2, name: 'Low Carb — Weight Loss', calories: 1800, meals: 4, assignedTo: 'Jessica Lee', type: 'Weight Loss' },
  { id: 3, name: 'Balanced — Maintenance', calories: 2200, meals: 5, assignedTo: 'Ryan Murphy', type: 'Maintenance' },
  { id: 4, name: 'Keto — Fat Burn', calories: 1600, meals: 3, assignedTo: 'Sofia Garcia', type: 'Weight Loss' },
];

// ── Meal Templates ───────────────────────────────────
const mealTemplates = [
  { name: 'High Protein Breakfast', calories: 520, protein: '45g', items: ['Eggs (3)', 'Oatmeal', 'Protein Shake'], tag: 'Breakfast' },
  { name: 'Lean Lunch Bowl', calories: 580, protein: '42g', items: ['Chicken Breast', 'Brown Rice', 'Veggies'], tag: 'Lunch' },
  { name: 'Post-Workout Shake', calories: 350, protein: '40g', items: ['Whey Protein', 'Banana', 'PB'], tag: 'Snack' },
  { name: 'Grilled Fish Dinner', calories: 480, protein: '38g', items: ['Salmon', 'Sweet Potato', 'Salad'], tag: 'Dinner' },
  { name: 'Low Carb Plate', calories: 420, protein: '35g', items: ['Turkey', 'Avocado', 'Greens'], tag: 'Lunch' },
  { name: 'Veggie Power Bowl', calories: 380, protein: '18g', items: ['Quinoa', 'Chickpeas', 'Greens', 'Tahini'], tag: 'Lunch' },
];

export default function DietPlannerPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [mealSlots, setMealSlots] = useState([
    { name: 'Breakfast', items: '' },
    { name: 'Lunch', items: '' },
    { name: 'Dinner', items: '' },
  ]);

  const addMealSlot = () => setMealSlots([...mealSlots, { name: `Meal ${mealSlots.length + 1}`, items: '' }]);
  const removeMealSlot = (index: number) => setMealSlots(mealSlots.filter((_, i) => i !== index));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Diet Plan Creator</h1>
          <p className="text-sm text-[var(--text-secondary)]">Create and assign personalized nutrition plans</p>
        </div>
        <Button className="gap-2" onClick={() => setCreateOpen(true)}><Plus size={16} /> Create Diet Plan</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: 'Total Plans', v: existingPlans.length, icon: <ClipboardList size={20} className="text-primary-500" />, c: 'text-primary-500' },
          { l: 'Members Assigned', v: existingPlans.length, icon: <Users size={20} className="text-blue-500" />, c: 'text-blue-500' },
          { l: 'Avg Calories', v: '2,000', icon: <Apple size={20} className="text-emerald-500" />, c: 'text-emerald-500' },
          { l: 'Templates', v: mealTemplates.length, icon: <UtensilsCrossed size={20} className="text-accent-500" />, c: 'text-accent-500' },
        ].map(s => (
          <Card key={s.l} className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${s.c.replace('text-', 'bg-').replace('500', '500/10')}`}>{s.icon}</div>
            <div><p className={`text-2xl font-bold ${s.c}`}>{s.v}</p><p className="text-sm text-[var(--text-tertiary)]">{s.l}</p></div>
          </Card>
        ))}
      </div>

      {/* Existing Plans */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {existingPlans.map(plan => (
          <Card key={plan.id} hover>
            <div className="flex items-center justify-between mb-3">
              <Badge variant={plan.type === 'Muscle Gain' ? 'success' : plan.type === 'Weight Loss' ? 'warning' : 'info'}>{plan.type}</Badge>
              <div className="flex gap-1">
                <button className="p-1 rounded hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] cursor-pointer"><Copy size={14} /></button>
                <button className="p-1 rounded hover:bg-[var(--hover-bg)] text-red-500 cursor-pointer"><Trash2 size={14} /></button>
              </div>
            </div>
            <h3 className="font-semibold text-[var(--text-primary)] text-sm">{plan.name}</h3>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">{plan.calories} cal/day · {plan.meals} meals</p>
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[var(--border-color)]">
              <Avatar name={plan.assignedTo} size="sm" />
              <span className="text-xs text-primary-500">{plan.assignedTo}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Meal Templates */}
      <Card>
        <h3 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2"><Apple size={18} className="text-emerald-500" /> Meal Templates</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {mealTemplates.map(t => (
            <div key={t.name} className="bg-[var(--bg-secondary)] rounded-lg p-4 hover:bg-[var(--hover-bg)] cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-[var(--text-primary)]">{t.name}</h4>
                <Badge variant="default">{t.tag}</Badge>
              </div>
              <div className="flex gap-3 text-xs text-[var(--text-tertiary)] mb-2">
                <span>{t.calories} cal</span>
                <span className="text-red-400">Protein: {t.protein}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {t.items.map(item => (
                  <span key={item} className="text-[10px] px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full text-[var(--text-secondary)]">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Create Diet Plan Modal */}
      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Create Diet Plan" size="lg">
        <form className="space-y-4" onSubmit={e => e.preventDefault()}>
          <Input label="Plan Name" placeholder="e.g. High Protein — Muscle Gain" id="dp-name" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Assign To" placeholder="Member name" id="dp-assign" />
            <Input label="Daily Calorie Target" placeholder="2200" type="number" id="dp-cal" />
          </div>

          {/* Meal Slots */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-[var(--text-secondary)]">Meals</label>
              <Button variant="ghost" size="sm" onClick={addMealSlot} className="gap-1"><Plus size={14} /> Add Meal</Button>
            </div>
            <div className="space-y-3">
              {mealSlots.map((slot, i) => (
                <div key={i} className="flex items-start gap-3 bg-[var(--bg-secondary)] rounded-lg p-3">
                  <div className="flex-1 space-y-2">
                    <Input placeholder="Meal name (e.g. Breakfast)" value={slot.name} id={`meal-name-${i}`} />
                    <Input placeholder="Food items (comma-separated)" value={slot.items} id={`meal-items-${i}`} />
                  </div>
                  {mealSlots.length > 1 && (
                    <button onClick={() => removeMealSlot(i)} className="p-2 rounded hover:bg-red-500/10 text-red-500 cursor-pointer mt-1"><Trash2 size={16} /></button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">Create Plan</Button>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
