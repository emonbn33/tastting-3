"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock, Instagram, Youtube, Twitter, Linkedin,
  Send, CheckCircle
} from 'lucide-react';

const CONTACT_BG = 'https://images.unsplash.com/photo-1764312385768-93b8f47250de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3Rpb24lMjBncmFwaGljcyUyMGRpZ2l0YWwlMjBhbmltYXRpb24lMjBzY3JlZW58ZW58MXx8fHwxNzczNzQ3ODU3fDA&ixlib=rb-4.1.0&q=80&w=1080';

const inputStyle = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: '12px',
  outline: 'none',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: 'white',
  fontFamily: 'Space Grotesk, sans-serif',
  fontSize: '0.9rem',
  transition: 'border-color 0.3s',
};

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '',
    projectType: '', budget: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fieldStyle = (name: string) => ({
    ...inputStyle,
    borderColor: focusedField === name ? 'rgba(0,212,255,0.5)' : 'rgba(255,255,255,0.1)',
    boxShadow: focusedField === name ? '0 0 0 2px rgba(0,212,255,0.1)' : 'none',
  });

  return (
    <div style={{ background: '#04040a' }}>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={CONTACT_BG} alt="Contact" className="w-full h-full object-cover" style={{ filter: 'brightness(0.15) saturate(0.5)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(4,4,10,0.4) 0%, rgba(4,4,10,0.98) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.06) 0%, transparent 60%)' }} />
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 pt-24">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xs uppercase tracking-widest mb-4" style={{ color: '#00d4ff', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Get in Touch</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }} style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3rem, 7vw, 6rem)', lineHeight: 0.95, color: 'white', letterSpacing: '-0.02em' }}>
            Let's Bring Your<br />
            <span style={{ background: 'linear-gradient(to right, #00d4ff, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Vision to Life</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="mt-6 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Ready to create something extraordinary? Tell us about your project and we'll respond within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 px-8 rounded-3xl text-center"
                style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.2)' }}
              >
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
                  <CheckCircle size={64} style={{ color: '#00d4ff' }} />
                </motion.div>
                <h2 className="mt-6 mb-3" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: '2.5rem', color: 'white' }}>Message Sent!</h2>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.7, maxWidth: '400px' }}>
                  Thank you for reaching out. Our team will review your project details and get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                onSubmit={handleSubmit}
                className="p-8 md:p-10 rounded-3xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <h2 className="mb-8" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'white' }}>Tell Us About Your Project</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block mb-2 text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="John Smith"
                      style={fieldStyle('name')}
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="john@company.com"
                      style={fieldStyle('email')}
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="+1 (555) 000-0000"
                      style={fieldStyle('phone')}
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Company</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => setForm({ ...form, company: e.target.value })}
                      onFocus={() => setFocusedField('company')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Your Company Name"
                      style={fieldStyle('company')}
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Project Type</label>
                    <select
                      value={form.projectType}
                      onChange={e => setForm({ ...form, projectType: e.target.value })}
                      onFocus={() => setFocusedField('projectType')}
                      onBlur={() => setFocusedField(null)}
                      style={{ ...fieldStyle('projectType'), appearance: 'none' }}
                    >
                      <option value="" style={{ background: '#1a1a2e' }}>Select project type</option>
                      <option value="commercial" style={{ background: '#1a1a2e' }}>Commercial / Ad Film</option>
                      <option value="corporate" style={{ background: '#1a1a2e' }}>Corporate Film</option>
                      <option value="documentary" style={{ background: '#1a1a2e' }}>Documentary</option>
                      <option value="event" style={{ background: '#1a1a2e' }}>Event Coverage</option>
                      <option value="music" style={{ background: '#1a1a2e' }}>Music Video</option>
                      <option value="social" style={{ background: '#1a1a2e' }}>Social Media Content</option>
                      <option value="other" style={{ background: '#1a1a2e' }}>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-2 text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Budget Range</label>
                    <select
                      value={form.budget}
                      onChange={e => setForm({ ...form, budget: e.target.value })}
                      onFocus={() => setFocusedField('budget')}
                      onBlur={() => setFocusedField(null)}
                      style={{ ...fieldStyle('budget'), appearance: 'none' }}
                    >
                      <option value="" style={{ background: '#1a1a2e' }}>Select budget range</option>
                      <option value="under5k" style={{ background: '#1a1a2e' }}>Under $5,000</option>
                      <option value="5k-15k" style={{ background: '#1a1a2e' }}>$5,000 – $15,000</option>
                      <option value="15k-50k" style={{ background: '#1a1a2e' }}>$15,000 – $50,000</option>
                      <option value="50k-100k" style={{ background: '#1a1a2e' }}>$50,000 – $100,000</option>
                      <option value="100k+" style={{ background: '#1a1a2e' }}>$100,000+</option>
                    </select>
                  </div>
                </div>

                <div className="mb-7">
                  <label className="block mb-2 text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Project Description *</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Tell us about your project, timeline, goals, and any specific requirements..."
                    rows={5}
                    style={{ ...fieldStyle('message'), resize: 'none' }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-full transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: 'linear-gradient(to right, #00d4ff, #a855f7)',
                    color: 'white',
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    boxShadow: '0 0 40px rgba(0,212,255,0.3)',
                  }}
                >
                  <Send size={18} />
                  Send Message
                </button>
              </motion.form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            {/* Contact cards */}
            {[
              { icon: <MapPin size={20} />, label: 'Studio Location', value: '42 Studio Row, Los Angeles, CA 90028', color: '#00d4ff' },
              { icon: <Phone size={20} />, label: 'Phone', value: '+1 (424) 555-0198', color: '#a855f7' },
              { icon: <Mail size={20} />, label: 'Email', value: 'hello@cinecraftlabstudio.com', color: '#f59e0b' },
              { icon: <Clock size={20} />, label: 'Hours', value: 'Mon–Fri: 9 AM – 7 PM PST', color: '#ef4444' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="p-5 rounded-2xl flex items-start gap-4"
                style={{ background: `${item.color}06`, border: `1px solid ${item.color}20` }}
              >
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: `${item.color}15`, color: item.color }}>
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: item.color, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>{item.label}</div>
                  <div style={{ color: 'rgba(255,255,255,0.75)', fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.9rem', lineHeight: 1.5 }}>{item.value}</div>
                </div>
              </motion.div>
            ))}

            {/* Social */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>Follow Us</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: <Instagram size={18} />, label: '@cinecraftlabstudio', color: '#a855f7' },
                  { icon: <Youtube size={18} />, label: 'CINECRAFTLAB TV', color: '#ef4444' },
                  { icon: <Twitter size={18} />, label: '@cinecraftlab', color: '#00d4ff' },
                  { icon: <Linkedin size={18} />, label: 'CINECRAFTLAB Studio', color: '#00d4ff' },
                ].map((s, i) => (
                  <a key={i} href="#" className="flex items-center gap-2.5 p-3 rounded-xl transition-all duration-200 hover:scale-105" style={{ background: `${s.color}10`, border: `1px solid ${s.color}20`, color: s.color }}>
                    {s.icon}
                    <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{s.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Map placeholder */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }} className="rounded-2xl overflow-hidden" style={{ height: '200px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', position: 'relative' }}>
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
                <MapPin size={28} style={{ color: '#00d4ff' }} />
                <span style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.8rem' }}>Los Angeles, CA</span>
                <div className="w-32 h-[1px] mt-1" style={{ background: 'linear-gradient(to right, transparent, rgba(0,212,255,0.5), transparent)' }} />
              </div>
              {/* Grid lines for map effect */}
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,212,255,0.5)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Book a Call CTA */}
      <section className="py-16 px-4 sm:px-6 max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-10 rounded-3xl" style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(168,85,247,0.08))', border: '1px solid rgba(0,212,255,0.15)' }}>
          <h2 className="mb-3" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'white' }}>
            Prefer to <span style={{ background: 'linear-gradient(to right, #00d4ff, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Talk?</span>
          </h2>
          <p className="mb-6 max-w-lg mx-auto" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.7 }}>
            Schedule a free 30-minute discovery call with our creative team to discuss your vision.
          </p>
          <button
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
            style={{ background: 'linear-gradient(to right, #00d4ff, #a855f7)', color: 'white', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, boxShadow: '0 0 35px rgba(0,212,255,0.3)', fontSize: '1.05rem' }}
          >
            <Phone size={18} />
            Schedule a Free Call
          </button>
        </motion.div>
      </section>
    </div>
  );
}



