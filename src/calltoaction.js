'use client';

import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="bg-[#FDF4F4] text-[#111827] py-28 px-6 sm:px-10 lg:px-32">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-6"
        >
          Ready to <span className="text-[#B91C1C]">Scale or Exit</span> with Confidence?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-black mb-10"
        >
          Let’s map out a strategy tailored to your business. No pressure. Just clarity and direction.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="#contact" // Update this with your contact or booking link
            className="inline-block bg-[#B91C1C] hover:bg-[#991B1B] text-white font-semibold py-4 px-8 rounded-full shadow-md transition duration-300"
          >
            Book Your Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
