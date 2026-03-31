import { useState } from 'react';
import { Button } from '@/components/ui';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Link } from 'react-router-dom';
import {
  Dumbbell, Flame, Heart, Zap, Target, Users,
  Shield, Globe, Bell, Settings, ChartPie, Smartphone,
  BarChart3, Calendar, CreditCard, ArrowRight, CheckCircle
} from 'lucide-react';
import heroImage1 from '@/components/ui/image1.png';

// ── Service Categories ───────────────────────────────
const services = [
  {
    icon: <Dumbbell size={28} />,
    title: 'Strength Training',
    desc: 'Build power and muscle with our comprehensive strength programs featuring free weights, machines, and guided workouts.',
    features: ['Free Weights Area', 'Machine Circuit', 'Olympic Lifting Zone', 'Personal Coaching'],
    color: 'from-primary-500 to-primary-600',
    glow: 'shadow-primary-500/20',
  },
  {
    icon: <Flame size={28} />,
    title: 'HIIT & CrossFit',
    desc: 'High-intensity interval training and CrossFit workouts designed to torch calories and boost endurance.',
    features: ['Group Classes', 'Timed Circuits', 'Performance Tracking', 'Competition Events'],
    color: 'from-red-500 to-orange-500',
    glow: 'shadow-red-500/20',
  },
  {
    icon: <Heart size={28} />,
    title: 'Yoga & Mindfulness',
    desc: 'Restore balance with yoga, meditation, and flexibility programs for all experience levels.',
    features: ['Vinyasa Flow', 'Hot Yoga', 'Meditation Sessions', 'Breathwork Classes'],
    color: 'from-accent-500 to-accent-600',
    glow: 'shadow-accent-500/20',
  },
  {
    icon: <Zap size={28} />,
    title: 'Cardio Zone',
    desc: 'State-of-the-art cardio equipment with integrated tracking and entertainment systems.',
    features: ['Treadmills', 'Spin Bikes', 'Rowing Machines', 'Stair Climbers'],
    color: 'from-neon-500 to-green-500',
    glow: 'shadow-neon-500/20',
  },
  {
    icon: <Target size={28} />,
    title: 'Personal Training',
    desc: 'One-on-one coaching from certified trainers who build custom programs for your unique goals.',
    features: ['Goal Assessment', 'Custom Programs', 'Nutrition Guidance', 'Progress Tracking'],
    color: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/20',
  },
  {
    icon: <Users size={28} />,
    title: 'Group Classes',
    desc: 'Energizing group fitness classes that make working out fun, social, and motivating.',
    features: ['Zumba', 'Boxing', 'Spin', 'Body Pump'],
    color: 'from-pink-500 to-rose-500',
    glow: 'shadow-pink-500/20',
  },
];

// ── Platform Features ────────────────────────────────
const platformFeatures = [
  { icon: <BarChart3 size={20} />, title: 'Real-Time Analytics', desc: 'Track attendance, revenue, and growth with live dashboards.' },
  { icon: <Calendar size={20} />, title: 'Smart Scheduling', desc: 'AI-powered class scheduling that optimizes for member preferences.' },
  { icon: <CreditCard size={20} />, title: 'Auto Billing', desc: 'Seamless payment processing with automated invoicing.' },
  { icon: <Shield size={20} />, title: 'Multi-Branch', desc: 'Manage all your locations from a single unified platform.' },
  { icon: <Smartphone size={20} />, title: 'Mobile Access', desc: 'Full functionality on any device, anywhere, anytime.' },
  { icon: <Globe size={20} />, title: 'Multi-Language', desc: 'Support for 20+ languages to serve global audiences.' },
  { icon: <Bell size={20} />, title: 'Smart Alerts', desc: 'Automated notifications for renewals, bookings, and milestones.' },
  { icon: <Settings size={20} />, title: 'Customizable', desc: 'White-label options to match your brand identity.' },
  { icon: <ChartPie size={20} />, title: 'Equipment Tracking', desc: 'Monitor equipment status and schedule maintenance.' },
];

export default function FeaturesPage() {
  const containerRef = useScrollReveal();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage1} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary-200 rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <Zap size={14} className="text-primary-500" />
            <span className="text-sm font-medium text-primary-600">Services & Features</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-900 mb-6 tracking-tight">
            Premium Services for <span className="gradient-text">Every Goal</span>
          </h1>
          <p className="text-lg text-dark-600 max-w-2xl mx-auto leading-relaxed">
            From strength training to yoga, personal coaching to group classes — everything designed for your fitness journey.
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <h2 className="text-[var(--text-primary)]">Our <span className="gradient-text">Services</span></h2>
            <p>World-class facilities and expert-led programs for every fitness level.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 reveal stagger-children">
            {services.map((service, i) => (
              <div key={i} className="premium-card group cursor-default">
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-5 shadow-lg ${service.glow} group-hover:scale-110 transition-all duration-300`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{service.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{service.desc}</p>
                  <div className="space-y-2">
                    {service.features.map(f => (
                      <div key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle size={14} className="text-neon-500 shrink-0" />
                        <span className="text-[var(--text-secondary)]">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Platform Features */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <div className="inline-flex items-center gap-2 bg-neon-500/10 border border-neon-500/20 rounded-full px-4 py-1.5 mb-4">
              <Settings size={14} className="text-neon-500" />
              <span className="text-sm font-medium text-neon-500">Platform Features</span>
            </div>
            <h2 className="text-[var(--text-primary)]">Built for <span className="gradient-text">Modern Gyms</span></h2>
            <p>Powerful management tools that automate operations and grow your business.</p>
          </div>

          {/* Tabs */}
          <div className="reveal">
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {['All Features', 'Management', 'Analytics', 'Automation'].map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(i)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    activeTab === i
                      ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/20'
                      : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-primary-500/30 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children visible">
              {platformFeatures.map((f, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-primary-500/20 transition-all duration-300 hover-glow group">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0 group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)] mb-1">{f.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-3xl mx-auto px-4 text-center reveal">
          <div className="premium-card !p-12 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-2xl" />
            <div className="relative z-10">
              <h2 className="text-2xl lg:text-3xl font-extrabold text-[var(--text-primary)] mb-4">Ready to Experience It All?</h2>
              <p className="text-[var(--text-secondary)] mb-8 max-w-md mx-auto">Start your 14-day free trial and discover why 10,000+ gyms chose BICEPS.</p>
              <Link to="/register">
                <Button className="gap-2 px-8 shadow-lg shadow-primary-500/20">
                  Start Free Trial <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
