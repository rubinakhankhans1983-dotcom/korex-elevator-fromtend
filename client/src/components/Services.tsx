/**
 * Services Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Three core services with detailed descriptions
 * - Service tags and icons
 */

export default function Services() {
  const services = [
    {
      num: "001",
      title: "installation",
      description:
        "Precision setup of gearless traction systems tailored to structural requirements. Full civil coordination, testing, and commissioning.",
      tags: ["Traction Systems", "MRL", "Hydraulic"],
    },
    {
      num: "002",
      title: "maintenance",
      description:
        "Preventative and reactive servicing ensuring zero downtime. AMC contracts with 24/7 emergency response teams.",
      tags: ["AMC Contracts", "24/7 Support", "Diagnostics"],
    },
    {
      num: "003",
      title: "modernization",
      description:
        "Upgrading legacy systems with smart technology, energy-efficient motors, and redesigned cabin aesthetics — without full replacement.",
      tags: ["Smart Controls", "Energy Saving", "Cabin Redesign"],
    },
  ];

  return (
    <section id="services" className="bg-black py-20 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-sm text-white/50 uppercase tracking-wider mb-2">
            what we do
          </div>
          <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tight mb-4">
            core <em className="italic">services</em>
          </h2>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="border border-white/10 rounded-lg p-8 bg-neutral-900/30 hover:border-white/20 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-white/50 text-sm font-medium mb-2">{service.num}</div>
                  <h3 className="text-white text-2xl font-medium uppercase tracking-wide">
                    {service.title}
                  </h3>
                </div>
                <div className="text-white/20 text-3xl">→</div>
              </div>

              <p className="text-white/70 text-base mb-6 leading-relaxed max-w-2xl">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="text-xs bg-white/10 text-white/70 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
