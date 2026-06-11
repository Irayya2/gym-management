import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input } from '@/components/ui';
import { Mail, Lock, User, Building2, Dumbbell } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5000/api/auth/register';

export default function RegisterPage() {
  const navigate = useNavigate();

  const [gymName, setGymName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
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

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!firstName || !email || !password) {
      setError('Please fill out all required fields.');
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);

    let ok = false;
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: `${firstName} ${lastName}`.trim(),
          email,
          password,
          role: 'GYM_ADMIN'
        }),
      });

      const data = await response.json();
      ok = response.ok;

      if (response.ok) {
        setSuccess('Account created successfully! Redirecting to login...');
        
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(data.message || 'Error creating account.');
      }
    } catch (err) {
      console.error('Registration API Error:', err);
      setError('Failed to connect to the server. Please check your backend.');
    } finally {
      if(!ok) {
         setLoading(false);
      }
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
              <h1 className="text-2xl font-bold text-white mb-1 text-center">Create your account</h1>
              <p className="text-[var(--text-secondary)] text-sm text-center mb-6">Start your 14-day free trial today</p>

              {/* Messages */}
              {error && (
                <div className="mb-4 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm animate-fade-in">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-4 px-4 py-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 text-sm animate-fade-in">
                  {success}
                </div>
              )}

              <form className="space-y-4" onSubmit={handleRegister}>
                <Input label="Gym Name" placeholder="FitZone Gym" icon={<Building2 size={16} />} id="gym-name" value={gymName} onChange={e => setGymName(e.target.value)} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="First Name" placeholder="John" icon={<User size={16} />} id="first-name" value={firstName} onChange={e => setFirstName(e.target.value)} />
                  <Input label="Last Name" placeholder="Doe" id="last-name" value={lastName} onChange={e => setLastName(e.target.value)} />
                </div>
                <Input label="Email" type="email" placeholder="john@fitzone.com" icon={<Mail size={16} />} id="reg-email" value={email} onChange={e => setEmail(e.target.value)} />
                <Input label="Password" type="password" placeholder="Min. 8 characters" icon={<Lock size={16} />} id="reg-password" value={password} onChange={e => setPassword(e.target.value)} />

                <label className="flex items-start gap-2 cursor-pointer mb-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-[var(--border-color)] accent-primary-500 mt-0.5" required />
                  <span className="text-sm text-[var(--text-secondary)]">I agree to the <span className="text-primary-500 cursor-pointer">Terms of Service</span> and <span className="text-primary-500 cursor-pointer">Privacy Policy</span></span>
                </label>

                <Button type="submit" variant="blue" fullWidth size="lg" disabled={loading}>
                  {loading ? 'Creating...' : 'Create Account'}
                </Button>
              </form>

              <p className="text-sm text-[var(--text-tertiary)] text-center mt-6">
                Already have an account? <Link to="/login" className="text-primary-500 hover:text-primary-400 font-medium">Sign in</Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right half: floating visuals over canvas */}
        <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative">
          <div className="relative w-full max-w-lg">
            {/* Trial benefits card */}
            <div className="bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl p-8 mb-6" style={{ animation: 'float 6s ease-in-out infinite' }}>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center mb-5 shadow-lg shadow-emerald-500/20">
                <Dumbbell size={26} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Start Your Free Trial</h2>
              <p className="text-white/50 text-sm leading-relaxed mb-6">Get full access for 14 days — no credit card required. Set up your gym in under 5 minutes.</p>
              
              <div className="space-y-3">
                {['Full feature access', 'No credit card needed', 'Setup in under 5 minutes', 'Cancel anytime'].map((item, i) => (
                  <div key={item} className="flex items-center gap-3" style={{ animation: 'float 6s ease-in-out infinite', animationDelay: `${i * 0.3}s` }}>
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-sm text-white/60">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial card */}
            <div className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-xl p-5" style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '1s' }}>
              <p className="text-white/40 text-sm italic mb-3">"BICEPS transformed how we manage our gym. Member retention went up 40% in the first month."</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">RK</div>
                <div>
                  <p className="text-white/70 text-xs font-medium">Raj Kumar</p>
                  <p className="text-white/30 text-[10px]">FitZone Gym, Mumbai</p>
                </div>
              </div>
            </div>

            {/* Decorative glowing orbs */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-teal-500/8 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
