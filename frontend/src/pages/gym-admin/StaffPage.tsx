import { Card, Badge, Button, DataTable, Avatar } from '@/components/ui';
import { Plus, Shield } from 'lucide-react';

const staff = [
  { id: 1, name: 'Sarah Chen', email: 'sarah@fitzone.com', role: 'Admin', permissions: 'Full Access', status: 'Active', branch: 'Downtown' },
  { id: 2, name: 'Mike Johnson', email: 'mike@fitzone.com', role: 'Manager', permissions: 'Branch Admin', status: 'Active', branch: 'Westside' },
  { id: 3, name: 'Lisa Park', email: 'lisa@fitzone.com', role: 'Manager', permissions: 'Branch Admin', status: 'Active', branch: 'South' },
  { id: 4, name: 'Tom Brown', email: 'tom@fitzone.com', role: 'Receptionist', permissions: 'Check-in Only', status: 'Active', branch: 'Downtown' },
  { id: 5, name: 'Amy Wilson', email: 'amy@fitzone.com', role: 'Receptionist', permissions: 'Check-in Only', status: 'Inactive', branch: 'Westside' },
];

export default function StaffPage() {
  const columns = [
    { key: 'name', header: 'Name', render: (item: Record<string, unknown>) => (
      <div className="flex items-center gap-3"><Avatar name={String(item.name)} size="sm" /><div><p className="font-medium">{String(item.name)}</p><p className="text-xs text-[var(--text-tertiary)]">{String(item.email)}</p></div></div>
    )},
    { key: 'role', header: 'Role', render: (item: Record<string, unknown>) => <Badge variant="info">{String(item.role)}</Badge> },
    { key: 'permissions', header: 'Permissions', render: (item: Record<string, unknown>) => (
      <span className="flex items-center gap-1 text-sm"><Shield size={14} className="text-[var(--text-tertiary)]" />{String(item.permissions)}</span>
    )},
    { key: 'branch', header: 'Branch' },
    { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => <Badge variant={item.status === 'Active' ? 'success' : 'default'}>{String(item.status)}</Badge> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Staff Management</h1><p className="text-sm text-[var(--text-secondary)]">Manage staff roles and permissions</p></div>
        <Button className="gap-2"><Plus size={16} /> Add Staff</Button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[{ l: 'Total Staff', v: '5' }, { l: 'Admins', v: '1' }, { l: 'Managers', v: '2' }].map(s => (
          <Card key={s.l} className="text-center py-4"><p className="text-2xl font-bold text-white">{s.v}</p><p className="text-sm text-[var(--text-tertiary)]">{s.l}</p></Card>
        ))}
      </div>
      <Card className="p-0"><DataTable columns={columns} data={staff} /></Card>
    </div>
  );
}
