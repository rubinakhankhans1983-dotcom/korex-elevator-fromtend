/**
 * WhyUs Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Four key differentiators
 * - Glass-card styling with icons
 */

export default function WhyUs() {
  const benefits = [
    {
      title: "safety certified",
      description:
        "All systems meet international safety standards with rigorous load and speed testing.",
      icon: "🛡️",
    },
    {
      title: "fast turnaround",
      description:
        "Streamlined project management ensures on-schedule delivery without compromising quality.",
      icon: "⚡",
    },
    {
      title: "energy efficient",
      description:
        "Regenerative drive technology reduces energy consumption by up to 40%.",
      icon: "🍃",
    },
    {
      title: "lifetime support",
      description:
        "Dedicated technical support and spare parts availability for the entire lifespan.",
      icon: "🎧",
    },
  ];

  return (
    <section id="why-us" className="bg-black py-20 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column */}
          <div>
            <div className="text-sm text-white/50 uppercase tracking-wider mb-4">
              why choose us
            </div>
            <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tight mb-6">
              built <em className="italic">different.</em>
              <br />
              built <em className="italic">better.</em>
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Every lift we install is a commitment to precision, safety, and long-term performance.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white border border-white/40 px-6 py-3 rounded-full hover:border-white transition-colors"
            >
              start a project <span>↗</span>
            </a>
          </div>

          {/* Right Column - Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="border border-white/10 rounded-lg p-6 bg-neutral-900/30 hover:border-white/20 transition-colors"
              >
                <div className="text-3xl mb-3">{benefit.icon}</div>
                <h4 className="text-white font-medium mb-2 uppercase tracking-wide text-sm">
                  {benefit.title}
                </h4>
                <p className="text-white/70 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
