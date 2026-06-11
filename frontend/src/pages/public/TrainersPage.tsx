import { Card } from '@/components/ui';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Instagram, Twitter, Award, Star, Users, Dumbbell } from 'lucide-react';
import heroImage1 from '@/components/ui/image1.png';
import HeroImageCarousel from '@/components/ui/HeroImageCarousel';

const trainers = [
  {
    name: 'Chris Hemsworth',
    role: 'Head Trainer • Strength & Conditioning',
    specialties: ['Strength Training', 'HIIT', 'Sports Conditioning'],
    experience: '12 years',
    members: 45,
    rating: 4.9,
    certifications: ['NASM-CPT', 'CSCS', 'CrossFit L3'],
    avatar: 'CH',
    gradient: 'from-primary-500 to-primary-600',
  },
  {
    name: 'Maya Johnson',
    role: 'Senior Trainer • Yoga & Flexibility',
    specialties: ['Yoga', 'Pilates', 'Meditation'],
    experience: '8 years',
    members: 38,
    rating: 4.8,
    certifications: ['RYT-500', 'PMA-CPT'],
    avatar: 'MJ',
    gradient: 'from-accent-500 to-accent-600',
  },
  {
    name: 'James Park',
    role: 'Trainer • CardioFit Specialist',
    specialties: ['Cardio Training', 'Boxing', 'Spin'],
    experience: '6 years',
    members: 32,
    rating: 4.7,
    certifications: ['ACE-CPT', 'AFAA'],
    avatar: 'JP',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Sofia Garcia',
    role: 'Trainer • CrossFit & Functional',
    specialties: ['CrossFit', 'Functional Training', 'Olympic Lifting'],
    experience: '7 years',
    members: 40,
    rating: 4.9,
    certifications: ['CrossFit L2', 'USAW'],
    avatar: 'SG',
    gradient: 'from-neon-500 to-green-600',
  },
  {
    name: 'David Kim',
    role: 'Nutritionist & Trainer',
    specialties: ['Nutrition Planning', 'Weight Management', 'Body Transformation'],
    experience: '10 years',
    members: 52,
    rating: 4.8,
    certifications: ['ISSA-CPT', 'PN Level 2'],
    avatar: 'DK',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    name: 'Emma Wilson',
    role: 'Trainer • Dance & Aerobics',
    specialties: ['Zumba', 'Aerobics', 'Dance Fitness'],
    experience: '5 years',
    members: 28,
    rating: 4.7,
    certifications: ['Zumba Licensed', 'ACE-GFI'],
    avatar: 'EW',
    gradient: 'from-pink-500 to-rose-500',
  },
];

export default function TrainersPage() {
  const containerRef = useScrollReveal();

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <HeroImageCarousel />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.4)' }}>
            Meet Our <span className="text-amber-500">World-Class</span> Trainers
          </h1>
          <p className="text-xl text-slate-200 font-medium tracking-wide max-w-2xl mx-auto" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.5)' }}>
            Our certified trainers bring passion, expertise, and personalized attention to help you achieve your fitness goals.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '6+', label: 'Expert Trainers', icon: <Users size={20} /> },
              { value: '235+', label: 'Active Members', icon: <Star size={20} /> },
              { value: '50+', label: 'Certifications', icon: <Award size={20} /> },
              { value: '4.8', label: 'Avg Rating', icon: <Star size={20} /> },
            ].map(s => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500">{s.icon}</div>
                <p className="text-2xl font-extrabold text-amber-500">{s.value}</p>
                <p className="text-xs text-[var(--text-tertiary)] font-medium uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <h2 className="text-[var(--text-primary)]">Our <span className="text-amber-500">Training Team</span></h2>
            <p>Each trainer brings unique expertise and passion to help you reach your peak performance.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 reveal stagger-children">
            {trainers.map((trainer) => (
              <div key={trainer.name} className="premium-card group text-center">
                <div className="relative z-10">
                  {/* Avatar */}
                  <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${trainer.gradient} flex items-center justify-center text-white text-3xl font-bold mx-auto mb-5 shadow-xl group-hover:scale-105 transition-transform duration-300`}>
                    {trainer.avatar}
                  </div>

                  {/* Info */}
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">{trainer.name}</h3>
                  <p className="text-sm text-primary-500 font-medium mt-1">{trainer.role}</p>

                  {/* Rating & Members */}
                  <div className="flex items-center justify-center gap-4 mt-4">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{trainer.rating}</span>
                    </div>
                    <div className="w-px h-4 bg-[var(--border-color)]" />
                    <div className="flex items-center gap-1">
                      <Users size={14} className="text-[var(--text-tertiary)]" />
                      <span className="text-sm text-[var(--text-secondary)]">{trainer.members} members</span>
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 justify-center mt-5">
                    {trainer.specialties.map(s => (
                      <span key={s} className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Certifications */}
                  <div className="mt-5 pt-5 border-t border-[var(--border-color)]">
                    <p className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider mb-2 font-medium">Certifications</p>
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {trainer.certifications.map(c => (
                        <span key={c} className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary-500/10 text-primary-500">{c}</span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex items-center justify-center gap-3 mt-5">
                    <button className="w-9 h-9 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-tertiary)] hover:text-primary-500 hover:border-primary-500/30 transition-all cursor-pointer">
                      <Instagram size={16} />
                    </button>
                    <button className="w-9 h-9 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-tertiary)] hover:text-primary-500 hover:border-primary-500/30 transition-all cursor-pointer">
                      <Twitter size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
