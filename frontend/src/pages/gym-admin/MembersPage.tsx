import { useState } from 'react';
import { Card, Badge, Button, Input, DataTable, Modal, Avatar, Tabs, Select } from '@/components/ui';
import { Search, UserPlus, CreditCard, Users, AlertTriangle, DollarSign, RefreshCw, XCircle, Eye } from 'lucide-react';

// ── Member Data ──────────────────────────────────────
const members = [
  { id: 1, name: 'Alex Thompson', email: 'alex@email.com', phone: '+1 555-0101', plan: 'Premium', status: 'Active', joined: 'Jan 5, 2025', expiry: 'Jan 5, 2027', lastPayment: 'Mar 5, 2026', attendance: '92%' },
  { id: 2, name: 'Jessica Lee', email: 'jessica@email.com', phone: '+1 555-0102', plan: 'Basic', status: 'Active', joined: 'Mar 12, 2025', expiry: 'Mar 12, 2026', lastPayment: 'Mar 12, 2026', attendance: '87%' },
  { id: 3, name: 'Ryan Murphy', email: 'ryan@email.com', phone: '+1 555-0103', plan: 'Premium', status: 'Active', joined: 'Nov 20, 2024', expiry: 'Nov 20, 2026', lastPayment: 'Feb 20, 2026', attendance: '95%' },
  { id: 4, name: 'Sofia Garcia', email: 'sofia@email.com', phone: '+1 555-0104', plan: 'Standard', status: 'Expired', joined: 'Jun 8, 2024', expiry: 'Jun 8, 2025', lastPayment: 'May 8, 2025', attendance: '45%' },
  { id: 5, name: 'Daniel Kim', email: 'daniel@email.com', phone: '+1 555-0105', plan: 'Premium', status: 'Active', joined: 'Feb 28, 2025', expiry: 'Feb 28, 2027', lastPayment: 'Feb 28, 2026', attendance: '88%' },
  { id: 6, name: 'Emma Wilson', email: 'emma@email.com', phone: '+1 555-0106', plan: 'Standard', status: 'Active', joined: 'Aug 15, 2024', expiry: 'Aug 15, 2026', lastPayment: 'Feb 15, 2026', attendance: '76%' },
  { id: 7, name: 'Brandon Davis', email: 'brandon@email.com', phone: '+1 555-0107', plan: 'Basic', status: 'Frozen', joined: 'Oct 3, 2024', expiry: 'Oct 3, 2025', lastPayment: 'Jul 3, 2025', attendance: '32%' },
  { id: 8, name: 'Olivia Martinez', email: 'olivia@email.com', phone: '+1 555-0108', plan: 'VIP', status: 'Active', joined: 'Dec 1, 2024', expiry: 'Dec 1, 2026', lastPayment: 'Mar 1, 2026', attendance: '91%' },
];

// ── Subscription Data ────────────────────────────────
const subscriptions = [
  { id: 1, member: 'Alex Thompson', plan: 'Premium', billing: 'Monthly', amount: '₹4,067', status: 'Active', autoRenew: true, startDate: 'Jan 5, 2025', nextBilling: 'Apr 5, 2026' },
  { id: 2, member: 'Jessica Lee', plan: 'Basic', billing: 'Monthly', amount: '₹1,577', status: 'Active', autoRenew: true, startDate: 'Mar 12, 2025', nextBilling: 'Apr 12, 2026' },
  { id: 3, member: 'Ryan Murphy', plan: 'Premium', billing: 'Yearly', amount: '₹41,417', status: 'Active', autoRenew: false, startDate: 'Nov 20, 2024', nextBilling: 'Nov 20, 2026' },
  { id: 4, member: 'Sofia Garcia', plan: 'Standard', billing: 'Monthly', amount: '₹2,407', status: 'Expired', autoRenew: false, startDate: 'Jun 8, 2024', nextBilling: '—' },
  { id: 5, member: 'Daniel Kim', plan: 'Premium', billing: 'Quarterly', amount: '₹10,707', status: 'Active', autoRenew: true, startDate: 'Feb 28, 2025', nextBilling: 'May 28, 2026' },
  { id: 6, member: 'Emma Wilson', plan: 'Standard', billing: 'Monthly', amount: '₹2,407', status: 'Active', autoRenew: true, startDate: 'Aug 15, 2024', nextBilling: 'Apr 15, 2026' },
  { id: 7, member: 'Brandon Davis', plan: 'Basic', billing: 'Monthly', amount: '₹1,577', status: 'Frozen', autoRenew: false, startDate: 'Oct 3, 2024', nextBilling: '—' },
  { id: 8, member: 'Olivia Martinez', plan: 'VIP', billing: 'Monthly', amount: '₹7,387', status: 'Active', autoRenew: true, startDate: 'Dec 1, 2024', nextBilling: 'Apr 1, 2026' },
];

