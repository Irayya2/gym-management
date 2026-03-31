import { Card, Badge, Button, Avatar, DataTable } from '@/components/ui';
import { Plus } from 'lucide-react';

const trainers = [
  { id: 1, name: 'Chris Hemsworth', specialization: 'Strength & Conditioning', email: 'chris@fitzone.com', status: 'Active', members: 28, classes: 'HIIT, CrossFit', schedule: 'Mon-Fri' },
  { id: 2, name: 'Maya Johnson', specialization: 'Yoga & Pilates', email: 'maya@fitzone.com', status: 'Active', members: 22, classes: 'Yoga, Pilates', schedule: 'Mon-Sat' },
  { id: 3, name: 'James Park', specialization: 'Boxing & MMA', email: 'james@fitzone.com', status: 'Active', members: 18, classes: 'Boxing, Kickboxing', schedule: 'Tue-Sat' },
  { id: 4, name: 'Nina Rodriguez', specialization: 'Cardio & Dance', email: 'nina@fitzone.com', status: 'On Leave', members: 15, classes: 'Zumba, Spin', schedule: 'Mon-Thu' },
];

export default function TrainersPage() {
  const columns = [
    { key: 'name', header: 'Trainer', render: (item: Record<string, unknown>) => (
      <div className="flex items-center gap-3"><Avatar name={String(item.name)} size="sm" /><div><p className="font-medium">{String(item.name)}</p><p className="text-xs text-[var(--text-tertiary)]">{String(item.specialization)}</p></div></div>
    )},
    { key: 'classes', header: 'Classes' },
    { key: 'members', header: 'Members' },
    { key: 'schedule', header: 'Schedule' },
    { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => <Badge variant={item.status === 'Active' ? 'success' : 'warning'}>{String(item.status)}</Badge> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Trainer Management</h1><p className="text-sm text-[var(--text-secondary)]">Manage your training staff</p></div>
        <Button className="gap-2"><Plus size={16} /> Add Trainer</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {trainers.map(t => (
          <Card key={t.id} hover className="text-center">
            <Avatar name={t.name} size="lg" className="mx-auto mb-3" />
            <h3 className="font-semibold text-white">{t.name}</h3>
            <p className="text-sm text-primary-500">{t.specialization}</p>
            <div className="flex justify-center gap-4 mt-3">
              <div className="text-center"><p className="text-lg font-bold text-white">{t.members}</p><p className="text-xs text-[var(--text-tertiary)]">Members</p></div>
              <div className="text-center"><p className="text-lg font-bold text-white">{t.classes.split(', ').length}</p><p className="text-xs text-[var(--text-tertiary)]">Classes</p></div>
            </div>
            <Badge variant={t.status === 'Active' ? 'success' : 'warning'} className="mt-2">{t.status}</Badge>
          </Card>
        ))}
      </div>
      <Card className="p-0"><DataTable columns={columns} data={trainers} /></Card>
    </div>
  );
}
