import { useState } from 'react';
import { Card, Badge, Button, Input, DataTable, Modal } from '@/components/ui';
import { Search, Plus, Eye, Ban, CheckCircle, Building2 } from 'lucide-react';

const gymsData = [
  { id: 1, name: 'FitZone Premium', owner: 'Sarah Chen', email: 'sarah@fitzone.com', plan: 'Professional', status: 'Active', members: 342, revenue: '₹2,35,720', joined: 'Jan 15, 2025' },
  { id: 2, name: 'IronWorks Gym', owner: 'Marcus Lee', email: 'marcus@ironworks.com', plan: 'Enterprise', status: 'Active', members: 890, revenue: '₹5,90,960', joined: 'Mar 22, 2024' },
  { id: 3, name: 'FlexFit Studio', owner: 'Priya Sharma', email: 'priya@flexfit.com', plan: 'Starter', status: 'Trial', members: 45, revenue: '₹0', joined: 'Mar 10, 2026' },
  { id: 4, name: 'PowerHouse', owner: 'David Kim', email: 'david@powerhouse.com', plan: 'Professional', status: 'Active', members: 520, revenue: '₹3,45,280', joined: 'Aug 5, 2024' },
  { id: 5, name: 'Muscle Factory', owner: 'Jake Wilson', email: 'jake@musclefactory.com', plan: 'Starter', status: 'Suspended', members: 120, revenue: '₹79,680', joined: 'Nov 18, 2024' },
  { id: 6, name: 'Elite Athletics', owner: 'Lisa Park', email: 'lisa@elite.com', plan: 'Enterprise', status: 'Active', members: 1200, revenue: '₹7,96,800', joined: 'Feb 1, 2024' },
  { id: 7, name: 'Zen Fitness', owner: 'Mike Brown', email: 'mike@zen.com', plan: 'Professional', status: 'Active', members: 280, revenue: '₹1,85,920', joined: 'Jun 12, 2025' },
];

export default function GymsPage() {
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedGym, setSelectedGym] = useState<typeof gymsData[0] | null>(null);

  const columns = [
    { key: 'name', header: 'Gym Name', render: (item: Record<string, unknown>) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-bold">
          {String(item.name).split(' ').map(n => n[0]).join('').slice(0, 2)}
        </div>
        <div>
          <p className="font-medium">{String(item.name)}</p>
          <p className="text-xs text-[var(--text-tertiary)]">{String(item.email)}</p>
        </div>
      </div>
    )},
    { key: 'owner', header: 'Owner' },
    { key: 'plan', header: 'Plan', render: (item: Record<string, unknown>) => <Badge variant="info">{String(item.plan)}</Badge> },
    { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => (
      <Badge variant={item.status === 'Active' ? 'success' : item.status === 'Trial' ? 'warning' : 'danger'}>{String(item.status)}</Badge>
    )},
    { key: 'members', header: 'Members' },
    { key: 'revenue', header: 'Revenue' },
    { key: 'actions', header: 'Actions', render: (item: Record<string, unknown>) => (
      <div className="flex gap-1">
        <button onClick={(e) => { e.stopPropagation(); setSelectedGym(item as typeof gymsData[0]); setDetailOpen(true); }} className="p-1.5 rounded hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"><Eye size={16} /></button>
        <button className="p-1.5 rounded hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] hover:text-emerald-500 cursor-pointer"><CheckCircle size={16} /></button>
        <button className="p-1.5 rounded hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] hover:text-red-500 cursor-pointer"><Ban size={16} /></button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Gym Organizations</h1>
          <p className="text-sm text-[var(--text-secondary)]">Manage all registered gyms on the platform</p>
        </div>
        <Button className="gap-2"><Plus size={16} /> Add Gym</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Gyms', value: '456', color: 'text-primary-500' },
          { label: 'Active', value: '398', color: 'text-emerald-500' },
          { label: 'On Trial', value: '42', color: 'text-amber-500' },
          { label: 'Suspended', value: '16', color: 'text-red-500' },
        ].map(s => (
          <Card key={s.label} className="text-center py-4">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-sm text-[var(--text-tertiary)]">{s.label}</p>
          </Card>
        ))}
      </div>

      {/* Search and Table */}
      <Card className="p-0">
        <div className="p-4 border-b border-[var(--border-color)]">
          <Input placeholder="Search gyms..." icon={<Search size={16} />} className="max-w-sm" id="search-gyms" />
        </div>
        <DataTable columns={columns} data={gymsData} />
      </Card>

      {/* Detail Modal */}
      <Modal isOpen={detailOpen} onClose={() => setDetailOpen(false)} title="Gym Details" size="lg">
        {selectedGym && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center text-white text-lg font-bold">
                <Building2 size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">{selectedGym.name}</h3>
                <p className="text-sm text-[var(--text-secondary)]">Owner: {selectedGym.owner}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { l: 'Plan', v: selectedGym.plan },
                { l: 'Status', v: selectedGym.status },
                { l: 'Members', v: String(selectedGym.members) },
                { l: 'Monthly Revenue', v: selectedGym.revenue },
                { l: 'Email', v: selectedGym.email },
                { l: 'Joined', v: selectedGym.joined },
              ].map(d => (
                <div key={d.l}>
                  <p className="text-xs text-[var(--text-tertiary)]">{d.l}</p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{d.v}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" className="gap-1"><CheckCircle size={14} /> Activate</Button>
              <Button variant="danger" className="gap-1"><Ban size={14} /> Suspend</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
