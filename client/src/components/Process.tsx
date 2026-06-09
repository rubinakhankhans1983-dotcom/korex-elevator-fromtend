/**
 * Process Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Four-step workflow visualization
 * - Clean, professional layout
 */

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "consultation",
      description:
        "Site survey, load analysis, and design brief. We evaluate your building and present tailored options.",
      duration: "1–3 days",
      icon: "💬",
    },
    {
      num: "02",
      title: "design",
      description:
        "Custom cabin design, technical drawings, and component sourcing aligned to your aesthetic and budget.",
      duration: "7–14 days",
      icon: "📐",
    },
    {
      num: "03",
      title: "installation",
      description:
        "Expert on-site installation by certified engineers with minimal disruption to daily operations.",
      duration: "14–21 days",
      icon: "🔨",
    },
    {
      num: "04",
      title: "maintenance",
      description:
        "Ongoing AMC service, proactive inspections, and 24/7 emergency response at peak performance.",
      duration: "ongoing",
      icon: "🔧",
    },
  ];

  return (
    <section id="process" className="bg-black py-20 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-sm text-white/50 uppercase tracking-wider mb-2">
            how we work
          </div>
          <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tight mb-4">
            engineered <em className="italic">process</em>
          </h2>
          <p className="text-white/70 text-lg">
            Seamless workflow from first consultation to long-term support.
          </p>
        </div>

        {/* Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="border border-white/10 rounded-lg p-6 bg-neutral-900/30 hover:border-white/20 transition-colors"
            >
              <div className="text-4xl mb-4">{step.icon}</div>
              <div className="text-white/50 text-sm font-medium mb-2">{step.num}</div>
              <h3 className="text-white text-lg font-medium mb-3 uppercase tracking-wide">
                {step.title}
              </h3>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">
                {step.description}
              </p>
              <div className="text-xs text-white/50 flex items-center gap-2">
                <span>⏱</span> {step.duration}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
