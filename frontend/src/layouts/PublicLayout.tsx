import { Link, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { Sun, Moon, Menu, X, Dumbbell } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Services' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/pricing', label: 'Plans' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function PublicLayout() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    if (!mobileOpen) return;
    const timer = setTimeout(() => setMobileOpen(false), 0);
    return () => clearTimeout(timer);
  }, [location.pathname, mobileOpen]);

  // Scroll-aware navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Navbar ─────────────────────────────────── */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? 'glass-nav border-b border-[var(--border-color)] shadow-lg shadow-black/5'
        : 'bg-transparent border-b border-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-black/20">
                <Dumbbell size={18} className="text-black" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">BICEPS</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${location.pathname === link.to
                    ? 'text-primary-500 bg-primary-500/10'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--hover-bg)]'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl hover:bg-[var(--hover-bg)] border border-transparent hover:border-[var(--border-color)] transition-all cursor-pointer flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="font-medium">Log In</Button>
              </Link>
              <Link to="/register">
                <Button size="sm" className="shadow-lg shadow-primary-500/20 font-semibold">Start Free Trial</Button>
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-lg hover:bg-[var(--hover-bg)] transition-colors cursor-pointer flex items-center justify-center text-[var(--text-secondary)]"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-9 h-9 rounded-lg hover:bg-[var(--hover-bg)] transition-colors cursor-pointer flex items-center justify-center text-[var(--text-secondary)]"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${location.pathname === link.to
                  ? 'text-primary-500 bg-primary-500/10'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-3 px-1">
              <Link to="/login" className="flex-1"><Button variant="outline" size="sm" fullWidth>Log In</Button></Link>
              <Link to="/register" className="flex-1"><Button size="sm" fullWidth>Free Trial</Button></Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Page Content ──────────────────────────── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ── Footer ────────────────────────────────── */}
      <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4">
              <Link to="/" className="flex items-center gap-2.5 mb-4 group">
                <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-black/20">
                  <Dumbbell size={16} className="text-black" />
                </div>
                <span className="text-lg font-extrabold text-white">BICEPS</span>
              </Link>
              <p className="text-sm text-[var(--text-tertiary)] leading-relaxed max-w-xs">
                The all-in-one gym management platform built for modern fitness businesses that demand excellence.
              </p>
              {/* Social Icons */}
              <div className="flex gap-2 mt-5">
                {['X', 'in', 'IG', 'YT'].map(s => (
                  <span key={s} className="w-9 h-9 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center text-xs font-bold text-[var(--text-tertiary)] hover:text-primary-500 hover:border-primary-500/30 cursor-pointer transition-all">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="md:col-span-2">
              <h4 className="font-bold text-sm text-[var(--text-primary)] mb-4">Product</h4>
              <div className="space-y-3">
                {[
                  { label: 'Services', to: '/features' },
                  { label: 'Plans', to: '/pricing' },
                  { label: 'Trainers', to: '/trainers' },
                ].map(l => (
                  <Link key={l.label} to={l.to} className="block text-sm text-[var(--text-tertiary)] hover:text-primary-500 transition-colors">{l.label}</Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-bold text-sm text-[var(--text-primary)] mb-4">Company</h4>
              <div className="space-y-3">
                {[
                  { label: 'About', to: '/about' },
                  { label: 'Contact', to: '/contact' },
                  { label: 'Careers', to: '#' },
                  { label: 'Blog', to: '#' },
                ].map(l => (
                  <Link key={l.label} to={l.to} className="block text-sm text-[var(--text-tertiary)] hover:text-primary-500 transition-colors">{l.label}</Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-bold text-sm text-[var(--text-primary)] mb-4">Support</h4>
              <div className="space-y-3">
                {['Help Center', 'Documentation', 'API Reference', 'Status'].map(l => (
                  <p key={l} className="text-sm text-[var(--text-tertiary)] hover:text-primary-500 cursor-pointer transition-colors">{l}</p>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-bold text-sm text-[var(--text-primary)] mb-4">Legal</h4>
              <div className="space-y-3">
                {['Privacy Policy', 'Terms of Service', 'Security', 'GDPR'].map(l => (
                  <p key={l} className="text-sm text-[var(--text-tertiary)] hover:text-primary-500 cursor-pointer transition-colors">{l}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-[var(--border-color)] mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-tertiary)]">© 2026 BICEPS. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {['Privacy', 'Terms', 'Cookies'].map(s => (
                <span key={s} className="text-sm text-[var(--text-tertiary)] hover:text-primary-500 cursor-pointer transition-colors">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
