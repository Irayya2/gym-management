import { useState } from 'react';
import { Card, Badge, Button, DataTable, Avatar, Input, Modal, Select } from '@/components/ui';
import { Plus, Shield, Search, CheckCircle } from 'lucide-react';

interface StaffMember {
  id: number;
  name: string;
  email: string;
  role: string;
  permissions: string;
  status: string;
  branch: string;
}

const defaultStaff: StaffMember[] = [
  { id: 1, name: 'Sarah Chen', email: 'sarah@fitzone.com', role: 'Admin', permissions: 'Full Access', status: 'Active', branch: 'Downtown' },
  { id: 2, name: 'Mike Johnson', email: 'mike@fitzone.com', role: 'Manager', permissions: 'Branch Admin', status: 'Active', branch: 'Westside' },
  { id: 3, name: 'Lisa Park', email: 'lisa@fitzone.com', role: 'Manager', permissions: 'Branch Admin', status: 'Active', branch: 'South' },
  { id: 4, name: 'Tom Brown', email: 'tom@fitzone.com', role: 'Receptionist', permissions: 'Check-in Only', status: 'Active', branch: 'Downtown' },
  { id: 5, name: 'Amy Wilson', email: 'amy@fitzone.com', role: 'Receptionist', permissions: 'Check-in Only', status: 'Inactive', branch: 'Westside' },
];

export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>(defaultStaff);
  const [searchQuery, setSearchQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [toast, setToast] = useState('');

  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('Receptionist');
  const [newBranch, setNewBranch] = useState('Downtown');

  const filteredStaff = staff.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.branch.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return;

    let permissionsStr = 'Check-in Only';
    if (newRole === 'Admin') permissionsStr = 'Full Access';
    if (newRole === 'Manager') permissionsStr = 'Branch Admin';

    const newStaff: StaffMember = {
      id: Date.now(),
      name: newName,
      email: newEmail,
      role: newRole,
      permissions: permissionsStr,
      status: 'Active',
      branch: newBranch,
    };

    setStaff([newStaff, ...staff]);
    setAddOpen(false);
    setNewName('');
    setNewEmail('');
    showToast(`Added staff member: ${newName}`);
  };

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
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Staff Management</h1><p className="text-sm text-[var(--text-secondary)]">Manage staff roles and permissions</p></div>
        <Button className="gap-2" onClick={() => setAddOpen(true)}><Plus size={16} /> Add Staff</Button>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl animate-fade-in border bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
          <CheckCircle size={18} />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {[{ l: 'Total Staff', v: staff.length }, { l: 'Admins', v: staff.filter(s => s.role === 'Admin').length }, { l: 'Managers', v: staff.filter(s => s.role === 'Manager').length }].map(s => (
          <Card key={s.l} className="text-center py-4"><p className="text-2xl font-bold text-[var(--text-primary)]">{s.v}</p><p className="text-sm text-[var(--text-tertiary)]">{s.l}</p></Card>
        ))}
      </div>

      <Card className="p-0">
        <div className="p-4 border-b border-[var(--border-color)]">
          <Input 
            placeholder="Search by name, role, or branch..." 
            icon={<Search size={16} />} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md" 
            id="search-staff" 
          />
        </div>
        <DataTable columns={columns} data={filteredStaff} />
      </Card>

      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Staff" size="md">
        <form className="space-y-4" onSubmit={handleAddStaff}>
          <Input label="Full Name" placeholder="e.g. John Doe" id="staff-name" value={newName} onChange={e => setNewName(e.target.value)} required />
          <Input label="Email Address" type="email" placeholder="e.g. john@fitzone.com" id="staff-email" value={newEmail} onChange={e => setNewEmail(e.target.value)} required />
          
          <Select label="Role" value={newRole} onChange={e => setNewRole(e.target.value)} options={[
            { value: 'Admin', label: 'Admin (Full Access)' },
            { value: 'Manager', label: 'Manager (Branch Admin)' },
            { value: 'Receptionist', label: 'Receptionist (Check-in Only)' },
          ]} />

          <Select label="Branch Assignment" value={newBranch} onChange={e => setNewBranch(e.target.value)} options={[
            { value: 'Downtown', label: 'Downtown' },
            { value: 'Westside', label: 'Westside' },
            { value: 'South', label: 'South' },
            { value: 'North', label: 'North' },
          ]} />

          <div className="flex gap-2 pt-2 border-t border-[var(--border-color)]">
            <Button type="submit" className="flex-1" disabled={!newName || !newEmail}>Add Staff</Button>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
