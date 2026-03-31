import { Card, Badge, DataTable } from '@/components/ui';
import { Download, CreditCard } from 'lucide-react';

const payments = [
  { id: 'INV-2026-003', date: 'Mar 5, 2026', description: 'Premium Membership - Monthly', amount: '₹4,067.00', status: 'Paid', method: 'Visa •••• 4242' },
  { id: 'INV-2026-002', date: 'Feb 5, 2026', description: 'Premium Membership - Monthly', amount: '₹4,067.00', status: 'Paid', method: 'Visa •••• 4242' },
  { id: 'INV-2026-001', date: 'Jan 5, 2026', description: 'Premium Membership - Monthly', amount: '₹4,067.00', status: 'Paid', method: 'Visa •••• 4242' },
  { id: 'INV-2025-012', date: 'Dec 5, 2025', description: 'Premium Membership - Monthly', amount: '₹4,067.00', status: 'Paid', method: 'Visa •••• 4242' },
  { id: 'INV-2025-011', date: 'Nov 5, 2025', description: 'Premium Membership + PT Session', amount: '₹7,387.00', status: 'Paid', method: 'Visa •••• 4242' },
  { id: 'INV-2025-010', date: 'Oct 5, 2025', description: 'Premium Membership - Monthly', amount: '₹4,067.00', status: 'Refunded', method: 'Visa •••• 4242' },
];

export default function PaymentsPage() {
  const columns = [
    { key: 'id', header: 'Invoice' },
    { key: 'date', header: 'Date' },
    { key: 'description', header: 'Description' },
    { key: 'amount', header: 'Amount', render: (item: Record<string, unknown>) => <span className="font-semibold">{String(item.amount)}</span> },
    { key: 'method', header: 'Method', render: (item: Record<string, unknown>) => (
      <span className="flex items-center gap-1.5 text-sm"><CreditCard size={14} className="text-[var(--text-tertiary)]" />{String(item.method)}</span>
    )},
    { key: 'status', header: 'Status', render: (item: Record<string, unknown>) => (
      <Badge variant={item.status === 'Paid' ? 'success' : 'warning'}>{String(item.status)}</Badge>
    )},
    { key: 'action', header: '', render: () => (
      <button className="p-1.5 rounded hover:bg-[var(--hover-bg)] text-[var(--text-tertiary)] hover:text-primary-500 cursor-pointer"><Download size={16} /></button>
    )},
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Payment History</h1>

      <div className="grid grid-cols-3 gap-4">
        {[
          { l: 'Total Paid', v: '₹27,722', c: 'text-green-500' },
          { l: 'Last Payment', v: '₹4,067.00', c: 'text-[var(--text-primary)]' },
          { l: 'Next Payment', v: 'Apr 5, 2026', c: 'text-primary-500' },
        ].map(s => (
          <Card key={s.l} className="text-center py-4">
            <p className={`text-2xl font-bold ${s.c}`}>{s.v}</p>
            <p className="text-sm text-[var(--text-tertiary)]">{s.l}</p>
          </Card>
        ))}
      </div>

      <Card className="p-0">
        <div className="px-5 py-4 border-b border-[var(--border-color)]">
          <h3 className="font-semibold text-[var(--text-primary)]">Invoices</h3>
        </div>
        <DataTable columns={columns} data={payments} />
      </Card>
    </div>
  );
}
