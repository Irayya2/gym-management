import { Card, Badge, Button, Avatar, DataTable } from '@/components/ui';
import { Calendar, Users, Clock, CheckCircle } from 'lucide-react';

const classes = [
  { id: 1, name: 'HIIT Blast', time: 'Mon/Wed/Fri 8:00 AM', enrolled: 28, capacity: 30, status: 'Active' },
  { id: 2, name: 'CrossFit', time: 'Tue/Thu 10:00 AM', enrolled: 22, capacity: 25, status: 'Active' },
  { id: 3, name: 'Boxing', time: 'Mon/Thu 5:00 PM', enrolled: 12, capacity: 15, status: 'Active' },
];

const attendance = [
  { name: 'Alex Thompson', class: 'HIIT Blast', date: 'Today', time: '8:00 AM', status: 'Present' },
  { name: 'Jessica Lee', class: 'HIIT Blast', date: 'Today', time: '8:00 AM', status: 'Present' },
  { name: 'Ryan Murphy', class: 'CrossFit', date: 'Today', time: '10:00 AM', status: 'Absent' },
  { name: 'Daniel Kim', class: 'HIIT Blast', date: 'Today', time: '8:00 AM', status: 'Present' },
  { name: 'Emma Wilson', class: 'CrossFit', date: 'Today', time: '10:00 AM', status: 'Present' },
];

export default function ClassManagementPage() {
  const attendanceColumns = [
    { key: 'name', header: 'Member', render: (item: Record<string, unknown>) => (
      <div className="flex items-center gap-3"><Avatar name={String(item.name)} size="sm" /><span className="font-medium">{String(item.name)}</span></div>
    )},
    { key: 'class', header: 'Class' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => (
      <Badge variant={item.status === 'Present' ? 'success' : 'danger'}>{String(item.status)}</Badge>
    )},
    { key: 'action', header: '', render: (item: Record<string, unknown>) => (
      item.status === 'Absent' ? <Button size="sm" variant="outline">Mark Present</Button> : <CheckCircle size={18} className="text-emerald-500" />
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Class Management</h1>

      {/* My Classes */}
      <div className="grid md:grid-cols-3 gap-4">
        {classes.map(cls => (
          <Card key={cls.id} hover>
            <div className="flex items-center justify-between mb-3">
              <Badge variant="success">{cls.status}</Badge>
              <Calendar size={18} className="text-[var(--text-tertiary)]" />
            </div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">{cls.name}</h3>
            <div className="space-y-1.5 mt-3">
              <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><Clock size={14} />{cls.time}</div>
              <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><Users size={14} />{cls.enrolled}/{cls.capacity} enrolled</div>
            </div>
            <div className="mt-3 h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${cls.enrolled >= cls.capacity ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }} />
            </div>
          </Card>
        ))}
      </div>

      {/* Attendance Tracking */}
      <Card className="p-0">
        <div className="px-5 py-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <h3 className="font-semibold text-[var(--text-primary)]">Today's Attendance</h3>
          <Badge variant="info">{attendance.filter(a => a.status === 'Present').length}/{attendance.length} Present</Badge>
        </div>
        <DataTable columns={attendanceColumns} data={attendance} />
      </Card>
    </div>
  );
}
