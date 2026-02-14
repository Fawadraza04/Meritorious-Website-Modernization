import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Trophy, Star, Award, Filter } from 'lucide-react';
import SEO from '../components/SEO';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5 } }),
};

const years = ['All', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015'];
const categories = ['All', 'World Topper', 'Country Topper', 'High Achiever'];

const achievers = [
  { name: 'Muhammad Ali Khan', year: '2024', category: 'World Topper', subject: 'Physics (A-Level)', grade: 'A*', rank: 'World #1', campus: 'Lahore' },
  { name: 'Fatima Zahra', year: '2024', category: 'World Topper', subject: 'Chemistry (A-Level)', grade: 'A*', rank: 'World #2', campus: 'Lahore' },
  { name: 'Hassan Raza', year: '2024', category: 'Country Topper', subject: 'Mathematics (A-Level)', grade: 'A*', rank: 'Pakistan #1', campus: 'Islamabad' },
  { name: 'Aisha Siddiqui', year: '2024', category: 'High Achiever', subject: '8 A*s in O-Levels', grade: 'A*', rank: 'Top 10', campus: 'Lahore' },
  { name: 'Usman Ahmed', year: '2023', category: 'World Topper', subject: 'Biology (O-Level)', grade: 'A*', rank: 'World #1', campus: 'Faisalabad' },
  { name: 'Maryam Khalid', year: '2023', category: 'World Topper', subject: 'English (O-Level)', grade: 'A*', rank: 'World #3', campus: 'Lahore' },
  { name: 'Bilal Shahid', year: '2023', category: 'Country Topper', subject: 'Computer Science', grade: 'A*', rank: 'Pakistan #1', campus: 'Lahore' },
  { name: 'Sara Malik', year: '2023', category: 'High Achiever', subject: '7 A*s in O-Levels', grade: 'A*', rank: 'Top 5', campus: 'Multan' },
  { name: 'Zainab Ali', year: '2022', category: 'World Topper', subject: 'Mathematics (O-Level)', grade: 'A*', rank: 'World #1', campus: 'Lahore' },
  { name: 'Ahmad Hassan', year: '2022', category: 'Country Topper', subject: 'Physics (O-Level)', grade: 'A*', rank: 'Pakistan #2', campus: 'Sangla Hill' },
  { name: 'Nadia Khan', year: '2022', category: 'High Achiever', subject: '9 A*s in O-Levels', grade: 'A*', rank: 'Top 3', campus: 'Islamabad' },
  { name: 'Imran Javed', year: '2021', category: 'World Topper', subject: 'Accounting (A-Level)', grade: 'A*', rank: 'World #2', campus: 'Lahore' },
  { name: 'Hira Parveen', year: '2021', category: 'Country Topper', subject: 'Economics (A-Level)', grade: 'A*', rank: 'Pakistan #1', campus: 'Faisalabad' },
  { name: 'Ali Raza', year: '2020', category: 'World Topper', subject: 'Chemistry (O-Level)', grade: 'A*', rank: 'World #1', campus: 'Lahore' },
  { name: 'Sana Fatima', year: '2020', category: 'High Achiever', subject: '8 A*s in O-Levels', grade: 'A*', rank: 'Top 5', campus: 'Abu Dhabi' },
  { name: 'Hamza Sheikh', year: '2019', category: 'World Topper', subject: 'Physics (O-Level)', grade: 'A*', rank: 'World #2', campus: 'Lahore' },
  { name: 'Anum Tariq', year: '2018', category: 'World Topper', subject: 'Biology (A-Level)', grade: 'A*', rank: 'World #1', campus: 'Lahore' },
  { name: 'Faisal Khan', year: '2017', category: 'Country Topper', subject: 'Mathematics (A-Level)', grade: 'A*', rank: 'Pakistan #1', campus: 'Sangla Hill' },
  { name: 'Rabia Anwar', year: '2016', category: 'World Topper', subject: 'English (A-Level)', grade: 'A*', rank: 'World #3', campus: 'Lahore' },
  { name: 'Kamran Ali', year: '2015', category: 'World Topper', subject: 'Chemistry (A-Level)', grade: 'A*', rank: 'World #1', campus: 'Lahore' },
];

const categoryIcons = {
  'World Topper': Trophy,
  'Country Topper': Award,
  'High Achiever': Star,
};

const categoryColors = {
  'World Topper': 'bg-gold-100 text-gold-700 border-gold-200',
  'Country Topper': 'bg-blue-100 text-blue-700 border-blue-200',
  'High Achiever': 'bg-green-100 text-green-700 border-green-200',
};

export default function Achievers() {
  const [search, setSearch] = useState('');
  const [yearFilter, setYearFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');

  const filtered = useMemo(() => {
    return achievers.filter(a => {
      const matchesYear = yearFilter === 'All' || a.year === yearFilter;
      const matchesCat = catFilter === 'All' || a.category === catFilter;
      const matchesSearch = !search ||
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.subject.toLowerCase().includes(search.toLowerCase()) ||
        a.campus.toLowerCase().includes(search.toLowerCase());
      return matchesYear && matchesCat && matchesSearch;
    });
  }, [search, yearFilter, catFilter]);

  const worldToppers = achievers.filter(a => a.category === 'World Topper').length;

  return (
    <>
      <SEO title="Achievers Gallery" description="Hall of Fame — Meritorious High Schools CAIE World & Country Toppers from 2015 to 2024." />

      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-linear-to-br from-navy-950 via-navy-900 to-navy-800">
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">CAIE Results 2015–2024</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mt-3 mb-6">Hall of Fame</h1>
            <p className="text-lg text-navy-200">Celebrating a decade of Cambridge examination excellence.</p>
          </motion.div>
          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-10">
            {[
              { value: `${worldToppers}+`, label: 'World Toppers', icon: Trophy },
              { value: '10', label: 'Years of Records', icon: Star },
              { value: '100%', label: 'Pass Rate', icon: Award },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-xl px-5 py-3">
                <s.icon className="w-6 h-6 text-gold-400" />
                <div>
                  <p className="text-xl font-bold text-white">{s.value}</p>
                  <p className="text-xs text-navy-300">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-10 border border-navy-100 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
              <input
                type="text"
                placeholder="Search achievers by name, subject, or campus..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <Filter className="w-4 h-4 text-navy-400 shrink-0" />
                <span className="text-xs text-navy-500 shrink-0">Year:</span>
                {years.map(y => (
                  <button key={y} onClick={() => setYearFilter(y)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                      yearFilter === y ? 'bg-navy-900 text-white' : 'bg-navy-100 text-navy-600 hover:bg-navy-200'
                    }`}>
                    {y}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-xs text-navy-500 shrink-0">Category:</span>
                {categories.map(c => (
                  <button key={c} onClick={() => setCatFilter(c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                      catFilter === c ? 'bg-gold-500 text-navy-900' : 'bg-navy-100 text-navy-600 hover:bg-navy-200'
                    }`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="text-sm text-navy-500 mb-6">Showing {filtered.length} achiever{filtered.length !== 1 ? 's' : ''}</p>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((a, i) => {
              const Icon = categoryIcons[a.category];
              return (
                <motion.div key={`${a.name}-${a.year}`} initial="hidden" whileInView="visible"
                  viewport={{ once: true }} custom={i} variants={fadeUp}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-navy-100 hover:shadow-xl hover:border-gold-200 transition-all relative overflow-hidden">
                  {a.category === 'World Topper' && (
                    <div className="absolute top-0 right-0 bg-gold-500 text-navy-900 text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                      🏆 WORLD
                    </div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-linear-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center text-navy-900 font-bold text-lg shrink-0">
                      {a.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-900 font-heading text-sm">{a.name}</h3>
                      <p className="text-gold-600 text-xs font-medium mt-0.5">{a.rank}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm text-navy-700">{a.subject}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border ${categoryColors[a.category]}`}>
                        <Icon className="w-3 h-3" /> {a.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-navy-100 text-navy-600">{a.year}</span>
                    </div>
                    <p className="text-xs text-navy-400">{a.campus} Campus</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Trophy className="w-16 h-16 text-navy-200 mx-auto mb-4" />
              <p className="text-navy-500 text-lg">No achievers found matching your criteria.</p>
              <button onClick={() => { setSearch(''); setYearFilter('All'); setCatFilter('All'); }} className="text-gold-600 font-medium mt-2 hover:underline">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
