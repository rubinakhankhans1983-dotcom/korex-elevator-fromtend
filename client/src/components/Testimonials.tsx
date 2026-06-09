/**
 * Testimonials Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Client testimonials with ratings
 * - Professional presentation
 */

export default function Testimonials() {
  const testimonials = [
    {
      text: "Reliance Elevator transformed our 25-floor tower with an Imperial Gold cabin. The craftsmanship and installation quality exceeded every expectation. Truly world-class.",
      author: "arif khan",
      role: "director, pearl tower karachi",
      initials: "AK",
      rating: 5,
    },
    {
      text: "The modernization of our 15-year-old lifts was seamless. Reliance's team managed everything professionally with zero disruption to daily operations.",
      author: "sara hassan",
      role: "facilities manager, aga khan hospital",
      initials: "SH",
      rating: 5,
    },
    {
      text: "Our AMC contract with Reliance gives us peace of mind. 24/7 support and proactive maintenance have kept our elevators running flawlessly for 3 years straight.",
      author: "mohammad raza",
      role: "ceo, centennial mall lahore",
      initials: "MR",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="bg-black py-20 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-sm text-white/50 uppercase tracking-wider mb-2">
            client stories
          </div>
          <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tight">
            what our <em className="italic">clients</em> say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="border border-white/10 rounded-lg p-8 bg-neutral-900/30 hover:border-white/20 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/90 text-base mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-white/70 text-sm font-medium">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm uppercase">
                    {testimonial.author}
                  </p>
                  <p className="text-white/50 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
