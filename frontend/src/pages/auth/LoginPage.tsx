import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input } from '@/components/ui';
import { Mail, Lock, Dumbbell, Shield } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5000/api/auth/login';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusType, setStatusType] = useState<'pending' | 'rejected' | 'error' | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const HUB_CONNECTIONS = 8;
    const DOT_COUNT = 280;
    const SPEED = 0.15;
    const MAX_LINE_DISTANCE = 120;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const mouse: { x: number | null; y: number | null; radius: number } = {
      x: null,
      y: null,
      radius: 120
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const dots: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    for (let i = 0; i < DOT_COUNT; i++) {
      dots.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * SPEED,
        vy: (Math.random() - 0.5) * SPEED,
        r: 1.6
      });
    }

    function getLineStyle(distance: number, maxDistance: number, baseOpacity: number) {
      const t = Math.max(0, 1 - distance / maxDistance);
      return {
        opacity: baseOpacity * t,
        width: 0.3 + t * 0.7
      };
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;

        if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;

        let isNear = false;
        let intensity = 0;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - dot.x;
          const dy = mouse.y - dot.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            isNear = true;
            intensity = 1 - dist / mouse.radius;
          }
        }

        if (isNear) {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r + 6 * intensity, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(120,200,255,${0.15 + intensity * 0.35})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);

        if (isNear) {
          ctx.fillStyle = `rgba(180,230,255,1)`;
        } else {
          ctx.fillStyle = `rgba(86,240,255,0.6)`;
        }

        ctx.fill();
      }

      if (mouse.x !== null && mouse.y !== null) {
        const hubDots: { dot: typeof dots[0]; dist: number }[] = [];

        for (let dot of dots) {
          const dx = mouse.x - dot.x;
          const dy = mouse.y - dot.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            hubDots.push({ dot, dist });
          }
        }

        hubDots.sort((a, b) => a.dist - b.dist);
        hubDots.length = Math.min(HUB_CONNECTIONS, hubDots.length);

        for (let { dot, dist } of hubDots) {
          const style = getLineStyle(dist, mouse.radius, 0.6);

          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(dot.x, dot.y);
          ctx.strokeStyle = `rgba(86,240,255,${style.opacity})`;
          ctx.lineWidth = style.width;
          ctx.stroke();
        }

        for (let i = 0; i < hubDots.length; i++) {
          for (let j = i + 1; j < hubDots.length; j++) {
            const d1 = hubDots[i].dot;
            const d2 = hubDots[j].dot;

            const dx = d1.x - d2.x;
            const dy = d1.y - d2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < MAX_LINE_DISTANCE) {
              const style = getLineStyle(dist, MAX_LINE_DISTANCE, 0.35);

              ctx.beginPath();
              ctx.moveTo(d1.x, d1.y);
              ctx.lineTo(d2.x, d2.y);
              ctx.strokeStyle = `rgba(86,240,255,${style.opacity})`;
              ctx.lineWidth = style.width;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setStatusType('error');
      setError('Please enter both email and password.');
      return;
    }

    setError('');
    setStatusType(null);
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('biceps-user', JSON.stringify({
          token: data?.token,
          email: data?.user?.email,
          name: data?.user?.name,
          role: data?.user?.role,
          loggedIn: true,
        }));

        switch (data?.user?.role) {
          case 'SUPER_ADMIN':
            navigate('/super-admin');
            break;
          case 'GYM_ADMIN':
            navigate('/gym-admin');
            break;
          case 'TRAINER':
            navigate('/trainer');
            break;
          case 'MEMBER':
            navigate('/member');
            break;
          default:
            navigate('/');
        }
      } else {
        if (data.status === 'pending') {
          setStatusType('pending');
        } else if (data.status === 'rejected') {
          setStatusType('rejected');
        } else {
          setStatusType('error');
        }
        setError(data.message || 'Invalid email or password.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setStatusType('error');
      setError('Failed to connect to the server. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden bg-[#070b13]">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-0 pointer-events-none" />
      <div className="absolute inset-0 z-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.08), transparent 70%)' }} />

      <div className="relative z-10 flex-1 flex flex-col lg:flex-row min-h-screen">
        {/* Left half: form card container */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="w-full max-w-md animate-fade-in">
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-2 mb-6">
                <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                  <Dumbbell size={22} className="text-white" />
                </div>
                <span className="text-2xl font-bold gradient-text">BICEPS</span>
              </Link>
            </div>

            <div className="bg-[#0f172a]/70 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl shadow-black/40">
              <h1 className="text-2xl font-bold text-white mb-1 text-center">Welcome back</h1>
              <p className="text-[var(--text-secondary)] text-sm text-center mb-6">Sign in to your account to continue</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <a href="https://accounts.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--hover-bg)] transition-colors cursor-pointer">
                  <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                  Google
                </a>
                <a href="https://github.com/login" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--hover-bg)] transition-colors cursor-pointer">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" /></svg>
                  GitHub
                </a>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-white/10" />
                <a href="mailto:admin@gym.com" className="text-xs text-[var(--text-tertiary)] hover:text-primary-500 transition-colors">or continue with email</a>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {error && statusType === 'pending' && (
                <div className="mb-4 px-4 py-4 rounded-lg bg-amber-500/10 border border-amber-500/20 animate-fade-in">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Shield size={16} className="text-amber-500" />
                    </div>
                    <div>
                      <p className="text-amber-500 font-semibold text-sm">Approval Pending</p>
                      <p className="text-amber-400/80 text-xs mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}
              {error && statusType === 'rejected' && (
                <div className="mb-4 px-4 py-4 rounded-lg bg-red-500/10 border border-red-500/20 animate-fade-in">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Shield size={16} className="text-red-500" />
                    </div>
                    <div>
                      <p className="text-red-500 font-semibold text-sm">Access Denied</p>
                      <p className="text-red-400/80 text-xs mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}
              {error && statusType === 'error' && (
                <div className="mb-4 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm animate-fade-in">
                  {error}
                </div>
              )}

              <form className="space-y-4" onSubmit={handleLogin}>
                <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail size={16} />} id="login-email" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} />
                <Input label="Password" type="password" placeholder="••••••••" icon={<Lock size={16} />} id="login-password" value={password} onChange={e => { setPassword(e.target.value); setError(''); }} />

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-[var(--border-color)] accent-primary-500" />
                    <span className="text-sm text-[var(--text-secondary)]">Remember me</span>
                  </label>
                  <Link to="/forgot-password" className="text-sm text-primary-500 hover:text-primary-400 transition-colors">Forgot password?</Link>
                </div>

                <Button type="submit" variant="blue" fullWidth size="lg" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </span>
                  ) : 'Sign In'}
                </Button>
              </form>

              <p className="text-sm text-[var(--text-tertiary)] text-center mt-6">
                Don't have an account? <Link to="/register" className="text-primary-500 hover:text-primary-400 font-medium">Start free trial</Link>
              </p>
              <p className="text-xs text-[var(--text-tertiary)] text-center mt-2">
                Need help? Contact support at <a href="mailto:support@biceps.io" className="text-primary-500 hover:text-primary-400 transition-colors">support@biceps.io</a>
              </p>
            </div>
          </div>
        </div>

        {/* Right half: floating visuals over canvas */}
        <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative">
          <div className="relative w-full max-w-lg">
            {/* Main branding card */}
            <div className="bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl p-8 mb-6 text-center" style={{ animation: 'float 6s ease-in-out infinite' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-blue-500/20">
                <Dumbbell size={30} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Manage Your Gym Smarter</h2>
              <p className="text-white/50 text-sm leading-relaxed">Join 10,000+ gym owners who trust BICEPS to streamline operations, track members, and grow revenue.</p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { value: '10K+', label: 'Active Gyms', color: 'from-blue-500/20 to-blue-600/10' },
                { value: '2M+', label: 'Members', color: 'from-emerald-500/20 to-emerald-600/10' },
                { value: '99.9%', label: 'Uptime', color: 'from-violet-500/20 to-violet-600/10' },
              ].map((stat) => (
                <div key={stat.label} className={`bg-gradient-to-br ${stat.color} backdrop-blur-sm border border-white/[0.06] rounded-xl p-4 text-center`} style={{ animation: 'float 6s ease-in-out infinite', animationDelay: `${Math.random() * 2}s` }}>
                  <p className="text-xl font-bold text-white">{stat.value}</p>
                  <p className="text-[10px] text-white/40 mt-1 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Feature badges */}
            <div className="flex flex-wrap gap-2 justify-center">
              {['Member Tracking', 'Revenue Analytics', 'Trainer Management', 'Automated Billing', 'Attendance Logs'].map((feature, i) => (
                <span key={feature} className="px-3 py-1.5 text-[11px] font-medium text-white/60 bg-white/[0.04] border border-white/[0.06] rounded-full backdrop-blur-sm" style={{ animation: 'float 6s ease-in-out infinite', animationDelay: `${i * 0.4}s` }}>
                  {feature}
                </span>
              ))}
            </div>

            {/* Decorative glowing orbs */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
