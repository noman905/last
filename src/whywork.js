'use client';

import { motion } from 'framer-motion';

const items = [
  {
    number: '01',
    title: (
      <>
        <span className="text-[#B91C1C]">Clarity</span> & Structure
      </>
    ),
    desc: 'No more guesswork. You’ll get a tailored, data-backed plan to grow with confidence — without chaos.',
  },
  {
    number: '02',
    title: (
      <>
        <span className="text-[#B91C1C]">Exit</span>-Ready Strategy
      </>
    ),
    desc: 'Whether you want to sell, scale, or step back, we help you build a business that runs without you.',
  },
  {
    number: '03',
    title: (
      <>
        <span className="text-[#B91C1C]">Proven</span> Growth & Value
      </>
    ),
    desc: 'Our clients see 51% YoY net profit growth and a 170% valuation increase in just 18 months.',
  },
];

export default function WhyWorkWithMe() {
  return (
    <section className="bg-gradient-to-br from-[#FBE4E4] via-[#FBE4E4] to-[#FFEDED]  py-28 px-6 sm:px-12 lg:px-32">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-24">
        <p className="uppercase text-sm font-semibold text-[#B91C1C] tracking-widest mb-3">
          What Sets Us Apart
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] leading-tight">
          Why <span className="text-[#B91C1C]">Work</span> With Me?
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 mt-5">
          Turning complexity into clarity. Helping business leaders grow smarter — and exit stronger.
        </p>
      </div>

      {/* List */}
      <div className="relative max-w-4xl mx-auto">
        <div className="space-y-12 md:space-y-16 relative">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative flex flex-col sm:flex-row items-center text-center sm:text-left sm:items-start gap-6 sm:gap-12"
            >
              {/* Number with vertical line behind it */}
              <div className="relative z-10 text-4xl sm:text-5xl font-extrabold text-[#B91C1C] min-w-[60px] w-full sm:w-[80px] text-center sm:text-right">
                <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 h-full w-1 bg-[#B91C1C]/100"></div>
                {item.number}
              </div>

              {/* Content */}
              <div className="w-full sm:w-5/6 max-w-2xl">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-2">
                  {item.title}
                </h3>
                <p className="text-base sm:text-lg text-black leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
