/**
 * Services Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Dark background (black) with white text
 * - Translucent borders for subtle visual separation
 * - Grid layout showcasing three core services
 * - Consistent typography and spacing
 */

export default function Services() {
  const services = [
    {
      title: "installation",
      description:
        "Professional elevator installation with precision engineering and safety compliance.",
      icon: "📦",
    },
    {
      title: "maintenance",
      description:
        "Regular maintenance and inspections to ensure optimal performance and longevity.",
      icon: "🔧",
    },
    {
      title: "modernization",
      description:
        "Upgrade existing elevators with cutting-edge technology and enhanced features.",
      icon: "⚡",
    },
  ];

  return (
    <section id="services" className="bg-black py-20 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tight mb-4">
            our services
          </h2>
          <p className="text-white/70 text-lg max-w-2xl">
            comprehensive elevator solutions tailored to your building's needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-lg p-8 bg-black/50 backdrop-blur hover:border-white/20 transition-colors"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-white text-xl font-medium mb-3 tracking-tight">
                {service.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
