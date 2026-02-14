import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, BookOpen, Calendar, Search, Filter, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5 } }),
};

const resourceCategories = ['All', 'Newsletters', 'Brochures', 'Calendars', 'Policies', 'Forms'];

const resources = [
  { title: 'School Newsletter — January 2026', category: 'Newsletters', date: 'Jan 2026', size: '2.4 MB', type: 'PDF' },
  { title: 'School Newsletter — December 2025', category: 'Newsletters', date: 'Dec 2025', size: '2.1 MB', type: 'PDF' },
  { title: 'School Newsletter — November 2025', category: 'Newsletters', date: 'Nov 2025', size: '1.8 MB', type: 'PDF' },
  { title: 'Admissions Brochure 2026-27', category: 'Brochures', date: 'Oct 2025', size: '5.2 MB', type: 'PDF' },
  { title: 'O-Level Program Guide', category: 'Brochures', date: 'Sep 2025', size: '3.8 MB', type: 'PDF' },
  { title: 'A-Level Program Guide', category: 'Brochures', date: 'Sep 2025', size: '4.1 MB', type: 'PDF' },
  { title: 'School Prospectus 2025-26', category: 'Brochures', date: 'Aug 2025', size: '8.5 MB', type: 'PDF' },
  { title: 'Academic Calendar 2025-26', category: 'Calendars', date: 'Aug 2025', size: '1.2 MB', type: 'PDF' },
  { title: 'Examination Schedule — May/June 2026', category: 'Calendars', date: 'Jan 2026', size: '0.8 MB', type: 'PDF' },
  { title: 'Holiday Calendar 2026', category: 'Calendars', date: 'Dec 2025', size: '0.5 MB', type: 'PDF' },
  { title: 'Student Code of Conduct', category: 'Policies', date: 'Aug 2025', size: '1.1 MB', type: 'PDF' },
  { title: 'Anti-Bullying Policy', category: 'Policies', date: 'Aug 2025', size: '0.7 MB', type: 'PDF' },
  { title: 'Fee Refund Policy', category: 'Policies', date: 'Jul 2025', size: '0.4 MB', type: 'PDF' },
  { title: 'Transport Application Form', category: 'Forms', date: 'Aug 2025', size: '0.3 MB', type: 'PDF' },
  { title: 'Leave Application Form', category: 'Forms', date: 'Aug 2025', size: '0.2 MB', type: 'PDF' },
  { title: 'Character Certificate Request', category: 'Forms', date: 'Aug 2025', size: '0.2 MB', type: 'PDF' },
];

const categoryIcons = {
  Newsletters: FileText,
  Brochures: BookOpen,
  Calendars: Calendar,
  Policies: FileText,
  Forms: FileText,
};

const categoryColors = {
  Newsletters: 'bg-blue-100 text-blue-700',
  Brochures: 'bg-purple-100 text-purple-700',
  Calendars: 'bg-green-100 text-green-700',
  Policies: 'bg-orange-100 text-orange-700',
  Forms: 'bg-red-100 text-red-700',
};

export default function ResourceHub() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = resources.filter(r => {
    const matchesCat = category === 'All' || r.category === category;
    const matchesSearch = !search || r.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <SEO title="Resource Hub" description="Download newsletters, brochures, calendars, and forms from Meritorious High Schools." />

      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-linear-to-br from-navy-950 via-navy-900 to-navy-800">
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Downloads</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mt-3 mb-6">Resource Hub</h1>
            <p className="text-lg text-navy-200">Access newsletters, brochures, academic calendars, and important forms — all in one place.</p>
          </motion.div>
        </div>
      </section>

      {/* Resources */}
      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          {/* Search & Filters */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-10 border border-navy-100 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
              <input
                type="text"
                placeholder="Search resources..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <Filter className="w-4 h-4 text-navy-400 shrink-0" />
              {resourceCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    category === cat ? 'bg-navy-900 text-white' : 'bg-navy-100 text-navy-600 hover:bg-navy-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-navy-500 mb-6">Showing {filtered.length} resource{filtered.length !== 1 ? 's' : ''}</p>

          {/* Resource List */}
          <div className="space-y-4">
            {filtered.map((resource, i) => {
              const Icon = categoryIcons[resource.category] || FileText;
              return (
                <motion.div
                  key={resource.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  className="bg-white rounded-xl p-5 shadow-sm border border-navy-100 hover:shadow-md hover:border-gold-200 transition-all flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold-100 transition-colors">
                    <Icon className="w-6 h-6 text-navy-400 group-hover:text-gold-600 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-navy-900 text-sm truncate">{resource.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${categoryColors[resource.category]}`}>
                        {resource.category}
                      </span>
                      <span className="text-xs text-navy-400">{resource.date}</span>
                      <span className="text-xs text-navy-400">{resource.size}</span>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-navy-50 text-navy-600 text-sm font-medium hover:bg-gold-500 hover:text-navy-900 transition-all shrink-0">
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download</span>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <FileText className="w-16 h-16 text-navy-200 mx-auto mb-4" />
              <p className="text-navy-500 text-lg">No resources found.</p>
              <button onClick={() => { setSearch(''); setCategory('All'); }} className="text-gold-600 font-medium mt-2 hover:underline">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
