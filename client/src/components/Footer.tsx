/**
 * Footer Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Brand information and navigation
 * - Certifications and social links
 */

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="w-5 h-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2v20M6 6h12M6 12h12M6 18h12" />
              </svg>
              <span className="text-white font-medium tracking-tight">korex elevator</span>
            </div>
            <p className="text-white/70 text-sm mb-4">
              Industrial vertical mobility solutions for a new era of precision and performance.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                ig
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                wa
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                fb
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wide text-sm mb-4">
              navigation
            </h4>
            <div className="space-y-2">
              <a href="#hero" className="text-white/70 hover:text-white text-sm transition-colors block">
                home
              </a>
              <a href="#collection" className="text-white/70 hover:text-white text-sm transition-colors block">
                cabins
              </a>
              <a href="#services" className="text-white/70 hover:text-white text-sm transition-colors block">
                services
              </a>
              <a href="#why-us" className="text-white/70 hover:text-white text-sm transition-colors block">
                why us
              </a>
              <a href="#contact" className="text-white/70 hover:text-white text-sm transition-colors block">
                contact
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wide text-sm mb-4">
              services
            </h4>
            <div className="space-y-2">
              <a href="#services" className="text-white/70 hover:text-white text-sm transition-colors block">
                installation
              </a>
              <a href="#services" className="text-white/70 hover:text-white text-sm transition-colors block">
                maintenance
              </a>
              <a href="#services" className="text-white/70 hover:text-white text-sm transition-colors block">
                modernization
              </a>
              <a href="#services" className="text-white/70 hover:text-white text-sm transition-colors block">
                amc contracts
              </a>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wide text-sm mb-4">
              certifications
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <span>✓</span> ISO 9001:2015 Certified
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <span>✓</span> EN 81 Safety Standard
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <span>✓</span> SBCA Registered
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between text-white/50 text-sm">
          <p>© 2026 korex elevator. all rights reserved.</p>
          <p>karachi, pakistan</p>
        </div>
      </div>
    </footer>
  );
}
