import { motion } from 'framer-motion';
import { Award, BookOpen, Users, Target, Eye, Heart, GraduationCap, Globe, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const timeline = [
  { year: '1995', title: 'Founded', desc: 'Meritorious School established in Sangla Hill with a vision for Cambridge education.' },
  { year: '2002', title: 'Cambridge Affiliation', desc: 'Official Cambridge International School status achieved.' },
  { year: '2008', title: 'Expansion', desc: 'Opened campuses in Lahore and Faisalabad.' },
  { year: '2013', title: 'First World Topper', desc: 'First CAIE World Top position secured by a Meritorious student.' },
  { year: '2018', title: 'UAE Expansion', desc: 'International expansion with campus launch in Abu Dhabi, UAE.' },
  { year: '2024', title: 'Digital Modernization', desc: '30 years of excellence — launching modern digital presence.' },
];

const values = [
  { icon: Target, title: 'Excellence', desc: 'We strive for academic and personal excellence in everything we do.' },
  { icon: Heart, title: 'Integrity', desc: 'Building character through honesty, ethics, and moral values.' },
  { icon: Users, title: 'Community', desc: 'Fostering a strong sense of belonging and mutual respect.' },
  { icon: Globe, title: 'Global Mindset', desc: 'Preparing students to thrive in an interconnected world.' },
];

const leadership = [
  { name: 'Prof. Muhammad Ahmad', role: 'Founder & Chairman', desc: 'Visionary leader with 30+ years in education.' },
  { name: 'Dr. Ayesha Siddiqui', role: 'Director Academics', desc: 'PhD in Education, former Cambridge examiner.' },
  { name: 'Mr. Hassan Ali', role: 'Principal – Lahore', desc: 'M.Ed with 20 years of administrative experience.' },
  { name: 'Mrs. Nadia Khan', role: 'Principal – UAE', desc: 'International education specialist.' },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Meritorious High Schools — 30 years of Cambridge education excellence across Pakistan and UAE."
      />

      {/* Hero Banner */}
      <section className="relative pt-40 pb-20 bg-linear-to-br from-navy-950 via-navy-900 to-navy-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-gold-500 rounded-full filter blur-3xl"></div>
        </div>
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mt-3 mb-6">
              Three Decades of Shaping Futures
            </h1>
            <p className="text-lg text-navy-200 leading-relaxed">
              Since 1995, Meritorious High Schools has been at the forefront of quality education in Pakistan,
              expanding to the UAE and consistently producing world-class results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-navy-50 rounded-2xl p-8 border border-navy-100">
              <div className="w-14 h-14 bg-navy-900 rounded-2xl flex items-center justify-center mb-5">
                <Eye className="w-7 h-7 text-gold-400" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 font-heading mb-4">Our Vision</h3>
              <p className="text-navy-600 leading-relaxed">
                To be recognized as the leading educational institution in South Asia and the Middle East,
                producing morally upright global citizens equipped with knowledge, skills, and values
                to positively transform their communities.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}
              className="bg-gold-50 rounded-2xl p-8 border border-gold-200">
              <div className="w-14 h-14 bg-gold-500 rounded-2xl flex items-center justify-center mb-5">
                <Target className="w-7 h-7 text-navy-900" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 font-heading mb-4">Our Mission</h3>
              <p className="text-navy-600 leading-relaxed">
                To deliver world-class Cambridge education through innovative teaching, a nurturing environment,
                and a curriculum that balances academic rigor with holistic development,
                preparing students for excellence in higher education and beyond.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">Our Foundation</span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 font-heading mt-2">Core Values</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div key={v.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                className="bg-white rounded-2xl p-6 text-center border border-navy-100 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gold-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-8 h-8 text-gold-600" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 font-heading mb-2">{v.title}</h3>
                <p className="text-sm text-navy-500">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 font-heading mt-2">Milestones</h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-navy-200 hidden md:block"></div>
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div key={item.year} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                  className={`md:flex items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-navy-100 inline-block">
                      <span className="text-gold-500 font-bold text-lg font-heading">{item.year}</span>
                      <h3 className="text-xl font-bold text-navy-900 font-heading mt-1">{item.title}</h3>
                      <p className="text-sm text-navy-500 mt-2">{item.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center justify-center w-4 h-4 bg-gold-500 rounded-full border-4 border-white shadow-md absolute left-1/2 transform -translate-x-1/2"></div>
                  <div className="md:w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="section-padding bg-navy-900">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-heading mt-2">Leadership</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((person, i) => (
              <motion.div key={person.name} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                className="bg-navy-800/50 rounded-2xl p-6 text-center border border-navy-700 hover:border-gold-500/30 transition-colors">
                <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4 text-navy-900 font-bold text-xl">
                  {person.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-lg font-bold text-white font-heading">{person.name}</h3>
                <p className="text-gold-400 text-sm font-medium mt-1">{person.role}</p>
                <p className="text-navy-300 text-sm mt-3">{person.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 font-heading mb-12">Accreditations & Affiliations</h2>
            <div className="flex flex-wrap justify-center gap-8">
              {['Cambridge Assessment International Education', 'British Council', 'Education Board Pakistan', 'UAE Ministry of Education'].map((a, i) => (
                <motion.div key={a} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                  className="flex items-center gap-3 bg-navy-50 px-6 py-4 rounded-xl border border-navy-100">
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="text-sm font-medium text-navy-700">{a}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
