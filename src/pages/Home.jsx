import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap, Users, Trophy, Globe, BookOpen, Award, ArrowRight,
  Star, ChevronLeft, ChevronRight, MapPin, Calendar, CheckCircle
} from 'lucide-react';
import SEO from '../components/SEO';
import CampusToggle from '../components/CampusToggle';

/* ─── Hero Slides ─── */
const heroSlides = [
  {
    title: 'Shaping Tomorrow\'s Leaders',
    subtitle: 'Admissions Open 2026-27',
    description: 'Cambridge-affiliated excellence across Pakistan & UAE. Join the Meritorious family and unlock your child\'s full potential.',
    cta: 'Apply Now',
    ctaLink: '/admissions',
  },
  {
    title: 'CAIE World Toppers',
    subtitle: 'Celebrating Our Achievers',
    description: 'Our students consistently rank among the world\'s highest achievers in Cambridge International Examinations.',
    cta: 'View Achievers',
    ctaLink: '/achievers',
  },
  {
    title: 'Global Campus Network',
    subtitle: 'Pakistan & UAE',
    description: 'Experience world-class education at our state-of-the-art campuses across multiple cities.',
    cta: 'Explore Campuses',
    ctaLink: '/about',
  },
];

/* ─── Stats ─── */
const stats = [
  { value: '30+', label: 'Years of Excellence', icon: Calendar },
  { value: '15,000+', label: 'Graduates', icon: GraduationCap },
  { value: '500+', label: 'Expert Faculty', icon: Users },
  { value: '50+', label: 'World Toppers', icon: Trophy },
];

/* ─── Features ─── */
const features = [
  {
    icon: GraduationCap,
    title: 'Cambridge Curriculum',
    desc: 'Comprehensive O-Level and A-Level programs designed to prepare students for global universities.',
  },
  {
    icon: Users,
    title: 'Expert Faculty',
    desc: 'Highly qualified teachers with decades of experience in Cambridge International Education.',
  },
  {
    icon: Trophy,
    title: 'World Toppers',
    desc: 'Consistent track record of producing CAIE world and country toppers since 2015.',
  },
  {
    icon: Globe,
    title: 'Global Campuses',
    desc: 'Multi-city presence across Pakistan and UAE with world-class facilities.',
  },
  {
    icon: BookOpen,
    title: 'Holistic Development',
    desc: 'Beyond academics — sports, arts, community service, and character building programs.',
  },
  {
    icon: Award,
    title: 'University Placements',
    desc: 'Our graduates secure seats at top universities including Oxford, Cambridge, and Ivy League.',
  },
];

