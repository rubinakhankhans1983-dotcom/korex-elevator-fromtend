/**
 * Contact Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Contact form and business information
 * - Professional typography and spacing
 */

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="bg-black py-20 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-sm text-white/50 uppercase tracking-wider mb-2">
            get in touch
          </div>
          <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tight mb-4">
            let's <em className="italic">talk</em> elevation.
          </h2>
          <p className="text-white/70 text-lg">
            Consult with our engineers for custom vertical mobility solutions tailored to your project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Details */}
          <div>
            {/* Address */}
            <div className="mb-8 pb-8 border-b border-white/10">
              <div className="flex gap-4 mb-4">
                <div className="text-2xl">📍</div>
                <div>
                  <h4 className="text-white font-medium uppercase tracking-wide text-sm mb-2">
                    head office
                  </h4>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Plot No 3, Office #202, 2nd Floor, Business Forum,<br />
                    58 Khalid Bin Walid Rd, Block 3 Muslimabad, Karachi.
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="mb-8 pb-8 border-b border-white/10">
              <div className="flex gap-4 mb-4">
                <div className="text-2xl">📞</div>
                <div>
                  <h4 className="text-white font-medium uppercase tracking-wide text-sm mb-2">
                    call us
                  </h4>
                  <a
                    href="tel:+923000000000"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    +92 300 000 0000
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="mb-8">
              <div className="flex gap-4 mb-4">
                <div className="text-2xl">✉️</div>
                <div>
                  <h4 className="text-white font-medium uppercase tracking-wide text-sm mb-2">
                    email
                  </h4>
                  <a
                    href="mailto:korexelevator@gmail.com"
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    korexelevator@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white border border-white/40 px-6 py-3 rounded-full hover:border-white transition-colors mt-4"
            >
              <span>💬</span> chat on whatsapp
            </a>
          </div>

          {/* Right Column - Contact Form */}
          <div className="border border-white/10 rounded-lg p-8 bg-neutral-900/30">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name & Phone Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">
                    full name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="your name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">
                    phone number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 XXX XXXXXXX"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-white text-sm font-medium mb-2 block">
                  email address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              {/* Service Type */}
              <div>
                <label className="text-white text-sm font-medium mb-2 block">
                  service type
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
                >
                  <option value="">select a service…</option>
                  <option>new installation</option>
                  <option>maintenance / amc</option>
                  <option>modernization</option>
                  <option>custom cabin design</option>
                  <option>other</option>
                </select>
              </div>

              {/* Details */}
              <div>
                <label className="text-white text-sm font-medium mb-2 block">
                  project details <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="building type, floors, cabin preference…"
                  rows={5}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-white text-black py-3 rounded-lg font-medium hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
              >
                send inquiry <span>→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
