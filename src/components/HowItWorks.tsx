"use client";

import { FileText, BarChart2, Wallet } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Submit License",
    description:
      "Enter your software license details in our secure portal. We support all major publishers including Microsoft, Adobe, Oracle, and more.",
    icon: FileText,
    color: "bg-blue-50 text-blue-500",
  },
  {
    number: "02",
    title: "Get Valuation",
    description:
      "Our experts analyze current market data to provide you with a competitive offer within 24 hours. No obligations, completely free.",
    icon: BarChart2,
    color: "bg-orange-50 text-orange-500",
  },
  {
    number: "03",
    title: "Get Paid",
    description:
      "Accept the offer and receive payment via bank transfer, PayPal, or crypto. Fast payouts within 1–3 business days.",
    icon: Wallet,
    color: "bg-green-50 text-green-500",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-blue-500 uppercase tracking-wider mb-3">
            Simple Process
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Turn your unused software licenses into cash in three simple steps.
            No hidden fees, no complicated paperwork.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative group">
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow h-full">
                  <div className={`w-14 h-14 ${step.color} rounded-xl flex items-center justify-center mb-6`}>
                    <Icon size={24} />
                  </div>
                  <p className="text-sm font-semibold text-slate-400 mb-2">
                    {step.number}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {/* Arrow between cards on desktop */}
                {step.number !== "03" && (
                  <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 -translate-y-1/2 z-10">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
