"use client";

const stats = [
  { value: "$50M+", label: "Paid Out to Sellers" },
  { value: "2,000+", label: "Companies Trust Us" },
  { value: "10,000+", label: "Licenses Resold" },
  { value: "50+", label: "Countries Supported" },
];

export default function Stats() {
  return (
    <section className="bg-blue-500 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-blue-100 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
