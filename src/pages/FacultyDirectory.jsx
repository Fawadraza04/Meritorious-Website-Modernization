import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Mail, GraduationCap } from 'lucide-react';
import SEO from '../components/SEO';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5 } }),
};

const departments = ['All', 'O-Levels', 'A-Levels', 'Middle School', 'Primary', 'Administration'];

const faculty = [
  { name: 'Dr. Sarah Hassan', dept: 'A-Levels', subject: 'Physics', qualification: 'PhD Physics, Cambridge', exp: '15 years', campus: 'Lahore' },
  { name: 'Mr. Ahmed Raza', dept: 'A-Levels', subject: 'Mathematics', qualification: 'MSc Mathematics, LUMS', exp: '12 years', campus: 'Lahore' },
  { name: 'Mrs. Fatima Noor', dept: 'A-Levels', subject: 'Chemistry', qualification: 'MSc Chemistry, Punjab University', exp: '10 years', campus: 'Islamabad' },
  { name: 'Mr. Bilal Khan', dept: 'O-Levels', subject: 'English Literature', qualification: 'MA English, Oxford', exp: '14 years', campus: 'Lahore' },
  { name: 'Ms. Ayesha Malik', dept: 'O-Levels', subject: 'Biology', qualification: 'MSc Biotechnology', exp: '8 years', campus: 'Faisalabad' },
  { name: 'Mr. Usman Ali', dept: 'O-Levels', subject: 'Computer Science', qualification: 'BS Computer Science, FAST', exp: '6 years', campus: 'Lahore' },
  { name: 'Mrs. Nadia Iqbal', dept: 'O-Levels', subject: 'Mathematics', qualification: 'MSc Mathematics', exp: '11 years', campus: 'Multan' },
  { name: 'Mr. Imran Shahid', dept: 'Middle School', subject: 'Science', qualification: 'MSc Physics', exp: '9 years', campus: 'Sangla Hill' },
  { name: 'Mrs. Zara Ahmed', dept: 'Middle School', subject: 'English', qualification: 'MA English Literature', exp: '7 years', campus: 'Lahore' },
  { name: 'Ms. Hina Parveen', dept: 'Middle School', subject: 'Mathematics', qualification: 'MSc Mathematics', exp: '5 years', campus: 'Islamabad' },
  { name: 'Mr. Tariq Mehmood', dept: 'Primary', subject: 'General Studies', qualification: 'B.Ed', exp: '13 years', campus: 'Faisalabad' },
  { name: 'Mrs. Samina Khalid', dept: 'Primary', subject: 'Art & Craft', qualification: 'BFA, NCA', exp: '10 years', campus: 'Lahore' },
  { name: 'Dr. Khalid Mahmood', dept: 'Administration', subject: 'Director Academics', qualification: 'PhD Education, UK', exp: '20 years', campus: 'Lahore' },
  { name: 'Mrs. Rabia Anwar', dept: 'Administration', subject: 'Counselor', qualification: 'MSc Psychology', exp: '12 years', campus: 'Lahore' },
  { name: 'Mr. Waseem Ahmad', dept: 'A-Levels', subject: 'Economics', qualification: 'MA Economics, LSE', exp: '9 years', campus: 'Abu Dhabi' },
  { name: 'Ms. Maryam Javed', dept: 'O-Levels', subject: 'Urdu', qualification: 'MA Urdu, GCU', exp: '11 years', campus: 'Dubai' },
];

const colors = {
  'A-Levels': 'bg-blue-100 text-blue-700',
  'O-Levels': 'bg-green-100 text-green-700',
  'Middle School': 'bg-purple-100 text-purple-700',
  'Primary': 'bg-orange-100 text-orange-700',
  'Administration': 'bg-red-100 text-red-700',
};

export default function FacultyDirectory() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');

  const filtered = useMemo(() => {
    return faculty.filter(f => {
      const matchesDept = department === 'All' || f.dept === department;
      const matchesSearch = !search ||
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.subject.toLowerCase().includes(search.toLowerCase()) ||
        f.campus.toLowerCase().includes(search.toLowerCase());
      return matchesDept && matchesSearch;
    });
  }, [search, department]);

  return (
    <>
      <SEO title="Faculty Directory" description="Meet the expert teachers at Meritorious High Schools. Filter by department." />

      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-linear-to-br from-navy-950 via-navy-900 to-navy-800">
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Our Team</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mt-3 mb-6">Faculty Directory</h1>
            <p className="text-lg text-navy-200">Discover our highly qualified educators dedicated to nurturing Cambridge excellence.</p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          {/* Search & Filter Bar */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-10 border border-navy-100 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
              <input
                type="text"
                placeholder="Search by name, subject, or campus..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <Filter className="w-4 h-4 text-navy-400 shrink-0" />
              {departments.map(dept => (
                <button
                  key={dept}
                  onClick={() => setDepartment(dept)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    department === dept
                      ? 'bg-navy-900 text-white'
                      : 'bg-navy-100 text-navy-600 hover:bg-navy-200'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <p className="text-sm text-navy-500 mb-6">Showing {filtered.length} faculty member{filtered.length !== 1 ? 's' : ''}</p>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((person, i) => (
              <motion.div
                key={person.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 shadow-lg border border-navy-100 hover:shadow-xl hover:border-gold-200 transition-all group"
              >
                {/* Avatar */}
                <div className="w-16 h-16 bg-linear-to-br from-navy-800 to-navy-600 rounded-2xl flex items-center justify-center mb-4 text-white font-bold text-lg group-hover:from-gold-500 group-hover:to-gold-600 group-hover:text-navy-900 transition-all">
                  {person.name.split(' ').slice(1).map(n => n[0]).join('')}
                </div>

                <h3 className="text-base font-bold text-navy-900 font-heading">{person.name}</h3>
                <p className="text-gold-600 text-sm font-medium mt-1">{person.subject}</p>

                <div className="mt-3 space-y-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${colors[person.dept]}`}>
                    {person.dept}
                  </span>
                  <p className="text-xs text-navy-500 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> {person.qualification}
                  </p>
                  <p className="text-xs text-navy-400">{person.exp} experience • {person.campus}</p>
                </div>

                <button className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-navy-50 text-navy-600 text-sm hover:bg-navy-100 transition-colors">
                  <Mail className="w-3.5 h-3.5" /> Contact
                </button>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <GraduationCap className="w-16 h-16 text-navy-200 mx-auto mb-4" />
              <p className="text-navy-500 text-lg">No faculty members found matching your criteria.</p>
              <button onClick={() => { setSearch(''); setDepartment('All'); }} className="text-gold-600 font-medium mt-2 hover:underline">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
