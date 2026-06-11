import { type ReactNode } from 'react';
import { clsx } from 'clsx';

// ─── Button ─────────────────────────────────────────
interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  fullWidth?: boolean;
}

export function Button({ children, variant = 'primary', size = 'md', className, onClick, type = 'button', disabled, fullWidth }: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        fullWidth && 'w-full',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'lg' && 'px-7 py-3 text-base',
        variant === 'primary' && 'bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-500/25',
        variant === 'secondary' && 'gradient-accent text-white hover:opacity-90 shadow-lg shadow-accent-500/25',
        variant === 'outline' && 'border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--hover-bg)]',
        variant === 'ghost' && 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)] hover:text-[var(--text-primary)]',
        variant === 'danger' && 'bg-danger-500 text-white hover:opacity-90',
        variant === 'blue' && 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/25',
        className
      )}
    >
      {children}
    </button>
  );
}

// ─── Card ───────────────────────────────────────────
interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div className={clsx(
      'bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 transition-all duration-300',
      hover && 'hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/5 cursor-pointer',
      className
    )}>
      {children}
    </div>
  );
}

// ─── Input ──────────────────────────────────────────
interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: ReactNode;
  className?: string;
  id?: string;
}

export function Input({ label, placeholder, type = 'text', value, onChange, icon, className, id }: InputProps) {
  return (
    <div className={clsx('space-y-1.5', className)}>
      {label && <label htmlFor={id} className="block text-sm font-medium text-[var(--text-secondary)]">{label}</label>}
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]">{icon}</span>}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={clsx(
            'w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)]',
            'px-4 py-2.5 text-sm placeholder:text-[var(--text-tertiary)]',
            'focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500',
            'transition-all duration-200',
            icon && 'pl-10'
          )}
        />
      </div>
    </div>
  );
}

// ─── Badge ──────────────────────────────────────────
interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      variant === 'default' && 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]',
      variant === 'success' && 'bg-green-500/10 text-green-500',
      variant === 'warning' && 'bg-yellow-500/10 text-yellow-500',
      variant === 'danger' && 'bg-red-500/10 text-red-500',
      variant === 'info' && 'bg-blue-500/10 text-blue-500',
      className
    )}>
      {children}
    </span>
  );
}

// ─── StatCard ───────────────────────────────────────
interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative';
  icon: ReactNode;
  iconBg?: string;
}

export function StatCard({ title, value, change, changeType, icon, iconBg = 'bg-primary-500/10' }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--text-secondary)]">{title}</p>
          <p className="text-2xl font-bold mt-1 text-[var(--text-primary)]">{value}</p>
          {change && (
            <p className={clsx('text-sm mt-1 font-medium', changeType === 'positive' ? 'text-green-500' : 'text-red-500')}>
              {change}
            </p>
          )}
        </div>
        <div className={clsx('p-3 rounded-lg', iconBg)}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// ─── Modal ──────────────────────────────────────────
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={clsx(
        'relative bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-2xl animate-fade-in',
        size === 'sm' && 'max-w-sm w-full',
        size === 'md' && 'max-w-lg w-full',
        size === 'lg' && 'max-w-2xl w-full',
      )}>
        <div className="flex items-center justify-between p-5 border-b border-[var(--border-color)]">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button onClick={onClose} className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer">✕</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

// ─── Table ──────────────────────────────────────────
interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (item: T) => void;
}

export function DataTable<T extends Record<string, unknown>>({ columns, data, onRowClick }: TableProps<T>) {
  return (
    <div className="table-container overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[var(--border-color)]">
            {columns.map(col => (
              <th key={col.key} className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <tr key={i} className="table-row border-b border-[var(--border-color)] last:border-0 cursor-pointer transition-colors" onClick={() => onRowClick?.(item)}>
              {columns.map(col => (
                <td key={col.key} className="px-5 py-4 text-sm text-[var(--text-primary)]">
                  {col.render ? col.render(item) : String(item[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Avatar ─────────────────────────────────────────
interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const sizeClass = size === 'sm' ? 'w-8 h-8 text-xs' : size === 'md' ? 'w-10 h-10 text-sm' : 'w-14 h-14 text-base';
  return src ? (
    <img src={src} alt={name} className={clsx('rounded-full object-cover', sizeClass, className)} />
  ) : (
    <div className={clsx('rounded-full gradient-primary flex items-center justify-center text-white font-semibold', sizeClass, className)}>
      {initials}
    </div>
  );
}

// ─── Toggle ─────────────────────────────────────────
interface ToggleProps {
  enabled: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}

export function Toggle({ enabled, onChange, label }: ToggleProps) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer">
      <div className="relative" onClick={() => onChange(!enabled)}>
        <div className={clsx('w-11 h-6 rounded-full transition-colors', enabled ? 'bg-primary-500' : 'bg-[var(--bg-tertiary)]')} />
        <div className={clsx('absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform', enabled && 'translate-x-5')} />
      </div>
      {label && <span className="text-sm text-[var(--text-secondary)]">{label}</span>}
    </label>
  );
}

// ─── Tabs ───────────────────────────────────────────
interface TabsProps {
  tabs: string[];
  active: number;
  onChange: (index: number) => void;
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div className="flex gap-1 bg-[var(--bg-secondary)] p-1 rounded-lg border border-[var(--border-color)]">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          onClick={() => onChange(i)}
          className={clsx(
            'px-4 py-2 text-sm font-medium rounded-md transition-all cursor-pointer',
            i === active ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

// ─── Select ─────────────────────────────────────────
interface SelectProps {
  label?: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
}

export function Select({ label, options, value, onChange, className }: SelectProps) {
  return (
    <div className={clsx('space-y-1.5', className)}>
      {label && <label className="block text-sm font-medium text-[var(--text-secondary)]">{label}</label>}
      <select
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 cursor-pointer"
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

// ─── TextArea ───────────────────────────────────────
interface TextAreaProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  className?: string;
}

export function TextArea({ label, placeholder, value, onChange, rows = 4, className }: TextAreaProps) {
  return (
    <div className={clsx('space-y-1.5', className)}>
      {label && <label className="block text-sm font-medium text-[var(--text-secondary)]">{label}</label>}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] px-4 py-2.5 text-sm placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-none"
      />
    </div>
  );
}

// ─── EmptyState ─────────────────────────────────────
interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="text-[var(--text-tertiary)] mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
      <p className="text-sm text-[var(--text-secondary)] mb-4 max-w-sm">{description}</p>
      {action}
    </div>
  );
}
