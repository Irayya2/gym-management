import { Button, Input, TextArea } from '@/components/ui';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Mail, MapPin, Phone, Clock, ChevronDown, Send, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import heroImage2 from '@/components/ui/image2.png';
import HeroImageCarousel from '@/components/ui/HeroImageCarousel';

const faqs = [
  { q: 'How does the free trial work?', a: 'Start with a 14-day free trial on any plan. No credit card required. Access all features and decide if BICEPS is right for your gym.' },
  { q: 'Can I switch plans later?', a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.' },
  { q: 'Do you offer custom integrations?', a: 'Our Elite plan includes custom integrations. We support REST APIs and webhooks for seamless integration with your existing tools.' },
  { q: 'Is my data secure?', a: 'Absolutely. We use bank-level encryption, regular backups, and comply with GDPR and other data protection regulations.' },
  { q: 'What kind of support do you offer?', a: 'We offer email support on all plans, priority support for Pro users, and dedicated account managers for Elite customers.' },
  { q: 'Can I import my existing data?', a: 'Yes, we provide CSV import tools and dedicated migration support for Enterprise customers to ensure a smooth transition.' },
];

const contactInfo = [
  { icon: <Mail size={20} />, title: 'Email Us', info: 'support@biceps.io', sub: 'We reply within 24 hours', color: 'from-primary-500/20 to-primary-500/5', href: 'mailto:support@biceps.io' },
  { icon: <Phone size={20} />, title: 'Call Us', info: '+1 (555) 123-4567', sub: 'Mon-Fri, 9am-6pm EST', color: 'from-accent-500/20 to-accent-500/5', href: 'tel:+15551234567' },
  { icon: <MapPin size={20} />, title: 'Visit Us', info: '123 Fitness Ave, Suite 100', sub: 'San Francisco, CA 94105', color: 'from-neon-500/20 to-neon-500/5', href: 'https://maps.google.com/?q=123+Fitness+Ave,+Suite+100,+San+Francisco,+CA+94105' },
  { icon: <Clock size={20} />, title: 'Business Hours', info: 'Mon - Fri: 9:00 AM - 6:00 PM', sub: 'Weekend: Emergency only', color: 'from-blue-500/20 to-blue-500/5' },
];

export default function ContactPage() {
  const containerRef = useScrollReveal();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <HeroImageCarousel />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.4)' }}>
            We'd Love to <span className="text-amber-500">Hear From You</span>
          </h1>
          <p className="text-xl text-slate-200 font-medium tracking-wide max-w-2xl mx-auto" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.5)' }}>
            Have questions? Need a demo? Our team is ready to help you transform your gym business.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3 reveal-left">
              <div className="premium-card">
                <div className="relative z-10">
                  <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Send us a Message</h2>
                  <p className="text-sm text-[var(--text-tertiary)] mb-6">Fill out the form below and we'll get back to you within 24 hours.</p>
                  <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input label="First Name" placeholder="John" id="first-name" />
                      <Input label="Last Name" placeholder="Doe" id="last-name" />
                    </div>
                    <Input label="Email" type="email" placeholder="john@example.com" id="email" icon={<Mail size={16} />} />
                    <Input label="Gym Name" placeholder="Your gym or business name" id="gym-name" />
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Subject</label>
                      <select className="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors">
                        <option>General Inquiry</option>
                        <option>Demo Request</option>
                        <option>Technical Support</option>
                        <option>Partnership</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <TextArea label="Message" placeholder="Tell us about your needs and how we can help..." rows={5} />
                    <Button type="submit" fullWidth className="gap-2">
                      <Send size={16} /> Send Message
                    </Button>
                  </form>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-4 reveal-right">
              {contactInfo.map((item, i) => (
                <div key={i} className="premium-card group !p-5">
                  <div className="relative z-10 flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-primary-500 shrink-0 group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-[var(--text-primary)] text-sm">{item.title}</h3>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-sm text-primary-500 hover:text-primary-400 transition-colors mt-0.5 block font-medium">
                          {item.info}
                        </a>
                      ) : (
                        <p className="text-sm text-[var(--text-primary)] mt-0.5">{item.info}</p>
                      )}
                      <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Social Links */}
              <div className="premium-card !p-5">
                <div className="relative z-10">
                  <h3 className="font-bold text-[var(--text-primary)] text-sm mb-3">Follow Us</h3>
                  <div className="flex gap-3">
                    {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map(social => (
                      <button
                        key={social}
                        className="flex-1 py-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-secondary)] hover:text-primary-500 hover:border-primary-500/30 transition-all cursor-pointer"
                      >
                        {social}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-10 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
          <div className="rounded-2xl overflow-hidden border border-[var(--border-color)]">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100940.14245968247!2d-122.43759999999999!3d37.75769999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA%2C%20USA!5e0!3m2!1sen!2sin!4v1679000000000!5m2!1sen!2sin"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-heading reveal">
            <h2 className="text-[var(--text-primary)]">Frequently Asked <span className="text-amber-500">Questions</span></h2>
            <p>Find quick answers to common questions about BICEPS.</p>
          </div>

          <div className="space-y-3 reveal">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] overflow-hidden hover:border-primary-500/20 transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-semibold text-[var(--text-primary)] text-sm pr-4">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-[var(--text-tertiary)] transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-180 text-primary-500' : ''}`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-5">
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{faq.a}</p>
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
