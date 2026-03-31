import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Target, Heart, Users, Award, Lightbulb, TrendingUp, Clock, Zap, Globe, Shield } from 'lucide-react';
import heroImage2 from '@/components/ui/image2.png';

const team = [
  { name: 'Alex Rivera', role: 'CEO & Founder', bio: 'Former gym owner with 15 years in fitness industry', gradient: 'from-primary-500 to-primary-600' },
  { name: 'Sam Patel', role: 'CTO', bio: 'Ex-Google engineer passionate about fitness tech', gradient: 'from-accent-500 to-accent-600' },
  { name: 'Jordan Lee', role: 'Head of Design', bio: 'Created interfaces for 3 successful SaaS startups', gradient: 'from-blue-500 to-cyan-500' },
  { name: 'Casey Brooks', role: 'VP of Sales', bio: 'Grew multiple fitness brands to 7 figures', gradient: 'from-neon-500 to-green-500' },
];

const timeline = [
  { year: '2020', event: 'BICEPS founded with a vision to modernize gym management', icon: <Zap size={16} /> },
  { year: '2021', event: 'Launched MVP, onboarded first 100 gyms across 5 countries', icon: <Globe size={16} /> },
  { year: '2022', event: 'Raised ₹41.5B Series A, expanded to 1,000+ gyms', icon: <TrendingUp size={16} /> },
  { year: '2023', event: 'Multi-branch support, reached 5,000+ gyms worldwide', icon: <Shield size={16} /> },
  { year: '2024', event: 'AI-powered analytics, 10,000+ gyms in 50+ countries', icon: <Award size={16} /> },
];

export default function AboutPage() {
  const containerRef = useScrollReveal();

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={heroImage2} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-accent-200 rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <Heart size={14} className="text-accent-500" />
            <span className="text-sm font-medium text-accent-600">Our Story</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-900 mb-6 tracking-tight">
            Building the Future of <span className="gradient-text">Fitness Technology</span>
          </h1>
          <p className="text-lg text-dark-600 max-w-2xl mx-auto leading-relaxed">
            We're on a mission to empower every gym owner with the tools they need to build thriving fitness communities.
          </p>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 reveal stagger-children">
            {[
              { icon: <Target size={28} />, title: 'Our Mission', text: 'To democratize gym management by making professional software accessible to fitness businesses of all sizes.', color: 'from-primary-500/20 to-primary-500/5' },
              { icon: <Heart size={28} />, title: 'Our Values', text: 'We believe in simplicity, reliability, and putting gym owners first. Every feature we build serves our users.', color: 'from-accent-500/20 to-accent-500/5' },
              { icon: <Lightbulb size={28} />, title: 'Our Vision', text: 'A world where every gym owner can focus on what they love — helping people get fit — while we handle the rest.', color: 'from-neon-500/20 to-neon-500/5' },
            ].map((item, i) => (
              <div key={i} className="premium-card group">
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-primary-500 mb-5 group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">{item.title}</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Stats */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-4">
                <Clock size={14} className="text-primary-500" />
                <span className="text-sm font-medium text-primary-600">Founded in 2020</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] mb-6 tracking-tight">Our Story</h2>
              <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                <p>BICEPS was born in 2020 when our founder, a gym owner himself, realized that managing a fitness business shouldn't require juggling spreadsheets, paper sign-in sheets, and five different apps.</p>
                <p>We built the platform we wished we had — intuitive, powerful, and designed specifically for the unique needs of gyms and fitness studios.</p>
                <p>Today, we serve over <strong className="text-[var(--text-primary)]">10,000 gyms</strong> across <strong className="text-[var(--text-primary)]">50+ countries</strong>, helping them save time, grow revenue, and deliver better member experiences.</p>
              </div>
            </div>
            <div className="reveal-right grid grid-cols-2 gap-4">
              {[
                { icon: <Users size={24} />, val: '10K+', label: 'Gyms Served' },
                { icon: <TrendingUp size={24} />, val: '₹166B+', label: 'Revenue Processed' },
                { icon: <Award size={24} />, val: '50+', label: 'Countries' },
                { icon: <Clock size={24} />, val: '5M+', label: 'Hours Saved' },
              ].map((s, i) => (
                <div key={i} className="premium-card text-center group">
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500 mx-auto mb-3 group-hover:scale-110 transition-transform">{s.icon}</div>
                    <p className="text-2xl font-extrabold gradient-text">{s.val}</p>
                    <p className="text-sm text-[var(--text-tertiary)] mt-1">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <h2 className="text-[var(--text-primary)]">Meet the <span className="gradient-text">Team</span></h2>
            <p>The passionate people building the future of gym management software.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 reveal stagger-children">
            {team.map((m, i) => (
              <div key={i} className="premium-card text-center group">
                <div className="relative z-10">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${m.gradient} mx-auto flex items-center justify-center text-white text-2xl font-bold mb-5 shadow-lg group-hover:scale-105 transition-transform`}>
                    {m.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="font-bold text-[var(--text-primary)]">{m.name}</h3>
                  <p className="text-sm text-primary-500 font-medium mt-0.5">{m.role}</p>
                  <p className="text-sm text-[var(--text-tertiary)] mt-2">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <h2 className="text-[var(--text-primary)]">Our <span className="gradient-text">Journey</span></h2>
            <p>From a simple idea to serving 10,000+ gyms worldwide.</p>
          </div>
          <div className="space-y-0 reveal">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  {i < timeline.length - 1 && <div className="w-0.5 h-full bg-gradient-to-b from-primary-500/30 to-transparent min-h-[40px]" />}
                </div>
                <div className="pb-10">
                  <span className="text-xs font-bold text-primary-500 uppercase tracking-wider">{item.year}</span>
                  <p className="text-[var(--text-primary)] font-medium mt-1">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
