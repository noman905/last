'use client';

import React from 'react';
import Image from 'next/image';

export default function Hero() {
  return (
    <main className="bg-gradient-to-br from-[#FBE4E4] via-[#FBE4E4] to-[#FFEDED] text-[#000000] py-16 px-4 sm:px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20 items-center">
        
        {/* Left Text Section */}
        <div className="space-y-6 text-center md:text-left">
          <p className="uppercase text-[#B91C1C] font-semibold tracking-widest text-sm">
            Exit-Ready Growth Advisory
          </p>

          <h1 className="text-[28px] sm:text-[34px] md:text-[44px] font-extrabold leading-tight tracking-tight max-w-xl mx-auto md:mx-0">
            Helping SME Owners <span className="text-[#111827]">Scale Smart </span>
            & <span className="text-[#B91C1C]"> Exit Strong</span> with Confidence
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#000000] leading-relaxed max-w-2xl mx-auto md:mx-0">
            Unlock clarity, growth, and multi-million dollar exits with expert guidance from a trusted SME advisor.
          </p>

          <div className="pt-2">
            <a
              href="https://calendly.com/doug-pudney/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#B91C1C] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#991B1B] transition-all shadow-md"
            >
              Book Your Free Strategy Call
            </a>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-[331px] h-[360px] sm:w-[320px] sm:h-[400px] md:w-[360px] md:h-[400px] lg:w-[400px] lg:h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl border-[6px] border-[#B91C1C] bg-[#B91C1C]">
            <Image
              src="/hero.png"
              alt="Doug Pudney"
              fill
              className="object-cover rounded-[2.5rem]"
              priority
            />
          </div>
        </div>
      </div>
    </main>
  );
}
