import { Card, Input, Button, Toggle } from '@/components/ui';
import { Tabs } from '@/components/ui';
import { useState } from 'react';
import { Save, Globe, Mail, CreditCard, Palette } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">System Settings</h1>
        <p className="text-sm text-[var(--text-secondary)]">Configure platform-wide settings and integrations</p>
      </div>

      <Tabs tabs={['Platform', 'Payment Gateway', 'Email', 'Branding']} active={activeTab} onChange={setActiveTab} />

      {activeTab === 0 && (
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500"><Globe size={20} /></div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Platform Configuration</h3>
              <p className="text-sm text-[var(--text-tertiary)]">General platform settings</p>
            </div>
          </div>
          <div className="space-y-4 max-w-xl">
            <Input label="Platform Name" value="BICEPS" id="platform-name" />
            <Input label="Support Email" value="support@biceps.io" id="support-email" />
            <Input label="Website URL" value="https://biceps.io" id="website-url" />
            <div className="space-y-3 pt-2">
              <Toggle enabled={true} onChange={() => {}} label="Allow new registrations" />
              <Toggle enabled={true} onChange={() => {}} label="Enable free trial" />
              <Toggle enabled={false} onChange={() => {}} label="Maintenance mode" />
            </div>
            <Button className="gap-2 mt-4"><Save size={16} /> Save Changes</Button>
          </div>
        </Card>
      )}

      {activeTab === 1 && (
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500"><CreditCard size={20} /></div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Payment Gateway</h3>
              <p className="text-sm text-[var(--text-tertiary)]">Configure payment processing</p>
            </div>
          </div>
          <div className="space-y-4 max-w-xl">
            <div className="grid grid-cols-2 gap-4">
              {['Stripe', 'PayPal'].map(gw => (
                <div key={gw} className="border border-[var(--border-color)] rounded-lg p-4 hover:border-primary-500 cursor-pointer transition-colors">
                  <p className="font-medium text-[var(--text-primary)]">{gw}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">Click to configure</p>
                </div>
              ))}
            </div>
            <Input label="Stripe API Key" type="password" placeholder="sk_live_..." id="stripe-key" />
            <Input label="Stripe Webhook Secret" type="password" placeholder="whsec_..." id="stripe-webhook" />
            <Toggle enabled={true} onChange={() => {}} label="Enable live payments" />
            <Button className="gap-2 mt-4"><Save size={16} /> Save Changes</Button>
          </div>
        </Card>
      )}

      {activeTab === 2 && (
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500"><Mail size={20} /></div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Email Settings</h3>
              <p className="text-sm text-[var(--text-tertiary)]">Configure email delivery</p>
            </div>
          </div>
          <div className="space-y-4 max-w-xl">
            <Input label="SMTP Host" placeholder="smtp.gmail.com" id="smtp-host" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="SMTP Port" placeholder="587" id="smtp-port" />
              <Input label="Encryption" placeholder="TLS" id="smtp-enc" />
            </div>
            <Input label="SMTP Username" placeholder="noreply@biceps.io" id="smtp-user" />
            <Input label="SMTP Password" type="password" placeholder="••••••••" id="smtp-pass" />
            <Input label="From Name" placeholder="BICEPS" id="from-name" />
            <div className="flex gap-2 mt-4">
              <Button className="gap-2"><Save size={16} /> Save Changes</Button>
              <Button variant="outline">Send Test Email</Button>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 3 && (
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-500"><Palette size={20} /></div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Branding</h3>
              <p className="text-sm text-[var(--text-tertiary)]">Customize platform appearance</p>
            </div>
          </div>
          <div className="space-y-4 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Logo</label>
              <div className="border-2 border-dashed border-[var(--border-color)] rounded-lg p-8 text-center hover:border-primary-500 transition-colors cursor-pointer">
                <p className="text-sm text-[var(--text-tertiary)]">Drop your logo here or click to upload</p>
                <p className="text-xs text-[var(--text-tertiary)] mt-1">SVG, PNG, or JPG (max. 2MB)</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Primary Color</label>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg gradient-primary border-2 border-white shadow" />
                <Input placeholder="#06b6d4" id="primary-color" />
              </div>
            </div>
            <Button className="gap-2 mt-4"><Save size={16} /> Save Changes</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
