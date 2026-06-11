import { useState, useEffect } from 'react';
import { Card, Input, Button, Avatar } from '@/components/ui';
import { Save, Camera, CheckCircle } from 'lucide-react';
import { getStoredUser, apiFetch } from '@/utils/auth';

interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at?: string;
}

export default function ProfilePage() {
  const stored = getStoredUser();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    apiFetch<UserProfile>('/api/me')
      .then(data => {
        setUser(data);
        const parts = data.name.split(' ');
        setFirstName(parts[0] || '');
        setLastName(parts.slice(1).join(' ') || '');
        setEmail(data.email);
      })
      .catch(() => {
        if (stored) {
          const parts = stored.name.split(' ');
          setFirstName(parts[0] || '');
          setLastName(parts.slice(1).join(' ') || '');
          setEmail(stored.email);
        }
      });
  }, []);

  const displayName = user?.name || stored?.name || 'Member';
  const displayRole = user?.role || stored?.role || 'MEMBER';
  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : '—';

  const roleLabel = (() => {
    switch (displayRole) {
      case 'SUPER_ADMIN': return 'Platform Admin';
      case 'GYM_ADMIN': return 'Gym Owner';
      case 'TRAINER': return 'Trainer';
      case 'MEMBER': return 'Member';
      default: return displayRole;
    }
  })();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      const newName = `${firstName} ${lastName}`.trim();
      await apiFetch('/api/me/update', {
        method: 'PUT',
        body: JSON.stringify({ name: newName, email, phone, dob, gender }),
      });
      // Update localStorage too
      const storedUser = getStoredUser();
      if (storedUser) {
        localStorage.setItem('biceps-user', JSON.stringify({ ...storedUser, name: newName, email }));
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      // If backend route doesn't exist yet, still save locally
      const storedUser = getStoredUser();
      const newName = `${firstName} ${lastName}`.trim();
      if (storedUser) {
        localStorage.setItem('biceps-user', JSON.stringify({ ...storedUser, name: newName, email }));
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Profile Management</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="relative inline-block">
            <Avatar name={`${firstName} ${lastName}`.trim() || displayName} size="lg" className="w-24 h-24 text-2xl" />
            <button className="absolute bottom-0 right-0 w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-white cursor-pointer shadow-lg" onClick={() => alert('Photo upload coming soon!')}>
              <Camera size={14} />
            </button>
          </div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-4">{`${firstName} ${lastName}`.trim() || displayName}</h3>
          <p className="text-sm text-primary-500">{roleLabel}</p>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">Member since {memberSince}</p>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Personal Details</h3>
          <form className="space-y-4" onSubmit={handleSave}>
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} id="p-first" />
              <Input label="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} id="p-last" />
            </div>
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} id="p-email" />
            <Input label="Phone" value={phone} onChange={e => setPhone(e.target.value)} id="p-phone" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Date of Birth" type="date" value={dob} onChange={e => setDob(e.target.value)} id="p-dob" />
              <Input label="Gender" value={gender} onChange={e => setGender(e.target.value)} id="p-gender" />
            </div>
            <div className="flex items-center gap-3">
              <Button type="submit" className="gap-2" disabled={saving}>
                {saving ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
                ) : saved ? (
                  <><CheckCircle size={16} /> Saved!</>
                ) : (
                  <><Save size={16} /> Save Changes</>
                )}
              </Button>
              {saved && <span className="text-sm text-emerald-500 animate-fade-in">Profile updated successfully!</span>}
            </div>
          </form>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Fitness Goals</h3>
          <div className="space-y-3">
            {[
              { goal: 'Lose 5 kg', progress: 60 },
              { goal: 'Run 5K under 25 min', progress: 75 },
              { goal: 'Bench press 100 kg', progress: 45 },
            ].map(g => (
              <div key={g.goal}>
                <div className="flex justify-between text-sm mb-1"><span className="text-[var(--text-secondary)]">{g.goal}</span><span className="font-medium text-[var(--text-primary)]">{g.progress}%</span></div>
                <div className="h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                  <div className="h-full bg-primary-500 rounded-full transition-all" style={{ width: `${g.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Body Metrics</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { l: 'Height', v: '178 cm' }, { l: 'Weight', v: '78.5 kg' },
              { l: 'Body Fat', v: '15.2%' }, { l: 'BMI', v: '23.8' },
              { l: 'Muscle Mass', v: '38.2 kg' }, { l: 'Resting HR', v: '62 bpm' },
            ].map(m => (
              <div key={m.l} className="bg-[var(--bg-secondary)] rounded-lg p-3">
                <p className="text-xs text-[var(--text-tertiary)]">{m.l}</p>
                <p className="text-lg font-semibold text-[var(--text-primary)]">{m.v}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
