import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle, Globe } from 'lucide-react';
import SEO from '../components/SEO';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const campuses = [
  { city: 'Lahore', address: 'Main Campus, Johar Town, Lahore', phone: '+92-42-3576-1234', email: 'lahore@meritorious.edu.pk' },
  { city: 'Islamabad', address: 'F-7 Markaz, Islamabad', phone: '+92-51-2876-543', email: 'islamabad@meritorious.edu.pk' },
  { city: 'Faisalabad', address: 'Peoples Colony, Faisalabad', phone: '+92-41-8765-432', email: 'faisalabad@meritorious.edu.pk' },
  { city: 'Sangla Hill', address: 'Main GT Road, Sangla Hill', phone: '+92-49-4321-567', email: 'sanglahil@meritorious.edu.pk' },
  { city: 'Abu Dhabi', address: 'Al Mushrif Area, Abu Dhabi, UAE', phone: '+971-2-678-1234', email: 'abudhabi@meritorious.edu.pk' },
  { city: 'Dubai', address: 'Al Barsha, Dubai, UAE', phone: '+971-4-567-8901', email: 'dubai@meritorious.edu.pk' },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', campus: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Invalid email';
    if (!formData.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  return (
    <>
      <SEO title="Contact Us" description="Get in touch with Meritorious High Schools. Find campus addresses, phone numbers, and send us a message." />

      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-linear-to-br from-navy-950 via-navy-900 to-navy-800">
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mt-3 mb-6">Contact Us</h1>
            <p className="text-lg text-navy-200">Have questions? We'd love to hear from you. Reach out to any of our campuses.</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 -mt-24 relative z-20">
            {[
              { icon: Phone, title: 'Call Us', info: '+92-42-3576-1234', sub: 'Mon–Sat, 8am–5pm', color: 'bg-blue-100 text-blue-600' },
              { icon: Mail, title: 'Email Us', info: 'info@meritorious.edu.pk', sub: 'We reply within 24 hours', color: 'bg-green-100 text-green-600' },
              { icon: MessageCircle, title: 'WhatsApp', info: '+92-300-1234567', sub: 'Quick chat support', color: 'bg-emerald-100 text-emerald-600' },
            ].map((card, i) => (
              <motion.div key={card.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                className="bg-white rounded-2xl p-6 shadow-xl border border-navy-100 text-center hover:shadow-2xl transition-shadow">
                <div className={`w-14 h-14 ${card.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <card.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-navy-900 font-heading">{card.title}</h3>
                <p className="text-gold-600 font-medium mt-1">{card.info}</p>
                <p className="text-xs text-navy-400 mt-1">{card.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <h2 className="text-2xl font-bold text-navy-900 font-heading mb-6">Send Us a Message</h2>

              {submitted ? (
                <div className="bg-white rounded-2xl p-10 shadow-lg border border-navy-100 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 font-heading mb-2">Message Sent!</h3>
                  <p className="text-navy-500">Thank you, {formData.name}. We'll respond within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg border border-navy-100 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Full Name *</label>
                      <input type="text" value={formData.name} onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Your name"
                        className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-400' : 'border-navy-200'} focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm`} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Email Address *</label>
                      <input type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)}
                        placeholder="your@email.com"
                        className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-400' : 'border-navy-200'} focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm`} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Phone Number</label>
                      <input type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+92-300-1234567"
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Preferred Campus</label>
                      <select value={formData.campus} onChange={(e) => updateField('campus', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm bg-white">
                        <option value="">Select campus...</option>
                        {campuses.map(c => <option key={c.city} value={c.city}>{c.city}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">Subject</label>
                    <input type="text" value={formData.subject} onChange={(e) => updateField('subject', e.target.value)}
                      placeholder="What's this about?"
                      className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">Message *</label>
                    <textarea value={formData.message} onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Your message..."
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-400' : 'border-navy-200'} focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm resize-none`} />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>
                  <button type="submit" className="btn-gold w-full">
                    Send Message <Send className="w-4 h-4 ml-2" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
              <h2 className="text-2xl font-bold text-navy-900 font-heading mb-6">Find Us</h2>
              <div className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden">
                <iframe
                  title="Meritorious High Schools Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.5!2d74.35!3d31.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEyLjAiTiA3NMKwMjEnMDAuMCJF!5e0!3m2!1sen!2s!4v1"
                  className="w-full h-75"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Campus List */}
              <div className="mt-8 space-y-4">
                {campuses.map((c, i) => (
                  <motion.div key={c.city} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                    className="bg-white rounded-xl p-4 shadow-sm border border-navy-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-gold-100 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-gold-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-navy-900 text-sm">{c.city} Campus</h4>
                      <p className="text-xs text-navy-500 mt-0.5">{c.address}</p>
                      <div className="flex flex-wrap gap-4 mt-2">
                        <a href={`tel:${c.phone}`} className="text-xs text-gold-600 hover:underline flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {c.phone}
                        </a>
                        <a href={`mailto:${c.email}`} className="text-xs text-gold-600 hover:underline flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {c.email}
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-2xl mx-auto">
            <Clock className="w-12 h-12 text-gold-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-navy-900 font-heading mb-4">Office Hours</h2>
            <div className="bg-navy-50 rounded-2xl p-8 border border-navy-100">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-right text-navy-500">Monday – Friday</div>
                <div className="text-left font-semibold text-navy-900">8:00 AM – 5:00 PM</div>
                <div className="text-right text-navy-500">Saturday</div>
                <div className="text-left font-semibold text-navy-900">9:00 AM – 1:00 PM</div>
                <div className="text-right text-navy-500">Sunday</div>
                <div className="text-left font-semibold text-navy-900">Closed</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
