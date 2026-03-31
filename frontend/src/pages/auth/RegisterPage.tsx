import { useState } from 'react';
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
          role: 'GYM_ADMIN' // Setting as Gym Admin since they provide a Gym name
        }),
      });

      const data = await response.json();
      ok = response.ok;

      if (response.ok) {
        setSuccess('Account created successfully! Redirecting to login...');
        
        // Brief delay before redirecting to login page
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
    <div className="min-h-screen flex">
      {/* Left - Decorative */}
      <div className="hidden lg:flex flex-1 gradient-hero items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.2), transparent 70%)' }} />
        <div className="relative text-center max-w-md">
          <div className="w-20 h-20 gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-accent-500/30">
            <Dumbbell size={36} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Start Your Free Trial</h2>
          <p className="text-dark-400 leading-relaxed">Join 10,000+ gym owners who trust BICEPS. Get full access for 14 days — no credit card required.</p>
          <div className="mt-8 space-y-3 text-left max-w-xs mx-auto">
            {['Full feature access', 'No credit card needed', 'Setup in under 5 minutes', 'Cancel anytime'].map(f => (
              <div key={f} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                </div>
                <span className="text-sm text-dark-300">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-fade-in">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <Dumbbell size={22} className="text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">BICEPS</span>
          </Link>

          <h1 className="text-2xl font-bold text-white mb-1">Create your account</h1>
          <p className="text-[var(--text-secondary)] text-sm mb-8">Start your 14-day free trial today</p>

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

            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-[var(--border-color)] accent-primary-500 mt-0.5" required />
              <span className="text-sm text-[var(--text-secondary)]">I agree to the <span className="text-primary-500 cursor-pointer">Terms of Service</span> and <span className="text-primary-500 cursor-pointer">Privacy Policy</span></span>
            </label>

            <Button type="submit" fullWidth size="lg" disabled={loading}>
              {loading ? 'Creating...' : 'Create Account'}
            </Button>
          </form>

          <p className="text-sm text-[var(--text-tertiary)] text-center mt-6">
            Already have an account? <Link to="/login" className="text-primary-500 hover:text-primary-400 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
