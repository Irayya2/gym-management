import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button, Input } from '@/components/ui';
import { Mail, ArrowLeft, Dumbbell, CheckCircle, Shield, Lock, KeyRound } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    // --------------------
    // CONFIG
    // --------------------
    const HUB_CONNECTIONS = 8;
    const DOT_COUNT = 280;
    const SPEED = 0.15;
    const MAX_LINE_DISTANCE = 120;

    // --------------------
    // CANVAS SIZE
    // --------------------
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // --------------------
    // MOUSE
    // --------------------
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

    // --------------------
    // DOTS
    // --------------------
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

    // --------------------
    // HELPERS
    // --------------------
    function getLineStyle(distance: number, maxDistance: number, baseOpacity: number) {
      const t = Math.max(0, 1 - distance / maxDistance);
      return {
        opacity: baseOpacity * t,
        width: 0.3 + t * 0.7
      };
    }

    // --------------------
    // ANIMATE
    // --------------------
    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // -------- DRAW DOTS --------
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

        // 🔥 HALO (THIS MAKES IT VISIBLE)
        if (isNear) {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r + 6 * intensity, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(120,200,255,${0.15 + intensity * 0.35})`;
          ctx.fill();
        }

        // 🔵 DOT ITSELF
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);

        if (isNear) {
          ctx.fillStyle = `rgba(180,230,255,1)`;
        } else {
          ctx.fillStyle = `rgba(86,240,255,0.6)`;
        }

        ctx.fill();
      }

      // -------- SPIDER WEB --------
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

  return (
    <div className="min-h-screen flex relative overflow-hidden bg-[#070b13]">
      {/* Viewport Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-0 pointer-events-none" />

      {/* Radial Glow Overlay */}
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
              {!submitted ? (
                <>
                  <h1 className="text-xl font-bold text-white mb-1 text-center">Forgot your password?</h1>
                  <p className="text-sm text-[var(--text-secondary)] text-center mb-6">No worries! Enter your email and we'll send you reset instructions.</p>

                  <form className="space-y-4" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                    <Input label="Email Address" type="email" placeholder="you@example.com" icon={<Mail size={16} />} id="reset-email" />
                    <Button type="submit" variant="blue" fullWidth size="lg">Send Reset Link</Button>
                  </form>
                </>
              ) : (
                <div className="text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2 text-center">Check your email</h2>
                  <p className="text-sm text-[var(--text-secondary)] mb-6">We've sent password reset instructions to your email address. Please check your inbox.</p>
                  <Button variant="outline" fullWidth onClick={() => setSubmitted(false)}>Didn't receive? Resend</Button>
                </div>
              )}

              <div className="mt-6 text-center">
                <Link to="/login" className="inline-flex items-center gap-1 text-sm text-[var(--text-tertiary)] hover:text-primary-500 transition-colors">
                  <ArrowLeft size={14} /> Back to sign in
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right half: floating visuals over canvas */}
        <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative">
          <div className="relative w-full max-w-lg">
            {/* Security card */}
            <div className="bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl p-8 mb-6 text-center" style={{ animation: 'float 6s ease-in-out infinite' }}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-amber-500/20">
                <KeyRound size={30} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Account Recovery</h2>
              <p className="text-white/50 text-sm leading-relaxed">We'll help you get back into your account securely. Your data is always protected.</p>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { icon: <Shield size={20} className="text-emerald-400" />, label: 'SSL Encrypted', sublabel: '256-bit security' },
                { icon: <Lock size={20} className="text-blue-400" />, label: 'Data Protected', sublabel: 'GDPR compliant' },
              ].map((item, i) => (
                <div key={item.label} className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-xl p-4 flex items-center gap-3" style={{ animation: 'float 6s ease-in-out infinite', animationDelay: `${i * 0.5}s` }}>
                  <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-white/70 text-xs font-medium">{item.label}</p>
                    <p className="text-white/30 text-[10px]">{item.sublabel}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Help tip */}
            <div className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-xl p-4 text-center" style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '1.5s' }}>
              <p className="text-white/40 text-xs">Can't access your email? Contact us at <span className="text-primary-500">support@biceps.io</span> and we'll verify your identity manually.</p>
            </div>

            {/* Decorative glowing orbs */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-500/8 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
