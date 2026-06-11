import { useState, useEffect } from 'react';
import { Card, Badge, Button, Input, DataTable, Modal } from '@/components/ui';
import { Search, UserCheck, UserX, Clock, User, CheckCircle } from 'lucide-react';

interface PendingUser {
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

export default function PendingUsersPage() {
  const [users, setUsers] = useState<PendingUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<PendingUser | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);
  const [roleToAssign, setRoleToAssign] = useState('MEMBER');
  const [rejectReason, setRejectReason] = useState('');

  const fetchPendingUsers = async () => {
    try {
      const res = await fetch('http://127.0.0.1:5001/api/super-admin/pending-users', {
        headers: getAuthHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (e) {
      console.error('Failed to fetch pending users', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  const handleActionClick = (user: PendingUser, type: 'approve' | 'reject') => {
    setSelectedUser(user);
    setActionType(type);
    setActionModalOpen(true);
    setRoleToAssign(user.role || 'MEMBER');
    setRejectReason('');
  };

  const submitAction = async () => {
    if (!selectedUser || !actionType) return;

    const url = `http://127.0.0.1:5001/api/super-admin/users/${selectedUser.id}/${actionType}`;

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
        fetchPendingUsers();
      } else {
        const data = await res.json();
        alert(data.message || 'Action failed');
      }
    } catch (e) {
      console.error('Action failed', e);
    }
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'name', header: 'User Info', render: (item: Record<string, unknown>) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg flex items-center justify-center text-[var(--text-secondary)]">
            <User size={18} />
          </div>
          <div>
            <p className="font-medium text-[var(--text-primary)]">{String(item.name)}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{String(item.email)}</p>
          </div>
        </div>
      )
    },
    { key: 'role', header: 'Requested Role', render: (item: Record<string, unknown>) => <Badge variant="default">{String(item.role)}</Badge> },
    {
      key: 'status', header: 'Status', render: () => (
        <Badge variant="warning" className="gap-1"><Clock size={12} /> Pending</Badge>
      )
    },
    {
      key: 'created_at', header: 'Registered On', render: (item: Record<string, unknown>) => (
        <span className="text-sm text-[var(--text-secondary)]">
          {new Date(String(item.created_at)).toLocaleDateString()}
        </span>
      )
    },
    {
      key: 'actions', header: 'Actions', render: (item: Record<string, unknown>) => (
        <div className="flex gap-2">
          <Button size="sm" onClick={() => handleActionClick(item as unknown as PendingUser, 'approve')} className="bg-green-500 hover:bg-green-600 text-[var(--text-primary)] gap-1 flex items-center">
            <UserCheck size={14} /> Approve
          </Button>
          <Button size="sm" variant="danger" onClick={() => handleActionClick(item as unknown as PendingUser, 'reject')} className="gap-1 flex items-center">
            <UserX size={14} /> Reject
          </Button>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Pending Approvals</h1>
          <p className="text-sm text-[var(--text-secondary)]">Review and manage new user registrations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="text-center py-4">
          <p className="text-2xl font-bold text-amber-500">{users.length}</p>
          <p className="text-sm text-[var(--text-tertiary)]">Awaiting Approval</p>
        </Card>
      </div>

      <Card className="p-0">
        <div className="p-4 border-b border-[var(--border-color)]">
          <Input
            placeholder="Search pending users..."
            icon={<Search size={16} />}
            className="max-w-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="search-pending"
          />
        </div>
        {loading ? (
          <div className="p-8 text-center text-[var(--text-secondary)]">Loading...</div>
        ) : filteredUsers.length > 0 ? (
          <DataTable columns={columns} data={filteredUsers as unknown as Record<string, unknown>[]} />
        ) : (
          <div className="p-8 text-center flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-[var(--bg-secondary)] flex flex-col items-center justify-center text-[var(--text-tertiary)]">
              <CheckCircle size={28} />
            </div>
            <p className="text-[var(--text-secondary)]">No pending users right now. You are all caught up!</p>
          </div>
        )}
      </Card>

      {/* Action Modal */}
      <Modal isOpen={actionModalOpen} onClose={() => setActionModalOpen(false)} title={actionType === 'approve' ? "Approve User" : "Reject User"}>
        {selectedUser && (
          <div className="space-y-6">
            <div className="bg-[var(--bg-secondary)] p-4 rounded-xl">
              <p className="font-medium text-[var(--text-primary)]">{selectedUser.name}</p>
              <p className="text-sm text-[var(--text-secondary)]">{selectedUser.email}</p>
            </div>

            {actionType === 'approve' ? (
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--text-secondary)] block">Assign Role</label>
                <select
                  className="w-full h-10 px-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  value={roleToAssign}
                  onChange={(e) => setRoleToAssign(e.target.value)}
                >
                  <option value="MEMBER">Member</option>
                  <option value="TRAINER">Trainer</option>
                  <option value="STAFF">Staff</option>
                  <option value="GYM_ADMIN">Gym Admin</option>
                  <option value="GYM_WORKER">Gym Worker</option>
                  <option value="SUPER_ADMIN">Super Admin</option>
                </select>
                <p className="text-xs text-[var(--text-tertiary)] mt-1">This user will receive an email containing their assigned role.</p>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--text-secondary)] block">Reason for Rejection (Optional)</label>
                <Input
                  placeholder="e.g. Invalid information provided"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  id="reject-reason"
                />
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={() => setActionModalOpen(false)}>Cancel</Button>
              <Button
                className={actionType === 'approve' ? 'bg-green-500 hover:bg-green-600 text-[var(--text-primary)] border-green-500' : 'bg-red-500 hover:bg-red-600 text-[var(--text-primary)] border-red-500'}
                onClick={submitAction}
              >
                {actionType === 'approve' ? 'Approve & Notify' : 'Reject Account'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}


