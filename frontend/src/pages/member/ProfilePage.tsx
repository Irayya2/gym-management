import { Card, Input, Button, Avatar } from '@/components/ui';
import { Save, Camera } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">Profile Management</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="relative inline-block">
            <Avatar name="Alex Thompson" size="lg" className="w-24 h-24 text-2xl" />
            <button className="absolute bottom-0 right-0 w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-white cursor-pointer shadow-lg"><Camera size={14} /></button>
          </div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-4">Alex Thompson</h3>
          <p className="text-sm text-primary-500">Premium Member</p>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">Member since Jan 2025</p>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="font-semibold text-[var(--text-primary)] mb-4">Personal Details</h3>
          <form className="space-y-4" onSubmit={e => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" value="Alex" id="p-first" />
              <Input label="Last Name" value="Thompson" id="p-last" />
            </div>
            <Input label="Email" type="email" value="alex@email.com" id="p-email" />
            <Input label="Phone" value="+1 555-0101" id="p-phone" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Date of Birth" type="date" value="1995-06-15" id="p-dob" />
              <Input label="Gender" value="Male" id="p-gender" />
            </div>
            <Button type="submit" className="gap-2"><Save size={16} /> Save Changes</Button>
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
