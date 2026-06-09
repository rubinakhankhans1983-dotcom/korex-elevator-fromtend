/**
 * Hero Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Pure black background with white typography
 * - Staggered lowercase text for modern, understated confidence
 * - Floating pill-based navigation with backdrop blur
 * - Floating stat blocks with diagonal dividers
 * - Video background for dynamic visual depth
 */

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_30fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Floating Pill Navbar */}
      <nav className="absolute z-20 top-0 left-0 right-0 px-6 md:px-10 pt-6 flex items-center justify-between">
        {/* Left Pill - Logo */}
        <div className="flex items-center gap-2 bg-neutral-900/90 backdrop-blur rounded-full pl-4 pr-6 py-3">
          <svg
            className="w-5 h-5 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2v20M6 6h12M6 12h12M6 18h12" />
          </svg>
          <span className="text-white text-sm font-normal tracking-tight">
            korex elevator
          </span>
        </div>

        {/* Center Pill - Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-neutral-900/90 backdrop-blur rounded-full px-3 py-2">
          {["cabins", "services", "why us", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item.replace(/\s+/g, '-')}`}
              className="text-neutral-300 hover:text-white transition-colors text-sm px-5 py-2 rounded-full"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Button */}
        <button className="bg-white text-black text-sm font-normal rounded-full px-6 py-3 hover:bg-neutral-200 transition-colors">
          get quote
        </button>
      </nav>

      {/* Foreground Content Wrapper */}
      <div className="relative h-full w-full flex flex-col justify-center">
        {/* Eyebrow */}
        <div className="absolute top-[20%] left-6 md:left-10 flex items-center gap-2">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span className="text-white/70 text-sm">Premium Vertical Mobility Solutions</span>
        </div>

        {/* Staggered Typography */}
        <h1 className="absolute left-4 md:left-10 top-[28%] text-white font-medium text-[14vw] md:text-[13vw] tracking-[-0.04em] leading-[0.95]">
          elevating
        </h1>

        <h1 className="absolute right-4 md:right-10 top-[45%] text-white font-medium text-[14vw] md:text-[13vw] tracking-[-0.04em] leading-[0.95]">
          modern
        </h1>

        <h1 className="absolute left-[15%] md:left-[25%] top-[62%] text-white font-medium text-[14vw] md:text-[13vw] tracking-[-0.04em] leading-[0.95]">
          infrastructure
        </h1>

        {/* Description Paragraph */}
        <p className="absolute left-6 md:left-10 top-[52%] max-w-[280px] text-[15px] leading-snug text-white/90">
          Industrial and commercial lift systems engineered for a new era of precision and design.
        </p>

        {/* CTA Buttons */}
        <div className="absolute left-6 md:left-10 top-[68%] flex gap-4">
          <a
            href="#collection"
            className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-neutral-200 transition-colors"
          >
            explore collection
          </a>
          <a
            href="#contact"
            className="border border-white/40 text-white px-6 py-3 rounded-full text-sm font-medium hover:border-white transition-colors"
          >
            request a quote
          </a>
        </div>

        {/* Floating Stat Blocks */}
        {/* Top-Right Stat */}
        <div className="absolute right-6 md:right-24 top-[18%] flex items-center gap-4">
          <div className="hidden md:block h-px w-24 bg-white/40 rotate-[20deg]" />
          <div className="text-right">
            <div className="text-4xl md:text-5xl font-medium tracking-tight text-white">
              200+
            </div>
            <div className="text-xs md:text-sm text-white/70 mt-1">
              projects completed
            </div>
          </div>
        </div>

        {/* Bottom-Left Stat */}
        <div className="absolute left-6 md:left-20 bottom-20 md:bottom-24 flex items-center gap-4">
          <div className="text-right md:text-left">
            <div className="text-4xl md:text-5xl font-medium tracking-tight text-white">
              15+
            </div>
            <div className="text-xs md:text-sm text-white/70 mt-1">
              years experience
            </div>
          </div>
          <div className="hidden md:block h-px w-24 bg-white/40 rotate-[-20deg]" />
        </div>

        {/* Bottom-Right Stat */}
        <div className="absolute right-6 md:right-20 bottom-16 md:bottom-20 flex items-center gap-4 flex-row-reverse">
          <div className="text-left">
            <div className="text-4xl md:text-5xl font-medium tracking-tight text-white">
              98%
            </div>
            <div className="text-xs md:text-sm text-white/70 mt-1 text-right">
              client satisfaction
            </div>
          </div>
          <div className="hidden md:block h-px w-24 bg-white/40 rotate-[-20deg]" />
        </div>
      </div>

      {/* Bottom Fade Gradient */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black" />
    </section>
  );
}
