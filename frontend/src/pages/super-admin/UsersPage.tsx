import { useState, useEffect } from 'react';
import { Card, Badge, Button, Input, DataTable, Modal } from '@/components/ui';
import { Search, UserCheck, UserX, Clock, User, CheckCircle, Filter, Shield, UserMinus } from 'lucide-react';

interface UserData {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  created_at: string;
}

function getAuthHeaders(): Record<string, string> {
  const stored = localStorage.getItem('biceps-user');
  if (stored) {
    const parsed = JSON.parse(stored);
    if (parsed.token) return { 'Authorization': `Bearer ${parsed.token}`, 'Content-Type': 'application/json' };
  }
  return { 'Content-Type': 'application/json' };
}

export default function UserManagementPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'ACTIVE' | 'REJECTED'>('ALL');
  
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);
  const [roleToAssign, setRoleToAssign] = useState('MEMBER');
  const [rejectReason, setRejectReason] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://127.0.0.1:5001/admin/users', {
        headers: getAuthHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (e) {
      console.error('Failed to fetch users', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleActionClick = (user: UserData, type: 'approve' | 'reject') => {
    setSelectedUser(user);
    setActionType(type);
    setActionModalOpen(true);
    setRoleToAssign(user.role || 'MEMBER');
    setRejectReason('');
  };

  const submitAction = async () => {
    if (!selectedUser || !actionType) return;

    const url = `http://127.0.0.1:5001/admin/${actionType}/${selectedUser.id}`;

    const payload = actionType === 'approve'
      ? { role: roleToAssign }
      : { reason: rejectReason };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setActionModalOpen(false);
        fetchUsers();
      } else {
        const data = await res.json();
        alert(data.message || 'Action failed');
      }
    } catch (e) {
      console.error('Action failed', e);
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || 
                         u.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || u.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      key: 'name', header: 'User Info', render: (item: any) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg flex items-center justify-center text-[var(--text-secondary)]">
            <User size={18} />
          </div>
          <div>
            <p className="font-medium text-[var(--text-primary)]">{item.name}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{item.email}</p>
          </div>
        </div>
      )
    },
    { key: 'role', header: 'Role', render: (item: any) => <Badge variant="default">{item.role}</Badge> },
    {
      key: 'status', header: 'Status', render: (item: any) => {
        if (item.status === 'PENDING') return <Badge variant="warning" className="gap-1 px-2 py-0.5"><Clock size={12} /> Pending</Badge>;
        if (item.status === 'ACTIVE') return <Badge variant="success" className="gap-1 px-2 py-0.5"><CheckCircle size={12} /> Approved</Badge>;
        if (item.status === 'REJECTED') return <Badge variant="danger" className="gap-1 px-2 py-0.5"><UserMinus size={12} /> Rejected</Badge>;
        return <Badge variant="default">{item.status}</Badge>;
      }
    },
    {
      key: 'created_at', header: 'Joined Date', render: (item: any) => (
        <span className="text-sm text-[var(--text-secondary)]">
          {new Date(item.created_at).toLocaleDateString()}
        </span>
      )
    },
    {
      key: 'actions', header: 'Actions', render: (item: any) => (
        item.status === 'PENDING' ? (
          <div className="flex gap-2">
            <Button size="sm" onClick={() => handleActionClick(item, 'approve')} className="bg-green-500 hover:bg-green-600 text-[var(--text-primary)] gap-1 flex items-center px-3 py-1 text-xs">
              <UserCheck size={14} /> Approve
            </Button>
            <Button size="sm" variant="danger" onClick={() => handleActionClick(item, 'reject')} className="gap-1 flex items-center px-3 py-1 text-xs">
              <UserX size={14} /> Reject
            </Button>
          </div>
        ) : (
          <span className="text-xs text-[var(--text-tertiary)] italic">Managed</span>
        )
      )
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">User Management</h1>
          <p className="text-sm text-[var(--text-secondary)]">View and manage all registered users across the platform</p>
        </div>
        <div className="flex bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg p-1">
          {['ALL', 'ACTIVE', 'PENDING', 'REJECTED'].map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f as any)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                statusFilter === f 
                  ? 'bg-primary-500 text-white shadow-sm' 
                  : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {f === 'ACTIVE' ? 'APPROVED' : f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: users.length, icon: <User size={16} />, color: 'text-blue-500' },
          { label: 'Approved', value: users.filter(u => u.status === 'ACTIVE').length, icon: <CheckCircle size={16} />, color: 'text-green-500' },
          { label: 'Pending', value: users.filter(u => u.status === 'PENDING').length, icon: <Clock size={16} />, color: 'text-amber-500' },
          { label: 'Rejected', value: users.filter(u => u.status === 'REJECTED').length, icon: <UserMinus size={16} />, color: 'text-red-500' },
        ].map((stat, i) => (
          <Card key={i} className="py-3 px-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-[var(--text-tertiary)] font-medium mb-1">{stat.label}</p>
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`p-2 rounded-lg bg-[var(--bg-secondary)] ${stat.color} opacity-80 shadow-sm`}>
              {stat.icon}
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-0">
        <div className="p-4 border-b border-[var(--border-color)] flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
            <input
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
            <Filter size={14} />
            <span>Showing {filteredUsers.length} users</span>
          </div>
        </div>
        {loading ? (
          <div className="p-12 text-center flex flex-col items-center gap-3">
             <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
             <p className="text-[var(--text-tertiary)]">Refreshing user list...</p>
          </div>
        ) : filteredUsers.length > 0 ? (
          <DataTable columns={columns} data={filteredUsers as any} />
        ) : (
          <div className="p-12 text-center flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-tertiary)]">
              <User size={32} />
            </div>
            <p className="text-[var(--text-secondary)]">No users found matching these criteria.</p>
          </div>
        )}
      </Card>

      {/* Action Modal */}
      <Modal isOpen={actionModalOpen} onClose={() => setActionModalOpen(false)} title={actionType === 'approve' ? "Approve User" : "Reject User"}>
        {selectedUser && (
          <div className="space-y-6">
            <div className="bg-[var(--bg-secondary)] p-4 rounded-xl border border-[var(--border-color)]">
              <p className="font-semibold text-[var(--text-primary)]">{selectedUser.name}</p>
              <p className="text-sm text-[var(--text-secondary)]">{selectedUser.email}</p>
            </div>

            {actionType === 'approve' ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[var(--text-secondary)] mb-1">
                   <Shield size={16} className="text-primary-500" />
                   <label className="text-sm font-semibold">Assign System Role</label>
                </div>
                <select 
                  className="w-full h-11 px-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 appearance-none"
                  value={roleToAssign}
                  onChange={(e) => setRoleToAssign(e.target.value)}
                >
                  <option value="MEMBER">Member (Default)</option>
                  <option value="TRAINER">Trainer</option>
                  <option value="STAFF">Staff</option>
                  <option value="GYM_ADMIN">Gym Admin</option>
                  <option value="SUPER_ADMIN">Super Admin</option>
                </select>
                <p className="text-[11px] text-[var(--text-tertiary)] bg-primary-500/5 p-2 rounded border border-primary-500/10 italic">
                  Approving will grant this user access to their respective portal immediately. They will receive an email confirmation.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="text-sm font-semibold text-[var(--text-primary)]">Reason for Rejection</label>
                <textarea 
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 min-h-[100px]"
                  placeholder="Explain why the registration was rejected..."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={() => setActionModalOpen(false)}>Cancel</Button>
              <Button 
                className={actionType === 'approve' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-red-600 hover:bg-red-700 text-white'}
                onClick={submitAction}
              >
                {actionType === 'approve' ? 'Confirm Approval' : 'Reject Account'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