export default function MembersPage() {
  const [membersData, setMembersData] = useState(members);
  const [subsData, setSubsData] = useState(subscriptions);

  const [activeTab, setActiveTab] = useState(0);
  const [addOpen, setAddOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<(typeof members)[0] | null>(null);

  // Search State
  const [memberSearch, setMemberSearch] = useState('');
  const [subSearch, setSubSearch] = useState('');
  const [subFilter, setSubFilter] = useState('All');
  
  const [toast, setToast] = useState('');
  
  // Form State
  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newPlan, setNewPlan] = useState('Premium');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFirstName || !newEmail) return;

    const newName = `${newFirstName} ${newLastName}`.trim();
    const mockMember = {
      id: Date.now(),
      name: newName,
      email: newEmail,
      phone: newPhone || '+1 555-0000',
      plan: newPlan.charAt(0).toUpperCase() + newPlan.slice(1),
      status: 'Active',
      joined: 'Today',
      expiry: 'Next Year',
      lastPayment: 'Today',
      attendance: '100%',
    };

    setMembersData([mockMember, ...membersData]);
    setAddOpen(false);
    showToast(`Successfully added ${newName}`);
    setNewFirstName('');
    setNewLastName('');
    setNewEmail('');
    setNewPhone('');
  };

  const filteredMembers = membersData.filter(m => 
    m.name.toLowerCase().includes(memberSearch.toLowerCase()) || 
    m.email.toLowerCase().includes(memberSearch.toLowerCase())
  );

  const filteredSubs = subsData.filter(s => {
    const matchesSearch = s.member.toLowerCase().includes(subSearch.toLowerCase()) || s.plan.toLowerCase().includes(subSearch.toLowerCase());
    const matchesStatus = subFilter === 'All' || s.status === subFilter;
    return matchesSearch && matchesStatus;
  });

  // ── Member Columns ─────────────────────────────────
  const memberColumns = [
    { key: 'name', header: 'Member', render: (item: Record<string, unknown>) => (
      <div className="flex items-center gap-3">
        <Avatar name={String(item.name)} size="sm" />
        <div><p className="font-medium">{String(item.name)}</p><p className="text-xs text-[var(--text-tertiary)]">{String(item.email)}</p></div>
      </div>
    )},
    { key: 'plan', header: 'Plan', render: (item: Record<string, unknown>) => (
      <Badge variant={item.plan === 'VIP' ? 'warning' : 'info'}>{String(item.plan)}</Badge>
    )},
    { key: 'status', header: 'Sub Status', render: (item: Record<string, unknown>) => (
      <Badge variant={item.status === 'Active' ? 'success' : item.status === 'Expired' ? 'danger' : 'warning'}>{String(item.status)}</Badge>
    )},
    { key: 'expiry', header: 'Expiry Date' },
    { key: 'lastPayment', header: 'Last Payment' },
    { key: 'attendance', header: 'Attendance' },
    { key: 'actions', header: '', render: (item: Record<string, unknown>) => (
      <button className="p-1.5 rounded-lg hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] hover:text-primary-500 transition-colors cursor-pointer"
        onClick={() => { setSelectedMember(members.find(m => m.name === item.name) ?? null); setDetailOpen(true); }}>
        <Eye size={16} />
      </button>
    )},
  ];

  // ── Subscription Columns ───────────────────────────
  const subColumns = [
    { key: 'member', header: 'Member', render: (item: Record<string, unknown>) => (
      <div className="flex items-center gap-3">
        <Avatar name={String(item.member)} size="sm" />
        <span className="font-medium">{String(item.member)}</span>
      </div>
    )},
    { key: 'plan', header: 'Plan', render: (item: Record<string, unknown>) => (
      <Badge variant={item.plan === 'VIP' ? 'warning' : 'info'}>{String(item.plan)}</Badge>
    )},
    { key: 'billing', header: 'Cycle' },
    { key: 'amount', header: 'Amount', render: (item: Record<string, unknown>) => (
      <span className="font-semibold text-[var(--text-primary)]">{String(item.amount)}</span>
    )},
    { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => (
      <Badge variant={item.status === 'Active' ? 'success' : item.status === 'Expired' ? 'danger' : 'warning'}>{String(item.status)}</Badge>
    )},
    { key: 'autoRenew', header: 'Auto-Renew', render: (item: Record<string, unknown>) => (
      <span className={`text-xs font-medium ${item.autoRenew ? 'text-emerald-500' : 'text-[var(--text-tertiary)]'}`}>{item.autoRenew ? '✓ On' : '✗ Off'}</span>
    )},
    { key: 'nextBilling', header: 'Next Billing' },
    { key: 'actions', header: '', render: (item: Record<string, unknown>) => (
      <div className="flex gap-1">
        {item.status === 'Active' ? (
          <button className="p-1.5 rounded hover:bg-red-500/10 text-red-500 cursor-pointer" title="Cancel"><XCircle size={15} /></button>
        ) : (
          <button className="p-1.5 rounded hover:bg-emerald-500/10 text-emerald-500 cursor-pointer" title="Renew"><RefreshCw size={15} /></button>
        )}
      </div>
    )},
  ];

  const stats = [
    { l: 'Total Members', v: '342', c: 'text-primary-500', icon: <Users size={20} className="text-primary-500" /> },
    { l: 'Active Subscriptions', v: '298', c: 'text-emerald-500', icon: <CreditCard size={20} className="text-emerald-500" /> },
    { l: 'Expiring Soon', v: '12', c: 'text-amber-500', icon: <AlertTriangle size={20} className="text-amber-500" /> },
    { l: 'Revenue / Month', v: '₹12.28L', c: 'text-accent-500', icon: <DollarSign size={20} className="text-accent-500" /> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Members & Subscriptions</h1>
          <p className="text-sm text-[var(--text-secondary)]">Manage members, plans, and billing</p>
        </div>
        <Button className="gap-2" onClick={() => setAddOpen(true)}><UserPlus size={16} /> Add Member</Button>
      </div>

      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl animate-fade-in border bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
          <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[8px] text-white">✓</span>
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <Card key={s.l} className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${s.c.replace('text-', 'bg-').replace('500', '500/10')}`}>{s.icon}</div>
            <div><p className={`text-2xl font-bold ${s.c}`}>{s.v}</p><p className="text-sm text-[var(--text-tertiary)]">{s.l}</p></div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs tabs={['Members', 'Subscriptions']} active={activeTab} onChange={setActiveTab} />

      {/* Tab Content */}
      {activeTab === 0 ? (
        <Card className="p-0">
          <div className="p-4 border-b border-[var(--border-color)]">
            <Input 
              placeholder="Search members..." 
              icon={<Search size={16} />} 
              value={memberSearch}
              onChange={(e) => setMemberSearch(e.target.value)}
              className="max-w-sm" 
              id="search-members" 
            />
          </div>
          <DataTable columns={memberColumns} data={filteredMembers} />
        </Card>
      ) : (
        <Card className="p-0">
          <div className="p-4 border-b border-[var(--border-color)] flex flex-col sm:flex-row gap-3">
            <Input 
              placeholder="Search subscriptions..." 
              icon={<Search size={16} />} 
              value={subSearch}
              onChange={(e) => setSubSearch(e.target.value)}
              className="max-w-sm" 
              id="search-subs" 
            />
            <div className="flex gap-2 ml-auto">
              {['All', 'Active', 'Expired', 'Frozen'].map(f => (
                <button 
                  key={f} 
                  onClick={() => setSubFilter(f)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${subFilter === f ? 'bg-primary-500 text-white border-primary-500' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <DataTable columns={subColumns} data={filteredSubs} />
        </Card>
      )}

      {/* Add Member Modal */}
      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Member" size="lg">
        <form className="space-y-4" onSubmit={handleAddMember}>
          <div className="grid grid-cols-2 gap-4">
            <Input label="First Name" placeholder="John" id="mem-first" value={newFirstName} onChange={e => setNewFirstName(e.target.value)} required />
            <Input label="Last Name" placeholder="Doe" id="mem-last" value={newLastName} onChange={e => setNewLastName(e.target.value)} required />
          </div>
          <Input label="Email" type="email" placeholder="john@email.com" id="mem-email" value={newEmail} onChange={e => setNewEmail(e.target.value)} required />
          <Input label="Phone" placeholder="+1 555-0100" id="mem-phone" value={newPhone} onChange={e => setNewPhone(e.target.value)} />
          <Select label="Subscription Plan" value={newPlan} onChange={e => setNewPlan(e.target.value)} options={[
            { value: 'basic', label: 'Basic — ₹1,577/mo' },
            { value: 'standard', label: 'Standard — ₹2,407/mo' },
            { value: 'premium', label: 'Premium — ₹4,067/mo' },
            { value: 'vip', label: 'VIP — ₹7,387/mo' },
          ]} />
          <Select label="Billing Cycle" options={[
            { value: 'monthly', label: 'Monthly' },
            { value: 'quarterly', label: 'Quarterly' },
            { value: 'yearly', label: 'Yearly' },
          ]} />
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1" disabled={!newFirstName || !newEmail}>Add Member</Button>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>

      {/* Member Detail Modal */}
      <Modal isOpen={detailOpen} onClose={() => setDetailOpen(false)} title="Member Details" size="lg">
        {selectedMember && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={selectedMember.name} size="lg" />
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{selectedMember.name}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{selectedMember.email} · {selectedMember.phone}</p>
              </div>
              <Badge variant={selectedMember.status === 'Active' ? 'success' : selectedMember.status === 'Expired' ? 'danger' : 'warning'} className="ml-auto">
                {selectedMember.status}
              </Badge>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { l: 'Plan', v: selectedMember.plan },
                { l: 'Joined', v: selectedMember.joined },
                { l: 'Expiry', v: selectedMember.expiry },
                { l: 'Attendance', v: selectedMember.attendance },
              ].map(d => (
                <div key={d.l} className="bg-[var(--bg-secondary)] rounded-lg p-3 text-center">
                  <p className="text-xs text-[var(--text-tertiary)]">{d.l}</p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] mt-1">{d.v}</p>
                </div>
              ))}
            </div>
            {/* Subscription History */}
            <div>
              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Subscription History</h4>
              <div className="space-y-2">
                {[
                  { plan: selectedMember.plan, date: `${selectedMember.joined} — ${selectedMember.expiry}`, amount: selectedMember.plan === 'Premium' ? '₹4,067/mo' : selectedMember.plan === 'VIP' ? '₹7,387/mo' : selectedMember.plan === 'Standard' ? '₹2,407/mo' : '₹1,577/mo', st: selectedMember.status },
                  { plan: 'Basic', date: 'Jan 2024 — Jun 2024', amount: '₹1,577/mo', st: 'Completed' },
                ].map((h, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 px-3 bg-[var(--bg-secondary)] rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="info">{h.plan}</Badge>
                      <span className="text-sm text-[var(--text-secondary)]">{h.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-[var(--text-primary)]">{h.amount}</span>
                      <Badge variant={h.st === 'Active' ? 'success' : h.st === 'Completed' ? 'default' : 'danger'}>{h.st}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
