'use client';

import { BriefcaseBusiness, TrendingDown, LogOut } from 'lucide-react';

export default function PainSection() {
  const items = [
    {
      icon: <TrendingDown className="h-8 w-8 text-[#B91C1C]" />,
      title: 'Growth Without Structure',
      text: 'You’re scaling, but it’s inefficient — more input, less return. Chaos is eating profits.',
    },
    {
      icon: <BriefcaseBusiness className="h-8 w-8 text-[#B91C1C]" />,
      title: 'Underwhelming Valuation',
      text: 'Buyers want systems, not stress. Without readiness, your business is valued below potential.',
    },
    {
      icon: <LogOut className="h-8 w-8 text-[#B91C1C]" />,
      title: 'No Exit Strategy',
      text: 'You want freedom — to sell, step back, or scale. But right now, you can’t walk away.',
    },
  ];

  return (
    <section className="bg-white py-24 px-6 sm:px-10 lg:px-28 text-black">
      {/* Section Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="uppercase text-[#B91C1C] font-semibold tracking-widest mb-3">
          The Real Problems
        </p>
        <h2 className="text-4xl sm:text-4xl md:text-5xl font-bold leading-tight">
          What’s Really <span className='text-[#B91C1C] '>Holding You</span>  Back
        </h2>
        <p className="text-lg text-black mt-4">
          Most SME owners aren’t failing — they’re stuck. Here’s why your business isn’t scaling the way it should.
        </p>
      </div>

      {/* 3 Cards */}
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-[#FFF5F5] p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-[#FEE2E2]"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-black leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
