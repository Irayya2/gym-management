import { useState } from 'react';
import { Card, Badge, Button, Avatar, DataTable, Modal, Input } from '@/components/ui';
import { Plus, Search } from 'lucide-react';

const trainers = [
  { id: 1, name: 'Chris Hemsworth', specialization: 'Strength & Conditioning', email: 'chris@fitzone.com', status: 'Active', members: 28, classes: 'HIIT, CrossFit', schedule: 'Mon-Fri' },
  { id: 2, name: 'Maya Johnson', specialization: 'Yoga & Pilates', email: 'maya@fitzone.com', status: 'Active', members: 22, classes: 'Yoga, Pilates', schedule: 'Mon-Sat' },
  { id: 3, name: 'James Park', specialization: 'Boxing & MMA', email: 'james@fitzone.com', status: 'Active', members: 18, classes: 'Boxing, Kickboxing', schedule: 'Tue-Sat' },
  { id: 4, name: 'Nina Rodriguez', specialization: 'Cardio & Dance', email: 'nina@fitzone.com', status: 'On Leave', members: 15, classes: 'Zumba, Spin', schedule: 'Mon-Thu' },
];

export default function TrainersPage() {
  const [trainersData, setTrainersData] = useState(trainers);
  const [searchQuery, setSearchQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Form State
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newSpecialization, setNewSpecialization] = useState('');
  const [newClasses, setNewClasses] = useState('');
  
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleAddTrainer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return;

    const newTrainer = {
      id: Date.now(),
      name: newName,
      specialization: newSpecialization || 'General Fitness',
      email: newEmail,
      status: 'Active',
      members: 0,
      classes: newClasses || 'None',
      schedule: 'Mon-Fri',
    };

    setTrainersData([newTrainer, ...trainersData]);
    setAddOpen(false);
    showToast(`Successfully added ${newName}`);
    setNewName('');
    setNewEmail('');
    setNewSpecialization('');
    setNewClasses('');
  };

  const filteredTrainers = trainersData.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.specialization.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.classes.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
        <div><h1 className="text-2xl font-bold text-[var(--text-primary)]">Trainer Management</h1><p className="text-sm text-[var(--text-secondary)]">Manage your training staff</p></div>
        <Button className="gap-2" onClick={() => setAddOpen(true)}><Plus size={16} /> Add Trainer</Button>
      </div>
      
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl animate-fade-in border bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
          <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[8px] text-white">✓</span>
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <div className="flex justify-end">
        <Input 
          placeholder="Search trainers..." 
          icon={<Search size={16} />} 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-sm" 
          id="search-trainers" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredTrainers.map(t => (
          <Card key={t.id} hover className="text-center">
            <Avatar name={t.name} size="lg" className="mx-auto mb-3" />
            <h3 className="font-semibold text-[var(--text-primary)]">{t.name}</h3>
            <p className="text-sm text-primary-500">{t.specialization}</p>
            <div className="flex justify-center gap-4 mt-3">
              <div className="text-center"><p className="text-lg font-bold text-[var(--text-primary)]">{t.members}</p><p className="text-xs text-[var(--text-tertiary)]">Members</p></div>
              <div className="text-center"><p className="text-lg font-bold text-[var(--text-primary)]">{t.classes.split(', ').length}</p><p className="text-xs text-[var(--text-tertiary)]">Classes</p></div>
            </div>
            <Badge variant={t.status === 'Active' ? 'success' : 'warning'} className="mt-2">{t.status}</Badge>
          </Card>
        ))}
      </div>
      <Card className="p-0"><DataTable columns={columns} data={filteredTrainers} /></Card>

      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Trainer" size="md">
        <form className="space-y-4" onSubmit={handleAddTrainer}>
          <Input label="Full Name" placeholder="e.g. Chris Hemsworth" id="tran-name" value={newName} onChange={e => setNewName(e.target.value)} required />
          <Input label="Email Address" type="email" placeholder="e.g. chris@fitzone.com" id="tran-email" value={newEmail} onChange={e => setNewEmail(e.target.value)} required />
          <Input label="Specialization" placeholder="e.g. Strength & Conditioning" id="tran-spec" value={newSpecialization} onChange={e => setNewSpecialization(e.target.value)} />
          <Input label="Classes (comma separated)" placeholder="e.g. HIIT, CrossFit" id="tran-class" value={newClasses} onChange={e => setNewClasses(e.target.value)} />
          <div className="flex gap-2 pt-2 border-t border-[var(--border-color)]">
            <Button type="submit" className="flex-1" disabled={!newName || !newEmail}>Add Trainer</Button>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
