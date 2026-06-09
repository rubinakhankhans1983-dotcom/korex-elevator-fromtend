/**
 * Contact Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Dark background with white text
 * - Clean, organized contact information layout
 * - WhatsApp integration for phone communication
 * - Professional typography and spacing
 */

export default function Contact() {
  return (
    <section id="contact" className="bg-black py-20 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tight mb-4">
            get in touch
          </h2>
          <p className="text-white/70 text-lg">
            we're here to help with your elevator needs
          </p>
        </div>

        {/* Contact Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Email */}
          <div className="border-l border-white/10 pl-6">
            <h3 className="text-white text-sm font-medium uppercase tracking-wider mb-3">
              email
            </h3>
            <a
              href="mailto:korexelevator@gmail.com"
              className="text-white/70 hover:text-white transition-colors text-lg"
            >
              korexelevator@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="border-l border-white/10 pl-6">
            <h3 className="text-white text-sm font-medium uppercase tracking-wider mb-3">
              phone
            </h3>
            <a
              href="https://wa.me/923352187249"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors text-lg"
            >
              03352187249
            </a>
          </div>

          {/* Address */}
          <div className="border-l border-white/10 pl-6">
            <h3 className="text-white text-sm font-medium uppercase tracking-wider mb-3">
              address
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Plot No 3, Office #202, 2nd Floor, Business Forum, 58 Khalid Bin
              Walid Rd, Block 3 Muslimabad, Karachi, 75100
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-white/50 text-sm text-center">
            © 2026 korex elevator. all rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
