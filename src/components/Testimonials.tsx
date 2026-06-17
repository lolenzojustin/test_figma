"use client";

const testimonials = [
  {
    quote:
      "SoftSell made it incredibly easy to sell our unused Microsoft licenses. We recovered over $15,000 from licenses we were no longer using. The process was fast and the team was super helpful.",
    name: "Sarah Mitchell",
    role: "IT Director, TechCorp",
    avatar: "SM",
    bgColor: "bg-blue-500",
  },
  {
    quote:
      "I was skeptical at first, but SoftSell exceeded my expectations. Professional, transparent, and they actually delivered on their promise. Sold my Adobe licenses within 48 hours.",
    name: "James Rodriguez",
    role: "Freelance Designer",
    avatar: "JR",
    bgColor: "bg-purple-500",
  },
  {
    quote:
      "Our company had dozens of dormant Oracle licenses sitting unused. SoftSell&apos;s valuation was fair and the payout was quick. Highly recommend for any IT manager looking to optimize costs.",
    name: "Emily Chen",
    role: "Procurement Manager, GlobalTech",
    avatar: "EC",
    bgColor: "bg-green-500",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-900 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Join thousands of satisfied customers who have turned unused software into revenue.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-slate-300 leading-relaxed mb-8 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 ${t.bgColor} rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
