'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah Malik',
    role: 'Founder, ScaleHub',
    rating: 5,
    quote:
      'Working with you gave me not only clarity but also the confidence to scale. The results speak for themselves.',
  },
  {
    name: 'Imran Qureshi',
    role: 'CEO, QTech Industries',
    rating: 5,
    quote:
      'Your strategic guidance helped us become exit-ready in just 12 months. Absolutely essential support for founders.',
  },
  {
    name: 'Ali Raza',
    role: 'MD, Raza Textiles',
    rating: 5,
    quote:
      'From daily chaos to predictable growth — the transformation in our business was dramatic and fast.',
  },
  {
    name: 'Zahra Ahmed',
    role: 'Director, FinGrow',
    rating: 5,
    quote:
      'A game-changer. Your frameworks made complex decisions simple and effective.',
  },
  {
    name: 'Bilal Khan',
    role: 'Owner, Khan Ventures',
    rating: 5,
    quote:
      'We saw real ROI. Growth became structured, and I finally felt in control of the business.',
  },
  {
    name: 'Nida Sheikh',
    role: 'CMO, BrandSphere',
    rating: 5,
    quote:
      'Your process brings clarity and execution. It changed how we think and operate.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#F9FAFB] py-28 px-6 sm:px-10 lg:px-32">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <p className="uppercase text-sm font-semibold text-[#B91C1C] tracking-widest mb-3">
          Testimonials
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] leading-tight">
          <span className="text-[#B91C1C]">Real Results</span> Shared by Founders
        </h2>
      </div>

      {/* Cards */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="relative bg-white border border-gray-200 rounded-2xl p-6 shadow-[0_12px_28px_0_rgba(0,0,0,0.05)] hover:shadow-md hover:shadow-[#B91C1C] transition duration-400 "
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#B91C1C] rounded-t-2xl" />

            {/* Stars */}
            <div className="flex mb-4">
              {Array.from({ length: t.rating }).map((_, idx) => (
                <svg
                  key={idx}
                  className="w-5 h-5 text-[#B91C1C]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967h4.174c.969 0 1.371 1.24.588 1.81l-3.38 2.455 1.287 3.966c.3.922-.755 1.688-1.54 1.118L10 13.011l-3.38 2.455c-.784.57-1.838-.196-1.539-1.118l1.287-3.966-3.38-2.455c-.784-.57-.38-1.81.588-1.81h4.174L9.05 2.927z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <p className="text-black text-base italic mb-6 leading-relaxed">“{t.quote}”</p>

            {/* Name and Role */}
            <div>
              <p className="font-semibold text-[#B91C1C]">{t.name}</p>
              <p className="text-sm text-black">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
