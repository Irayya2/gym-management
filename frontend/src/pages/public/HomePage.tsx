import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import {
  Users, BarChart3, Calendar, CreditCard, Dumbbell, Shield,
  ArrowRight, Star, CheckCircle, Zap, Globe, Smartphone,
  Sparkles, Award, Clock, Heart, TrendingUp
} from 'lucide-react';

import heroImage1 from '@/components/ui/image1.png';
import heroImage2 from '@/components/ui/image2.png';
import HeroVideoCarousel from '@/components/ui/HeroVideoCarousel';

// ── Features Data ────────────────────────────────────
const features = [
  { icon: <Users size={24} />, title: 'Member Management', desc: 'Track memberships, attendance, and member profiles with smart automation and real-time sync.' },
  { icon: <Calendar size={24} />, title: 'Class Scheduling', desc: 'Manage classes, bookings, and trainer assignments with drag-and-drop simplicity.' },
  { icon: <BarChart3 size={24} />, title: 'Analytics & Reports', desc: 'Real-time insights into revenue, attendance, and growth with beautiful dashboards.' },
  { icon: <CreditCard size={24} />, title: 'Payment Processing', desc: 'Automated billing, invoicing, and subscription management with zero hassle.' },
  { icon: <Shield size={24} />, title: 'Multi-Branch Support', desc: 'Manage multiple gym locations from a single, unified dashboard.' },
  { icon: <Smartphone size={24} />, title: 'Mobile Optimized', desc: 'Access your gym data anywhere, on any device with responsive design.' },
];

// ── Stats Data ───────────────────────────────────────
const stats = [
  { value: '10K+', label: 'Active Gyms', icon: <Dumbbell size={20} /> },
  { value: '2M+', label: 'Members Managed', icon: <Users size={20} /> },
  { value: '99.9%', label: 'Uptime SLA', icon: <Shield size={20} /> },
  { value: '50+', label: 'Countries', icon: <Globe size={20} /> },
];

// ── Testimonials Data ────────────────────────────────
const testimonials = [
  { name: 'Sarah Chen', role: 'Owner, FitZone Premium', text: 'BICEPS transformed how we manage our gym. Revenue is up 40% since switching. The analytics are incredible.', rating: 5, avatar: 'SC' },
  { name: 'Marcus Johnson', role: 'Manager, IronWorks Fitness', text: 'The best investment we\'ve made. Member retention improved by 35% and our team saves 15 hours every week.', rating: 5, avatar: 'MJ' },
  { name: 'Priya Sharma', role: 'CEO, FlexFit Chain', text: 'Managing 12 branches from one dashboard is a game changer. BICEPS scales beautifully with our growth.', rating: 5, avatar: 'PS' },
];

// ── Logos / Trust ────────────────────────────────────
const trustLogos = ['FitZone', 'IronWorks', 'FlexFit', 'PowerGym', 'CoreFit', 'PeakBody'];

