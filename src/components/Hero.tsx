"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";

const highlights = [
  "Instant valuations",
  "Secure transfers",
  "Top market rates",
];

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-8">
            <div>
              <span className="inline-block bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
                Software License Marketplace
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-extrabold text-white leading-tight tracking-tight">
                Turn Unused Software Licenses Into Cash
              </h1>
            </div>

            <p className="text-base text-slate-400 max-w-lg leading-relaxed">
              SoftSell helps businesses recover value from unused software licenses. Get a free valuation and sell in minutes — safely, securely, and at the best market rates.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors text-sm"
              >
                Sell My Licenses
                <ArrowRight size={16} />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-slate-300 font-semibold px-7 py-3.5 rounded-xl border border-slate-600 hover:border-slate-500 transition-colors text-sm"
              >
                How It Works
              </a>
            </div>

            {/* Highlights */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-blue-400 shrink-0" />
                  <span className="text-xs font-medium text-slate-300">{item}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500">
              Trusted by 2,000+ companies worldwide
            </p>
          </div>

          {/* Right: Hero Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <Image
                src="/images/hero-image.png"
                alt="SoftSell App Preview"
                width={600}
                height={500}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