/* ─── Testimonials ─── */
const testimonials = [
  {
    name: 'Ahmed Khan',
    role: 'Parent, A-Level Student',
    text: 'Meritorious transformed my son\'s academic journey. The dedicated faculty and structured approach helped him achieve 4 A*s in his A-Levels.',
    avatar: 'AK',
  },
  {
    name: 'Sarah Malik',
    role: 'CAIE World Topper 2023',
    text: 'The environment at Meritorious pushes you to excel. I owe my Cambridge world ranking to the incredible support system here.',
    avatar: 'SM',
  },
  {
    name: 'Dr. Fatima Ali',
    role: 'Parent, O-Level Student',
    text: 'As a parent, I appreciate the transparency and communication. The school truly partners with parents for student success.',
    avatar: 'FA',
  },
];

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [campus, setCampus] = useState('pakistan');

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <>
      <SEO
        title="Home"
        description="Meritorious High Schools – Premium Cambridge Education in Pakistan & UAE. Admissions open for 2026-27."
        keywords="Meritorious, Cambridge, O-Levels, A-Levels, Pakistan, UAE, School"
      />

      {/* ═══════ HERO SECTION ═══════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-linear-to-br from-navy-950 via-navy-900 to-navy-800">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-gold-500 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-400 rounded-full filter blur-3xl"></div>
          </div>
          {/* Grid Pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          ></div>
        </div>

        <div className="container-custom relative z-10 pt-40 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-gold-500/20 text-gold-400 px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <Star className="w-4 h-4" />
                {heroSlides[currentSlide].subtitle}
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading leading-tight mb-6">
                {heroSlides[currentSlide].title}
              </h1>

              <p className="text-lg text-navy-200 mb-8 max-w-lg leading-relaxed">
                {heroSlides[currentSlide].description}
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link to={heroSlides[currentSlide].ctaLink} className="btn-gold text-base px-8 py-4 group">
                  {heroSlides[currentSlide].cta}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/about" className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all">
                  Learn More
                </Link>
              </div>

              {/* Slide Controls */}
              <div className="flex items-center gap-4">
                <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === currentSlide ? 'w-8 bg-gold-500' : 'w-2 bg-white/30'
                      }`}
                    />
                  ))}
                </div>
                <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="w-full aspect-square max-w-md mx-auto rounded-3xl bg-linear-to-br from-gold-500/30 to-navy-700/50 backdrop-blur-sm border border-white/10 p-8 flex flex-col items-center justify-center text-center">
                  <GraduationCap className="w-24 h-24 text-gold-400 mb-6" />
                  <h3 className="text-2xl font-bold text-white font-heading mb-2">Since 1995</h3>
                  <p className="text-navy-200">Three Decades of Academic Excellence</p>
                  <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-2xl font-bold text-gold-400">30+</p>
                      <p className="text-xs text-navy-300">Years</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-2xl font-bold text-gold-400">7+</p>
                      <p className="text-xs text-navy-300">Cities</p>
                    </div>
                  </div>
                </div>
                {/* Floating badges */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-900">Cambridge</p>
                    <p className="text-xs text-navy-500">Affiliated</p>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-900">50+ World</p>
                    <p className="text-xs text-navy-500">Toppers</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ STATS BAR ═══════ */}
      <section className="bg-white relative z-10 -mt-2">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white rounded-2xl shadow-xl p-8 -mt-16 relative z-20 border border-navy-100">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-gold-500 mx-auto mb-2" />
                <p className="text-3xl md:text-4xl font-bold text-navy-900 font-heading">{stat.value}</p>
                <p className="text-sm text-navy-500 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CAMPUS TOGGLE ═══════ */}
      <section className="section-padding bg-navy-50">
        <div className="container-custom text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 font-heading mb-4">
              Our Global Presence
            </h2>
            <p className="text-navy-500 max-w-2xl mx-auto mb-8">
              Meritorious High Schools operates across major cities in Pakistan and the UAE,
              providing consistent world-class education at every campus.
            </p>
            <div className="flex justify-center mb-10">
              <CampusToggle selected={campus} onSelect={setCampus} />
            </div>
          </motion.div>

          <motion.div
            key={campus}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {(campus === 'pakistan'
              ? [
                  { city: 'Lahore', type: 'Main Campus', students: '3,000+' },
                  { city: 'Islamabad', type: 'Capital Campus', students: '1,500+' },
                  { city: 'Faisalabad', type: 'Regional Campus', students: '2,000+' },
                  { city: 'Multan', type: 'South Punjab', students: '1,200+' },
                  { city: 'Sangla Hill', type: 'Founding Campus', students: '2,500+' },
                ]
              : [
                  { city: 'Abu Dhabi', type: 'UAE Campus', students: '800+' },
                  { city: 'Dubai', type: 'Dubai Campus', students: '600+' },
                ]
            ).map((c, i) => (
              <motion.div
                key={c.city}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-navy-100"
              >
                <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <MapPin className="w-6 h-6 text-gold-600" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 font-heading">{c.city}</h3>
                <p className="text-sm text-gold-600 font-medium mt-1">{c.type}</p>
                <p className="text-sm text-navy-500 mt-2">{c.students} Students</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════ WHY MERITORIOUS ═══════ */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 font-heading mt-2 mb-4">
              Why Meritorious?
            </h2>
            <p className="text-navy-500 max-w-2xl mx-auto">
              We combine time-tested teaching methods with modern pedagogy to create
              an environment where every student thrives.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="group bg-white rounded-2xl p-8 border border-navy-100 hover:border-gold-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-gold-100 transition-colors">
                  <feature.icon className="w-7 h-7 text-navy-700 group-hover:text-gold-600 transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 font-heading mb-3">{feature.title}</h3>
                <p className="text-navy-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="section-padding bg-navy-900">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-heading mt-2 mb-4">
              What Our Community Says
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="bg-navy-800/50 backdrop-blur rounded-2xl p-8 border border-navy-700"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-gold-400 fill-gold-400" />
                  ))}
                </div>
                <p className="text-navy-200 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center text-navy-900 font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-navy-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA SECTION ═══════ */}
      <section className="section-padding bg-linear-to-r from-gold-400 via-gold-500 to-gold-600">
        <div className="container-custom text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 font-heading mb-4">
              Admissions Are Now Open
            </h2>
            <p className="text-navy-800 max-w-2xl mx-auto mb-8 text-lg">
              Secure your child's future with a Meritorious education. Limited seats available for 2026-27.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/admissions" className="btn-primary text-base px-8 py-4">
                Start Application
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link to="/contact" className="inline-flex items-center px-8 py-4 border-2 border-navy-900 text-navy-900 font-semibold rounded-lg hover:bg-navy-900 hover:text-white transition-all">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
