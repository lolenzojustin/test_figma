"use client";

import { ArrowRight, Shield, Clock, DollarSign } from "lucide-react";

const benefits = [
  { icon: DollarSign, text: "Free valuation" },
  { icon: Clock, text: "24-hour response" },
  { icon: Shield, text: "Secure transaction" },
];

export default function CTA() {
  return (
    <section id="cta" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
              Ready to Sell Your Licenses?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-8">
              Get a free, no-obligation valuation today. Join thousands of companies
              who have recovered over $50 million in unused software value.
            </p>

            {/* Benefit pills */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.text}
                    className="flex items-center gap-2 bg-slate-800 text-slate-300 text-sm font-medium px-4 py-2 rounded-full"
                  >
                    <Icon size={14} className="text-blue-400" />
                    {b.text}
                  </div>
                );
              })}
            </div>

            {/* Form */}
            <form
              className="max-w-md mx-auto space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your work email"
                className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-sm"
                required
              />
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-base"
              >
                Get My Free Valuation
                <ArrowRight size={18} />
              </button>
            </form>

            <p className="text-slate-500 text-xs mt-4">
              No credit card required &bull; Response within 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
