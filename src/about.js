'use client';

import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, DollarSign, Target } from 'lucide-react';

export default function AboutCoach() {
  return (
    <section className="bg-white py-24 px-6 sm:px-10 lg:px-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Left: Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="uppercase text-sm font-bold text-[#B91C1C] tracking-widest mb-4">
            About <span className="font-extrabold">the Coach</span>
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] leading-tight mb-6">
            Business Growth Backed by <span className="text-[#B91C1C]">Results</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            I work with SME owners and advisors to help them break through complexity ceilings,
            scale strategically, and prepare their businesses for high-value exits. With proven
            systems and real outcomes — this isn't theory. It's execution with impact.
          </p>
        </motion.div>

        {/* Right: Icon Boxes */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {/* Card 1 */}
          <div className="bg-[#FFF1F2] p-5 rounded-xl border border-[#FECACA] text-center">
            <Briefcase className="w-7 h-7 text-[#B91C1C] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#111827] mb-1">100+ Clients</h3>
            <p className="text-sm text-black">Experience with scaling diverse SME businesses.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#FFF1F2] p-5 rounded-xl border border-[#FECACA] text-center">
            <TrendingUp className="w-7 h-7 text-[#B91C1C] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#111827] mb-1">170% Uplift</h3>
            <p className="text-sm text-gray-600">Average increase in company valuation within 18 months.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#FFF1F2] p-5 rounded-xl border border-[#FECACA] text-center">
            <DollarSign className="w-7 h-7 text-[#B91C1C] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#111827] mb-1">51% Profit Growth</h3>
            <p className="text-sm text-gray-600">Clients consistently achieve higher net profits.</p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#FFF1F2] p-5 rounded-xl border border-[#FECACA] text-center">
            <Target className="w-7 h-7 text-[#B91C1C] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#111827] mb-1">Exit-Ready Plans</h3>
            <p className="text-sm text-gray-600">Build a business that runs with or without you.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
