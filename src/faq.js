'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'Who do you typically work with?',
    answer:
      'I work with SME owners and advisors who’ve hit a complexity ceiling and are ready to scale or prepare for exit.',
  },
  {
    question: 'What results can I expect?',
    answer:
      'Clients see 51% YoY profit growth and a 170% increase in business valuation within 18 months on average.',
  },
  {
    question: "Is this right for me if I'm not ready to sell?",
    answer:
      'Absolutely. My strategies help you build a business that’s scale-ready and runs without constant founder involvement.',
  },
  {
    question: 'How is this different from generic business coaching?',
    answer:
      'It’s hands-on, data-driven, and exit-focused — not fluffy mindset talk. You’ll get frameworks, strategy, and implementation help.',
  },
  {
    question: 'How long does it take to see results?',
    answer:
      'Most clients start seeing measurable improvements within the first 3 to 6 months of working together.',
  },
  {
    question: 'Do you offer ongoing support?',
    answer:
      'Yes, I offer ongoing advisory support depending on the engagement structure we define upfront.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-28 px-6 sm:px-12 lg:px-32">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="uppercase text-sm font-semibold text-[#B91C1C] tracking-widest mb-3">
          Still Wondering?
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] leading-tight">
          Frequently Asked <span className="text-[#B91C1C]">Questions</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;

          return (
            <motion.div
              key={i}
              layout
              className={`transition-all duration-300 rounded-xl overflow-hidden ${
                isOpen
                  ? 'border-2 border-[#B91C1C] shadow-lg bg-[#FFF5F5]'
                  : 'border-2 border-[#B91C1C] shadow-lg hover:shadow-md'
              }`}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full text-left px-6 py-5 flex justify-between items-center"
              >
                <span
                  className={`text-lg font-semibold ${
                    isOpen ? 'text-[#B91C1C]' : 'text-[#111827]'
                  }`}
                >
                  {faq.question}
                </span>
                <span className="text-xl text-[#B91C1C] font-bold">
                  {isOpen ? '-' : '+'}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6 pt-0 text-gray-700 text-base"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
