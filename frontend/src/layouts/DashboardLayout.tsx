import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { useState, type ReactNode } from 'react';
import { Sun, Moon, Menu, X, Bell, Search, ChevronDown, Dumbbell } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { clsx } from 'clsx';

export interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

interface DashboardLayoutProps {
  navItems: NavItem[];
  portalName: string;
  userName: string;
  userRole: string;
}

export default function DashboardLayout({ navItems, portalName, userName, userRole }: DashboardLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const location = useLocation();

  const handleSignOut = () => {
    localStorage.removeItem('biceps-user');
    navigate('/login');
  };

  const normalizedRole = userRole.toLowerCase();
  const normalizedPortal = portalName.toLowerCase();

  const profileRoute = normalizedPortal.includes('super') || normalizedRole.includes('super') || normalizedRole.includes('platform admin')
    ? '/super-admin'
    : normalizedPortal.includes('gym') || normalizedRole.includes('gym')
      ? '/gym-admin'
      : normalizedPortal.includes('member') || normalizedRole.includes('member')
        ? '/member/profile'
        : normalizedPortal.includes('trainer') || normalizedRole.includes('trainer')
          ? '/trainer'
          : '/';

  const settingsRoute = normalizedPortal.includes('super') || normalizedRole.includes('super') || normalizedRole.includes('platform admin')
    ? '/super-admin/settings'
    : normalizedPortal.includes('gym') || normalizedRole.includes('gym')
      ? '/gym-admin'
      : normalizedPortal.includes('member') || normalizedRole.includes('member')
        ? '/member/profile'
        : normalizedPortal.includes('trainer') || normalizedRole.includes('trainer')
          ? '/trainer'
          : '/';

  return (
    <div className="min-h-screen flex bg-[var(--bg-secondary)]">
      {/* Desktop Sidebar */}
      <aside className={clsx(
        'hidden lg:flex flex-col fixed inset-y-0 left-0 z-30 bg-[var(--bg-sidebar)] border-r border-[var(--border-color)] transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-20'
      )}>
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-[var(--border-color)] shrink-0">
          <div className="w-9 h-9 gradient-primary rounded-lg flex items-center justify-center shrink-0">
            <Dumbbell size={20} className="text-white" />
          </div>
          {sidebarOpen && (
            <div className="animate-fade-in">
              <span className="text-base font-bold gradient-text">BICEPS</span>
              <p className="text-[10px] text-[var(--text-tertiary)] leading-none mt-0.5">{portalName}</p>
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map(item => {
            const isActive = location.pathname === item.to || location.pathname.startsWith(item.to + '/');
            return (
              <Link key={item.to} to={item.to} className={clsx('sidebar-link', isActive && 'active')} title={item.label}>
                <span className="shrink-0">{item.icon}</span>
                {sidebarOpen && <span className="animate-fade-in truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="p-3 border-t border-[var(--border-color)]">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-[var(--text-tertiary)] hover:bg-[var(--hover-bg)] transition-colors cursor-pointer">
            {sidebarOpen ? '← Collapse' : '→'}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-[var(--bg-sidebar)] border-r border-[var(--border-color)] animate-slide-right">
            <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--border-color)]">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 gradient-primary rounded-lg flex items-center justify-center">
                  <Dumbbell size={20} className="text-white" />
                </div>
                <span className="text-base font-bold gradient-text">BICEPS</span>
              </div>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-[var(--text-tertiary)] cursor-pointer"><X size={20} /></button>
            </div>
            <nav className="py-4 px-3 space-y-1">
              {navItems.map(item => {
                const isActive = location.pathname === item.to || location.pathname.startsWith(item.to + '/');
                return (
                  <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className={clsx('sidebar-link', isActive && 'active')}>
                    <span className="shrink-0">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className={clsx('flex-1 flex flex-col transition-all duration-300', sidebarOpen ? 'lg:ml-64' : 'lg:ml-20')}>
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-[var(--bg-primary)]/80 backdrop-blur-xl border-b border-[var(--border-color)] flex items-center justify-between px-4 lg:px-6 shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-[var(--text-secondary)] cursor-pointer">
              <Menu size={20} />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-color)] px-3 py-2">
              <Search size={16} className="text-[var(--text-tertiary)]" />
              <input placeholder="Search..." className="bg-transparent border-none outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] w-48" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-[var(--hover-bg)] transition-colors cursor-pointer text-[var(--text-secondary)]">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setNotificationsOpen(prev => !prev)}
              className="p-2 rounded-lg hover:bg-[var(--hover-bg)] transition-colors cursor-pointer text-[var(--text-secondary)] relative"
            >
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full" />
            </button>
            {notificationsOpen && (
              <div className="absolute right-20 top-16 w-72 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg shadow-xl z-50 overflow-hidden animate-fade-in">
                <div className="p-3 border-b border-[var(--border-color)]">
                  <p className="font-semibold text-sm text-[var(--text-primary)]">Notifications</p>
                </div>
                <div className="max-h-60 overflow-y-auto">
                  <button className="w-full text-left px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]" onClick={() => setNotificationsOpen(false)}>
                    Close
                  </button>
                  <div className="space-y-2 px-3 pb-3">
                    <p className="text-sm text-[var(--text-primary)]">• Alex Thompson completed his workout plan</p>
                    <p className="text-xs text-[var(--text-tertiary)]">2 hours ago</p>
                    <p className="text-sm text-[var(--text-primary)]">• New class booking: Jessica Lee → HIIT Blast</p>
                    <p className="text-xs text-[var(--text-tertiary)]">3 hours ago</p>
                    <p className="text-sm text-[var(--text-primary)]">• Ryan Murphy missed yesterday's session</p>
                    <p className="text-xs text-[var(--text-tertiary)]">1 day ago</p>
                  </div>
                </div>
              </div>
            )}
            <div className="relative ml-1">
              <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[var(--hover-bg)] transition-colors cursor-pointer">
                <Avatar name={userName} size="sm" />
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-[var(--text-primary)] leading-none">{userName}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{userRole}</p>
                </div>
                <ChevronDown size={14} className="text-[var(--text-tertiary)] hidden sm:block" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg shadow-xl py-1 animate-fade-in">
                  <Link to={profileRoute} className="block px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]" onClick={() => setProfileOpen(false)}>Profile</Link>
                  <Link to={settingsRoute} className="block px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]" onClick={() => setProfileOpen(false)}>Settings</Link>
                  <hr className="border-[var(--border-color)] my-1" />
                  <button className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-[var(--hover-bg)] cursor-pointer" onClick={() => { setProfileOpen(false); handleSignOut(); }}>Sign Out</button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
