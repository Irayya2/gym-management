import { Card, Button, Badge, DataTable } from '@/components/ui';
import { Plus, MapPin, Users, DollarSign } from 'lucide-react';

const branches = [
  { id: 1, name: 'FitZone Downtown', address: '123 Main St, San Francisco', members: 180, revenue: '₹11,95,200', status: 'Active', manager: 'Sarah Chen' },
  { id: 2, name: 'FitZone Westside', address: '456 Oak Ave, San Francisco', members: 95, revenue: '₹6,30,800', status: 'Active', manager: 'Mike Johnson' },
  { id: 3, name: 'FitZone South', address: '789 Pine Rd, Daly City', members: 67, revenue: '₹4,48,200', status: 'Active', manager: 'Lisa Park' },
];

export default function BranchesPage() {
  const columns = [
    { key: 'name', header: 'Branch', render: (item: Record<string, unknown>) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-primary-500/10 rounded-lg flex items-center justify-center text-primary-500"><MapPin size={18} /></div>
        <div><p className="font-medium">{String(item.name)}</p><p className="text-xs text-[var(--text-tertiary)]">{String(item.address)}</p></div>
      </div>
    )},
    { key: 'manager', header: 'Manager' },
    { key: 'members', header: 'Members' },
    { key: 'revenue', header: 'Revenue' },
    { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => <Badge variant="success">{String(item.status)}</Badge> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Branch Management</h1><p className="text-sm text-[var(--text-secondary)]">Manage your gym locations</p></div>
        <Button className="gap-2"><Plus size={16} /> Add Branch</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="text-center py-4"><MapPin size={24} className="text-primary-500 mx-auto mb-2" /><p className="text-2xl font-bold text-[var(--text-primary)]">3</p><p className="text-sm text-[var(--text-tertiary)]">Total Branches</p></Card>
        <Card className="text-center py-4"><Users size={24} className="text-blue-500 mx-auto mb-2" /><p className="text-2xl font-bold text-[var(--text-primary)]">342</p><p className="text-sm text-[var(--text-tertiary)]">Total Members</p></Card>
        <Card className="text-center py-4"><DollarSign size={24} className="text-emerald-500 mx-auto mb-2" /><p className="text-2xl font-bold text-[var(--text-primary)]">₹22.74L</p><p className="text-sm text-[var(--text-tertiary)]">Total Revenue</p></Card>
      </div>
      <Card className="p-0"><DataTable columns={columns} data={branches} /></Card>
    </div>
  );
}