// ── How It Works ─────────────────────────────────────
const steps = [
  { step: '01', title: 'Sign Up', desc: 'Create your account in under 2 minutes. No credit card required.', icon: <Sparkles size={24} /> },
  { step: '02', title: 'Configure', desc: 'Set up your gym, add staff, and customize your dashboard.', icon: <Award size={24} /> },
  { step: '03', title: 'Launch', desc: 'Go live and start managing your gym like a pro from day one.', icon: <TrendingUp size={24} /> },
];
export default function HomePage() {
  const containerRef = useScrollReveal();

  return (
    <div ref={containerRef}>
      {/* ━━━ HERO SECTION WITH IMAGE BANNER ━━━ */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <HeroVideoCarousel />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl mx-auto text-center">
            {/* Title */}
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.4)' }}>
              Transform Your Gym Into a <span className="text-amber-500">Powerhouse</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-slate-200 font-medium tracking-wide mb-10 max-w-2xl mx-auto" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.5)' }}>
              Powering next-gen gyms
            </p>

            {/* CTAs */}
            <div className="flex justify-center">
              <Link to="/register">
                <Button size="lg" className="px-12 py-6 text-lg tracking-wide rounded-full shadow-2xl">
                  Start Free Trial
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ TRUST BAR ━━━ */}
      <section className="py-12 bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-[var(--text-tertiary)] mb-6 uppercase tracking-widest font-medium">None of the hero messages are repeated; trust is clear and unique.</p>
          <div className="flex items-center justify-center gap-8 lg:gap-16 flex-wrap">
            {trustLogos.map(logo => (
              <span key={logo} className="text-lg font-bold text-dark-300 hover:text-dark-600 transition-colors cursor-default tracking-wider">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ STATS ━━━ */}
      <section className="py-20 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-6 stagger-children">
            {stats.map(s => (
              <div key={s.label} className="text-center p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-primary-500/20 transition-all duration-300 hover-glow">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500 mx-auto mb-4">
                  {s.icon}
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] tracking-tight">{s.value}</p>
                <p className="text-sm text-[var(--text-tertiary)] mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ FEATURES ━━━ */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-4">
              <Zap size={14} className="text-primary-500" />
              <span className="text-sm font-medium text-primary-600">Powerful Features</span>
            </div>
            <h2 className="text-white">Everything You Need to<br /><span>Run Your Gym</span></h2>
            <p>Powerful tools designed specifically for fitness businesses. From member management to analytics — we've got you covered.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children reveal">
            {features.map((f, i) => (
              <div key={i} className="premium-card group cursor-default">
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/10 flex items-center justify-center text-primary-500 mb-5 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary-500/20 transition-all duration-300">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ HOW IT WORKS ━━━ */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <div className="inline-flex items-center gap-2 bg-neon-500/10 border border-neon-500/20 rounded-full px-4 py-1.5 mb-4">
              <Sparkles size={14} className="text-neon-500" />
              <span className="text-sm font-medium text-neon-500">Simple Setup</span>
            </div>
            <h2 className="text-white">Get Started in <span>3 Steps</span></h2>
            <p>No complex setup. No lengthy onboarding. Just sign up and start managing your gym today.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 reveal stagger-children">
            {steps.map((s, i) => (
              <div key={i} className="relative text-center group">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-[var(--border-color)] to-transparent" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                  {s.icon}
                </div>
                <span className="text-xs font-bold text-primary-500 uppercase tracking-widest">Step {s.step}</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3">{s.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ BENEFITS ━━━ */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-4">
                <Heart size={14} className="text-primary-500" />
                <span className="text-sm font-medium text-primary-600">Why BICEPS</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight tracking-tight">
                Why <span>10,000+ Gyms</span> Trust Us
              </h2>
              <div className="space-y-4">
                {[
                  'Save 10+ hours per week on administrative tasks',
                  'Increase member retention by 35% with automated engagement',
                  'Boost revenue with smart upselling and plan management',
                  'Real-time analytics to make data-driven decisions',
                  'Seamless multi-branch management from anywhere',
                ].map(b => (
                  <div key={b} className="flex items-start gap-3 group">
                    <div className="w-6 h-6 rounded-full bg-neon-500/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-neon-500/20 transition-colors">
                      <CheckCircle size={14} className="text-neon-500" />
                    </div>
                    <p className="text-[var(--text-secondary)] leading-relaxed">{b}</p>
                  </div>
                ))}
              </div>
              <Link to="/register" className="inline-block mt-8">
                <Button className="gap-2 shadow-lg shadow-primary-500/20">Get Started Free <ArrowRight size={16} /></Button>
              </Link>
            </div>

            <div className="reveal-right">
              {/* Gym interior image */}
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-dark-200/50 border border-[var(--border-color)]">
                <img src={heroImage2} alt="Modern gym interior" className="w-full h-80 object-cover" />
              </div>
              <div className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-8 space-y-6 mt-6">
                {[
                  { label: 'Member Satisfaction', val: 97, color: 'from-neon-500 to-green-400' },
                  { label: 'Revenue Growth', val: 85, color: 'from-primary-500 to-primary-400' },
                  { label: 'Time Saved Weekly', val: 92, color: 'from-accent-500 to-accent-400' },
                  { label: 'Retention Rate', val: 88, color: 'from-blue-500 to-cyan-400' },
                ].map(b => (
                  <div key={b.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-[var(--text-secondary)] font-medium">{b.label}</span>
                      <span className="font-bold text-[var(--text-primary)]">{b.val}%</span>
                    </div>
                    <div className="h-2.5 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${b.color} rounded-full transition-all duration-1000`} style={{ width: `${b.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ TESTIMONIALS ━━━ */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 mb-4">
              <Star size={14} className="text-accent-500" />
              <span className="text-sm font-medium text-accent-600">Testimonials</span>
            </div>
            <h2 className="text-white">Loved by Gym Owners <span>Worldwide</span></h2>
            <p>Join thousands who transformed their fitness business with BICEPS.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 reveal stagger-children">
            {testimonials.map((t, i) => (
              <div key={i} className="premium-card flex flex-col">
                <div className="relative z-10 flex flex-col h-full">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={16} className="text-yellow-500 fill-yellow-500" />)}
                  </div>
                  {/* Quote */}
                  <p className="text-[var(--text-secondary)] leading-relaxed flex-1 mb-6">"{t.text}"</p>
                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-color)]">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary-500/20">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--text-primary)] text-sm">{t.name}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ PRICING PREVIEW ━━━ */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <h2 className="text-white">Simple, <span>Transparent</span> Pricing</h2>
            <p>Start free and scale as you grow. No hidden fees, cancel anytime.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto reveal stagger-children items-stretch pt-6">
            {[
              { name: 'Starter', price: '₹2,399', desc: 'Perfect for small gyms', features: ['Up to 100 members', '1 Branch', 'Basic analytics', 'Email support'] },
              { name: 'Professional', price: '₹6,557', desc: 'For growing fitness brands', features: ['Up to 500 members', '3 Branches', 'Advanced analytics', 'Priority support', 'Trainer portal'], popular: true },
              { name: 'Enterprise', price: '₹16,517', desc: 'For gym chains', features: ['Unlimited members', 'Unlimited branches', 'Custom integrations', 'Dedicated support', 'White-label'] },
            ].map(p => (
              <div key={p.name} className={`premium-card text-center relative flex flex-col ${p.popular ? '!border-primary-500/40 ring-1 ring-primary-500/20 md:scale-[1.04] z-10' : ''}`}>
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-primary-500/30 z-20">
                    Most Popular
                  </span>
                )}
                <div className="relative z-10 flex flex-col h-full">
                  <h3 className="text-lg font-bold text-white">{p.name}</h3>
                  <p className="text-sm text-[var(--text-tertiary)] mt-1">{p.desc}</p>
                  <p className="text-5xl font-bold text-[var(--text-primary)] mt-6 mb-1 tracking-tight">{p.price}<span className="text-base font-normal text-[var(--text-tertiary)]">/mo</span></p>
                  <ul className="mt-6 space-y-3 text-left flex-1">
                    {p.features.map(f => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                        <CheckCircle size={16} className="text-neon-500 shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/pricing" className="block mt-auto pt-8">
                    <Button variant={p.popular ? 'primary' : 'outline'} fullWidth className="gap-2">
                      {p.popular ? 'Start Free Trial' : 'Get Started'} <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
