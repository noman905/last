'use client';

import { Briefcase, TrendingUp, CheckCircle } from 'lucide-react';

export default function Services() {
  return (
    <section className="bg-gradient-to-br from-[#FBE4E4] via-[#FBE4E4] to-[#FFEDED] py-20 px-4 sm:px-6 md:px-10 lg:px-20 text-[#111827]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Heading */}
        <div className="space-y-4">
          <p className="uppercase text-[#B91C1C] font-extrabold tracking-widest text-lg">
            What We Help You Achieve
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-snug max-w-md">
            Scale Smarter. Grow Faster. Exit Stronger.
          </h2>
          <p className="text-[#000000] text-base sm:text-lg max-w-md">
            We help SME owners and advisors turn chaos into clarity, create growth that lasts, and realise maximum value — even before you exit.
          </p>
        </div>

        {/* Right Cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-[#F3D6D6] hover:shadow-lg transition-all">
            <Briefcase className="h-8 w-8 text-[#B91C1C] mb-4" />
            <h3 className="text-lg font-semibold mb-2">Clarity on Growth & Value</h3>
            <p className="text-sm text-[#000000]">
              Say goodbye to guesswork. Get a structured, data-driven plan for growth and valuation.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-[#F3D6D6] hover:shadow-lg transition-all">
            <TrendingUp className="h-8 w-8 text-[#B91C1C] mb-4" />
            <h3 className="text-lg font-semibold mb-2">Scaling with Confidence</h3>
            <p className="text-sm text-[#000000]">
              Achieve sustainable growth without bottlenecks or chaos. Your business becomes an asset.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-[#F3D6D6] sm:col-span-2 hover:shadow-lg transition-all">
            <CheckCircle className="h-8 w-8 text-[#B91C1C] mb-4" />
            <h3 className="text-lg font-semibold mb-2">Exit Readiness on Your Terms</h3>
            <p className="text-sm text-[#4B5563]">
              Whether you want to sell, scale, or step back — we make sure the exit is on your terms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
