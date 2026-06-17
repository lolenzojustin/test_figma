"use client";

import { Shield, Zap, Globe, Headphones, TrendingUp, Lock } from "lucide-react";

const reasons = [
  {
    icon: TrendingUp,
    title: "Best Market Rates",
    description: "Our dynamic pricing engine ensures you always get the highest offer based on real-time market demand.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Get paid within 1-3 business days after accepting our offer. No waiting, no hidden delays.",
  },
  {
    icon: Shield,
    title: "Secure Transfers",
    description: "Bank-level encryption protects every transaction. Your data and payments are always safe.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "We operate in 50+ countries and support licenses from publishers worldwide.",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Our dedicated team of license experts is available 24/7 to assist you at every step.",
  },
  {
    icon: Lock,
    title: "No Upfront Fees",
    description: " valuations are always free. You only pay when you successfully sell your license.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-slate-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-orange-500 uppercase tracking-wider mb-3">
            Why Choose SoftSell
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
            Why Us
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            We&apos;ve helped thousands of businesses recover value from their unused software.
            Here&apos;s what sets us apart.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="group bg-slate-50 hover:bg-orange-50 rounded-2xl p-6 lg:p-8 transition-colors cursor-default"
              >
                <div className="w-12 h-12 bg-orange-100 group-hover:bg-orange-200 rounded-xl flex items-center justify-center mb-5 transition-colors">
                  <Icon size={22} className="text-orange-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {reason.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
