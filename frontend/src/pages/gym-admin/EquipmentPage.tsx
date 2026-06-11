import { Card, Badge, Button, DataTable } from '@/components/ui';
import { Plus, Wrench, AlertTriangle, CheckCircle } from 'lucide-react';

const equipment = [
  { id: 1, name: 'Treadmill Pro X500', category: 'Cardio', brand: 'LifeFitness', status: 'Working', location: 'Cardio Zone', maintenance: 'Apr 15, 2026', quantity: 8 },
  { id: 2, name: 'Bench Press Station', category: 'Strength', brand: 'Rogue Fitness', status: 'Working', location: 'Free Weights', maintenance: 'May 1, 2026', quantity: 4 },
  { id: 3, name: 'Cable Machine', category: 'Strength', brand: 'Precor', status: 'Needs Repair', location: 'Machines Area', maintenance: 'Overdue', quantity: 3 },
  { id: 4, name: 'Rowing Machine', category: 'Cardio', brand: 'Concept2', status: 'Working', location: 'Cardio Zone', maintenance: 'Jun 10, 2026', quantity: 6 },
  { id: 5, name: 'Spin Bike', category: 'Cardio', brand: 'Peloton', status: 'Working', location: 'Spin Studio', maintenance: 'Apr 20, 2026', quantity: 20 },
  { id: 6, name: 'Squat Rack', category: 'Strength', brand: 'Rogue Fitness', status: 'Under Maintenance', location: 'Free Weights', maintenance: 'In Progress', quantity: 5 },
];

export default function EquipmentPage() {
  const columns = [
    { key: 'name', header: 'Equipment', render: (item: Record<string, unknown>) => (
      <div><p className="font-medium">{String(item.name)}</p><p className="text-xs text-[var(--text-tertiary)]">{String(item.brand)}</p></div>
    )},
    { key: 'category', header: 'Category', render: (item: Record<string, unknown>) => <Badge variant="info">{String(item.category)}</Badge> },
    { key: 'quantity', header: 'Qty' },
    { key: 'location', header: 'Location' },
    { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => (
      <Badge variant={item.status === 'Working' ? 'success' : item.status === 'Needs Repair' ? 'danger' : 'warning'}>{String(item.status)}</Badge>
    )},
    { key: 'maintenance', header: 'Next Maintenance', render: (item: Record<string, unknown>) => (
      <span className={item.maintenance === 'Overdue' ? 'text-red-500 font-medium' : ''}>{String(item.maintenance)}</span>
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Equipment Management</h1><p className="text-sm text-[var(--text-secondary)]">Track inventory and maintenance</p></div>
        <Button className="gap-2"><Plus size={16} /> Add Equipment</Button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: 'Total Items', v: '46', icon: <Wrench size={20} />, c: 'text-primary-500', bg: 'bg-primary-500/10' },
          { l: 'Working', v: '40', icon: <CheckCircle size={20} />, c: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { l: 'Needs Repair', v: '3', icon: <AlertTriangle size={20} />, c: 'text-red-500', bg: 'bg-red-500/10' },
          { l: 'In Maintenance', v: '3', icon: <Wrench size={20} />, c: 'text-amber-500', bg: 'bg-amber-500/10' },
        ].map(s => (
          <Card key={s.l}>
            <div className="flex items-start justify-between">
              <div><p className="text-sm text-[var(--text-secondary)]">{s.l}</p><p className="text-2xl font-bold text-[var(--text-primary)]">{s.v}</p></div>
              <div className={`p-2 rounded-lg ${s.bg} ${s.c}`}>{s.icon}</div>
            </div>
          </Card>
        ))}
      </div>
      <Card className="p-0"><DataTable columns={columns} data={equipment} /></Card>
    </div>
  );
}
