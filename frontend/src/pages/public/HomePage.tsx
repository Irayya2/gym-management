import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import {
  Users, BarChart3, Calendar, CreditCard, Dumbbell, Shield,
  ArrowRight, Star, CheckCircle, Zap, Globe, Smartphone,
  ChevronLeft, ChevronRight, Play, Sparkles, Award, Clock,
  Heart, TrendingUp
} from 'lucide-react';

import heroImage1 from '@/components/ui/image1.png';
import heroImage2 from '@/components/ui/image2.png';

// ── Hero Carousel Data ───────────────────────────────
const heroSlides = [
  {
    badge: 'The #1 Gym Management Platform',
    badgeIcon: <Zap size={14} className="text-cyan-500" />,
    title: <>Transform Your Gym Into a <span className="text-cyan-500">Powerhouse</span></>,
    description: 'All-in-one SaaS platform to manage members, trainers, classes, payments, and analytics. Built for modern fitness businesses that demand excellence.',
    cta: 'Start Free Trial',
    ctaLink: '/register',
    secondaryCta: 'Watch Demo',
    secondaryIcon: <Play size={16} />,
    image: heroImage1,
  },
  {
    badge: 'Built for Ambitious Gyms',
    badgeIcon: <Globe size={14} className="text-cyan-500" />,
    title: <>Your Members. <span className="text-cyan-500">Your Growth.</span></>,
    description: 'Boost retention by 35%, automate billing, and deliver world-class member experiences — all from a single dashboard.',
    cta: 'View Plans',
    ctaLink: '/pricing',
    secondaryCta: 'Learn More',
    secondaryIcon: <ArrowRight size={16} />,
    image: heroImage2,
  },
  {
    badge: 'Multi-Branch • Multi-Role • Multi-Device',
    badgeIcon: <Smartphone size={14} className="text-cyan-500" />,
    title: <>Scale Without <span className="text-cyan-500">Limits</span></>,
    description: 'From boutique studios to nationwide chains — BICEPS scales with you. Real-time analytics, class scheduling, trainer portals and more.',
    cta: 'Get Started Free',
    ctaLink: '/register',
    secondaryCta: 'See Features',
    secondaryIcon: <ArrowRight size={16} />,
    image: heroImage1,
  },
];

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
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % heroSlides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const slide = heroSlides[currentSlide];

  return (
    <div ref={containerRef}>
      {/* ━━━ HERO SECTION WITH IMAGE BANNER ━━━ */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Hero Background Image */}
        <div className="absolute inset-0 hero-image-overlay">
          <img
            key={`hero-img-${currentSlide}`}
            src={slide.image}
            alt="BICEPS Gym"
            className="w-full h-full object-cover transition-opacity duration-700"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
          <div className="max-w-4xl mx-auto text-center">
            {/* hero badge removed as requested */}

            {/* Title */}
            <h1
              key={`title-${currentSlide}`}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold text-cyan-500 leading-[1.1] mb-8 tracking-tight"
              style={{ animation: 'heroFadeSlideUp 0.7s ease-out 0.1s both' }}
            >
              {slide.title}
            </h1>

            {/* Description */}
            <p
              key={`desc-${currentSlide}`}
              className="text-lg lg:text-xl text-dark-600 mb-10 max-w-2xl mx-auto leading-relaxed"
              style={{ animation: 'heroFadeSlideUp 0.7s ease-out 0.2s both' }}
            >
              {slide.description}
            </p>

            {/* CTAs */}
            <div
              key={`cta-${currentSlide}`}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              style={{ animation: 'heroFadeSlideUp 0.7s ease-out 0.3s both' }}
            >
              <Link to={slide.ctaLink}>
                <Button size="lg" className="gap-2 px-8 text-base shadow-lg shadow-primary-500/25">
                  {slide.cta} <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" size="lg" className="gap-2 border-dark-300 text-dark-800 hover:bg-dark-100 px-8 text-base">
                  {slide.secondaryIcon} {slide.secondaryCta}
                </Button>
              </Link>
            </div>

            <p
              key={`sub-${currentSlide}`}
              className="text-sm text-dark-500 mt-6"
              style={{ animation: 'heroFadeSlideUp 0.7s ease-out 0.4s both' }}
            >
              ✦ No credit card required · 14-day free trial · Cancel anytime
            </p>
          </div>

          {/* Slide Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-dark-200 flex items-center justify-center text-dark-500 hover:text-dark-900 hover:bg-white hover:shadow-lg transition-all cursor-pointer hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-dark-200 flex items-center justify-center text-dark-500 hover:text-dark-900 hover:bg-white hover:shadow-lg transition-all cursor-pointer hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>

          {/* Indicators */}
          <div className="flex items-center justify-center gap-2 mt-12">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`transition-all duration-500 rounded-full cursor-pointer ${
                  i === currentSlide
                    ? 'w-10 h-2.5 bg-gradient-to-r from-primary-500 to-accent-500'
                    : 'w-2.5 h-2.5 bg-dark-300 hover:bg-dark-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Progress */}
          <div className="max-w-xs mx-auto mt-4 h-0.5 bg-dark-200 rounded-full overflow-hidden">
            <div
              key={`progress-${currentSlide}`}
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
              style={{ animation: 'heroProgressBar 6s linear both' }}
            />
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
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto reveal stagger-children">
            {[
              { name: 'Starter', price: '₹2,399', desc: 'Perfect for small gyms', features: ['Up to 100 members', '1 Branch', 'Basic analytics', 'Email support'] },
              { name: 'Professional', price: '₹6,557', desc: 'For growing fitness brands', features: ['Up to 500 members', '3 Branches', 'Advanced analytics', 'Priority support', 'Trainer portal'], popular: true },
              { name: 'Enterprise', price: '₹16,517', desc: 'For gym chains', features: ['Unlimited members', 'Unlimited branches', 'Custom integrations', 'Dedicated support', 'White-label'] },
            ].map(p => (
              <div key={p.name} className={`premium-card text-center relative ${p.popular ? '!border-primary-500/40 ring-1 ring-primary-500/20 md:scale-[1.04]' : ''}`}>
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-primary-500/30">
                    Most Popular
                  </span>
                )}
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-white">{p.name}</h3>
                  <p className="text-sm text-[var(--text-tertiary)] mt-1">{p.desc}</p>
                  <p className="text-5xl font-bold text-[var(--text-primary)] mt-6 mb-1 tracking-tight">{p.price}<span className="text-base font-normal text-[var(--text-tertiary)]">/mo</span></p>
                  <ul className="mt-6 space-y-3 text-left">
                    {p.features.map(f => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                        <CheckCircle size={16} className="text-neon-500 shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/pricing" className="block mt-8">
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

      {/* ━━━ CTA ━━━ */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 reveal-scale">
          <div className="relative rounded-3xl overflow-hidden">
            {/* BG */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-500 to-accent-600" />
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-8">
                <Dumbbell size={32} className="text-white" />
              </div>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight">Ready to Transform Your Gym?</h2>
              <p className="text-white/80 mb-10 max-w-lg mx-auto text-lg leading-relaxed">
                Join 10,000+ gyms worldwide. Start your free trial today and see the difference.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 gap-2 px-8 text-base">
                    Start Your Free Trial <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="ghost" className="text-white/80 hover:text-white hover:bg-white/5 gap-2 px-8 text-base">
                    <Clock size={18} /> Book a Demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
