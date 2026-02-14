import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Info, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';
import CampusToggle from '../components/CampusToggle';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const feeData = {
  pakistan: {
    currency: 'PKR',
    sections: [
      {
        title: 'Primary Section',
        grades: 'Nursery – Grade 5',
        fees: [
          { item: 'Admission Fee (One-time)', amount: '25,000' },
          { item: 'Monthly Tuition Fee', amount: '12,000' },
          { item: 'Annual Examination Fee', amount: '5,000' },
          { item: 'Lab / Activity Fee (Annual)', amount: '3,000' },
        ],
      },
      {
        title: 'Middle School',
        grades: 'Grade 6 – Grade 8',
        fees: [
          { item: 'Admission Fee (One-time)', amount: '30,000' },
          { item: 'Monthly Tuition Fee', amount: '15,000' },
          { item: 'Annual Examination Fee', amount: '6,000' },
          { item: 'Lab / Activity Fee (Annual)', amount: '5,000' },
        ],
      },
      {
        title: 'O-Levels',
        grades: 'Grade 9 – Grade 10',
        fees: [
          { item: 'Admission Fee (One-time)', amount: '40,000' },
          { item: 'Monthly Tuition Fee', amount: '22,000' },
          { item: 'CAIE Registration Fee (Annual)', amount: '15,000' },
          { item: 'Lab Fee (Annual)', amount: '8,000' },
          { item: 'Examination Fee (Per Subject)', amount: '12,000' },
        ],
      },
      {
        title: 'A-Levels',
        grades: 'AS & A2',
        fees: [
          { item: 'Admission Fee (One-time)', amount: '50,000' },
          { item: 'Monthly Tuition Fee', amount: '28,000' },
          { item: 'CAIE Registration Fee (Annual)', amount: '20,000' },
          { item: 'Lab Fee (Annual)', amount: '10,000' },
          { item: 'Examination Fee (Per Subject)', amount: '15,000' },
        ],
      },
    ],
  },
  uae: {
    currency: 'AED',
    sections: [
      {
        title: 'Primary Section',
        grades: 'KG – Grade 5',
        fees: [
          { item: 'Admission Fee (One-time)', amount: '2,500' },
          { item: 'Term Tuition Fee (3 terms/yr)', amount: '8,000' },
          { item: 'Annual Activity Fee', amount: '1,500' },
        ],
      },
      {
        title: 'Middle & Secondary',
        grades: 'Grade 6 – Grade 10',
        fees: [
          { item: 'Admission Fee (One-time)', amount: '3,000' },
          { item: 'Term Tuition Fee (3 terms/yr)', amount: '12,000' },
          { item: 'CAIE Registration Fee', amount: '2,000' },
          { item: 'Lab Fee (Annual)', amount: '1,000' },
        ],
      },
      {
        title: 'A-Levels',
        grades: 'AS & A2',
        fees: [
          { item: 'Admission Fee (One-time)', amount: '3,500' },
          { item: 'Term Tuition Fee (3 terms/yr)', amount: '15,000' },
          { item: 'CAIE Registration Fee', amount: '2,500' },
          { item: 'Lab Fee (Annual)', amount: '1,500' },
        ],
      },
    ],
  },
};

export default function FeeStructure() {
  const [campus, setCampus] = useState('pakistan');
  const data = feeData[campus];

  return (
    <>
      <SEO title="Fee Structure" description="Transparent fee structure for Meritorious High Schools across all grade levels." />

      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-linear-to-br from-navy-950 via-navy-900 to-navy-800">
        <div className="container-custom relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Transparent Pricing</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mt-3 mb-6">Fee Structure</h1>
            <p className="text-lg text-navy-200">Clear and straightforward fee details for all grade levels, categorized by campus.</p>
          </motion.div>
        </div>
      </section>

      {/* Fee Tables */}
      <section className="section-padding bg-navy-50">
        <div className="container-custom">
          {/* Campus Toggle */}
          <div className="flex justify-center mb-12">
            <CampusToggle selected={campus} onSelect={setCampus} />
          </div>

          <motion.div
            key={campus}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-10"
          >
            {data.sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden"
              >
                <div className="bg-navy-900 px-6 py-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white font-heading">{section.title}</h3>
                    <p className="text-gold-400 text-sm">{section.grades}</p>
                  </div>
                  <DollarSign className="w-6 h-6 text-gold-400" />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-navy-50">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-navy-500 uppercase tracking-wider">Fee Item</th>
                        <th className="text-right px-6 py-3 text-xs font-semibold text-navy-500 uppercase tracking-wider">Amount ({data.currency})</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-navy-100">
                      {section.fees.map((fee) => (
                        <tr key={fee.item} className="hover:bg-navy-50/50 transition-colors">
                          <td className="px-6 py-4 text-sm text-navy-700">{fee.item}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-navy-900 text-right">{fee.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Notes */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-12 bg-gold-50 rounded-2xl p-8 border border-gold-200"
          >
            <div className="flex items-start gap-3 mb-4">
              <Info className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
              <h3 className="text-lg font-bold text-navy-900 font-heading">Important Notes</h3>
            </div>
            <ul className="space-y-3 ml-8">
              {[
                'Fees are subject to annual revision. Parents will be notified 3 months in advance.',
                'Sibling discount of 10% is available on tuition fees.',
                'Merit scholarships are available for top performers.',
                'Fee can be paid monthly, quarterly, or annually (with 5% discount for annual payment).',
                'CAIE examination fees are charged separately as per Cambridge rates.',
                'Transport facility is available at additional charges depending on route.',
              ].map((note) => (
                <li key={note} className="flex items-start gap-2 text-sm text-navy-600">
                  <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                  {note}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </>
  );
}
