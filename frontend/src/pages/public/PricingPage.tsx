import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CheckCircle, X, ArrowRight, Shield, Zap, Star, Crown } from 'lucide-react';
import heroImage2 from '@/components/ui/image2.png';

const plans = [
  {
    name: 'Basic',
    desc: 'Perfect for small independent gyms getting started.',
    monthly: 2399, yearly: 23990,
    icon: <Zap size={24} />,
    gradient: 'from-dark-500 to-dark-600',
    features: ['Up to 100 members', '1 Branch', '2 Staff accounts', 'Basic analytics', 'Email support', 'Member portal', 'Class scheduling'],
    excluded: ['Multi-branch', 'Advanced analytics', 'Custom branding', 'API access', 'Priority support'],
  },
  {
    name: 'Pro',
    desc: 'For growing gyms and fitness studios.',
    monthly: 6557, yearly: 65570,
    popular: true,
    icon: <Star size={24} />,
    gradient: 'from-primary-500 to-accent-500',
    features: ['Up to 500 members', '3 Branches', '10 Staff accounts', 'Advanced analytics', 'Priority support', 'Member portal', 'Class scheduling', 'Trainer portal', 'Payment processing', 'Custom branding'],
    excluded: ['Unlimited branches', 'API access'],
  },
  {
    name: 'Elite',
    desc: 'For gym chains and franchise networks.',
    monthly: 16517, yearly: 165170,
    icon: <Crown size={24} />,
    gradient: 'from-accent-500 to-accent-600',
    features: ['Unlimited members', 'Unlimited branches', 'Unlimited staff', 'Advanced analytics', 'Dedicated support', 'Member portal', 'Class scheduling', 'Trainer portal', 'Payment processing', 'Custom branding', 'API access', 'White-label option'],
    excluded: [],
  },
];

const comparisonRows = [
  { feature: 'Members', basic: '100', pro: '500', elite: 'Unlimited' },
  { feature: 'Branches', basic: '1', pro: '3', elite: 'Unlimited' },
  { feature: 'Staff Accounts', basic: '2', pro: '10', elite: 'Unlimited' },
  { feature: 'Analytics', basic: 'Basic', pro: 'Advanced', elite: 'Advanced + AI' },
  { feature: 'Member Portal', basic: '✓', pro: '✓', elite: '✓' },
  { feature: 'Trainer Portal', basic: '—', pro: '✓', elite: '✓' },
  { feature: 'Payment Processing', basic: '—', pro: '✓', elite: '✓' },
  { feature: 'Custom Branding', basic: '—', pro: '✓', elite: '✓' },
  { feature: 'API Access', basic: '—', pro: '—', elite: '✓' },
  { feature: 'Support Level', basic: 'Email', pro: 'Priority', elite: 'Dedicated' },
];

export default function PricingPage() {
  const containerRef = useScrollReveal();
  const [yearly, setYearly] = useState(false);

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage2} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary-200 rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <Shield size={14} className="text-primary-500" />
            <span className="text-sm font-medium text-primary-600">Transparent Pricing</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-900 mb-6 tracking-tight">
            Choose Your <span className="gradient-text">Perfect Plan</span>
          </h1>
          <p className="text-lg text-dark-600 mb-10 max-w-xl mx-auto">Start free, scale as you grow. No hidden fees, cancel anytime.</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-1 bg-white/80 backdrop-blur-sm border border-[var(--border-color)] rounded-full p-1.5 shadow-sm">
            <button
              onClick={() => setYearly(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${!yearly ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/20' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
            >Monthly</button>
            <button
              onClick={() => setYearly(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${yearly ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/20' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
            >Yearly <span className="text-xs ml-1 opacity-80">Save 20%</span></button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 -mt-8 relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 reveal stagger-children">
            {plans.map(plan => (
              <div
                key={plan.name}
                className={`premium-card flex flex-col relative ${plan.popular ? '!border-primary-500/40 ring-2 ring-primary-500/20 md:scale-[1.05] md:-my-4 md:py-10' : ''}`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-xs font-bold px-5 py-1.5 rounded-full shadow-lg shadow-primary-500/30">
                    Best Value
                  </span>
                )}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center text-white shadow-lg`}>
                      {plan.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">{plan.name}</h3>
                      <p className="text-xs text-[var(--text-tertiary)]">{plan.desc}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="my-6">
                    <span className="text-5xl font-extrabold text-[var(--text-primary)] tracking-tight">₹{yearly ? plan.yearly.toLocaleString('en-IN') : plan.monthly.toLocaleString('en-IN')}</span>
                    <span className="text-[var(--text-tertiary)] ml-1 font-medium">/{yearly ? 'year' : 'month'}</span>
                    {yearly && <p className="text-xs text-neon-500 font-medium mt-1">Save ₹{((plan.monthly * 12 - plan.yearly)).toLocaleString('en-IN')} per year</p>}
                  </div>

                  {/* Features */}
                  <div className="flex-1 space-y-3">
                    {plan.features.map(f => (
                      <div key={f} className="flex items-center gap-2.5 text-sm">
                        <CheckCircle size={16} className="text-neon-500 shrink-0" />
                        <span className="text-[var(--text-secondary)]">{f}</span>
                      </div>
                    ))}
                    {plan.excluded.map(f => (
                      <div key={f} className="flex items-center gap-2.5 text-sm">
                        <X size={16} className="text-[var(--text-tertiary)]/50 shrink-0" />
                        <span className="text-[var(--text-tertiary)]/50 line-through">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link to="/register" className="mt-8">
                    <Button variant={plan.popular ? 'primary' : 'outline'} fullWidth className="gap-2">
                      Start Free Trial <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Money Back */}
          <div className="text-center mt-10 reveal">
            <div className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)]">
              <Shield size={16} className="text-neon-500" />
              <span>30-day money-back guarantee · No credit card required · Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="max-w-5xl mx-auto px-4">
          <div className="section-heading reveal">
            <h2 className="text-[var(--text-primary)]">Compare <span className="gradient-text">Plans</span></h2>
            <p>See exactly what's included in each plan to make the best choice for your gym.</p>
          </div>
          <div className="reveal bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-[var(--border-color)]">
                  <th className="text-left px-6 py-5 text-sm font-bold text-[var(--text-primary)]">Feature</th>
                  <th className="text-center px-6 py-5 text-sm font-bold text-[var(--text-secondary)]">Basic</th>
                  <th className="text-center px-6 py-5 text-sm font-bold text-primary-500">Pro ⭐</th>
                  <th className="text-center px-6 py-5 text-sm font-bold text-[var(--text-secondary)]">Elite</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--hover-bg)] transition-colors">
                    <td className="px-6 py-4 text-sm text-[var(--text-secondary)] font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-sm text-center text-[var(--text-primary)]">{row.basic}</td>
                    <td className="px-6 py-4 text-sm text-center text-[var(--text-primary)] font-semibold">{row.pro}</td>
                    <td className="px-6 py-4 text-sm text-center text-[var(--text-primary)]">{row.elite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
