/**
 * Collection Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Showcase premium cabin designs
 * - Grid layout with filterable categories
 * - Featured cabin highlighting
 */

import { useState } from "react";

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const cabins = [
    {
      id: 1,
      name: "Bronze Executive",
      type: "Passenger",
      description: "Elegant bronze finish with refined detailing for executive-class environments.",
      features: ["Brass Fittings", "LED Lighting"],
    },
    {
      id: 2,
      name: "Imperial Gold",
      type: "Luxury",
      description: "Luxurious full-gold reflective interior for landmark properties.",
      features: ["Mirror Polish", "Premium Handle"],
    },
    {
      id: 3,
      name: "Gold Chrome",
      type: "Signature",
      description: "Modern chrome accents blended with gold panels — our most popular signature design.",
      features: ["Stainless Steel", "Digital Panel"],
      featured: true,
    },
    {
      id: 4,
      name: "Wood & Gold Fusion",
      type: "Classic",
      description: "Warm wood tones paired with premium metallic trim for timeless elegance.",
      features: ["Walnut Veneer", "Ambient Light"],
    },
    {
      id: 5,
      name: "Contemporary Series",
      type: "Corporate",
      description: "Minimalist design engineered for high-volume corporate towers.",
      features: ["Steel Finish", "Handrail"],
    },
    {
      id: 6,
      name: "Sterling Silver",
      type: "Passenger",
      description: "Brushed silver finish — a sleek industrial edge for modern buildings.",
      features: ["Brushed Finish", "Auto Door"],
    },
    {
      id: 7,
      name: "Heavy-Duty Freight",
      type: "Freight",
      description: "Industrial capacity lifts built for robust logistics and heavy loads up to 5,000 kg.",
      features: ["5000 kg", "Safety Locks"],
    },
  ];

  const types = ["all", "Passenger", "Luxury", "Signature", "Classic", "Corporate", "Freight"];

  const filteredCabins =
    activeFilter === "all"
      ? cabins
      : cabins.filter((cabin) => cabin.type === activeFilter);

  return (
    <section id="collection" className="bg-black py-20 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-sm text-white/50 uppercase tracking-wider mb-2">
            our portfolio
          </div>
          <h2 className="text-white text-5xl md:text-6xl font-medium tracking-tight mb-4">
            premium <em className="italic">cabin</em> designs
          </h2>
          <p className="text-white/70 text-lg max-w-2xl">
            Top-tier architectural lift cabins and heavy-duty freight solutions — each crafted for lasting impact.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === type
                  ? "bg-white text-black"
                  : "border border-white/20 text-white/70 hover:text-white"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Cabins Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCabins.map((cabin) => (
            <div
              key={cabin.id}
              className={`border border-white/10 rounded-lg overflow-hidden bg-neutral-900/30 hover:border-white/20 transition-colors ${
                cabin.featured ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              {/* Image Placeholder */}
              <div className="bg-gradient-to-br from-neutral-800 to-neutral-900 aspect-video md:aspect-square flex items-center justify-center relative overflow-hidden">
                <div className="text-white/20 text-6xl font-bold absolute">
                  {String(cabin.id).padStart(2, "0")}
                </div>
                {cabin.featured && (
                  <div className="absolute top-4 right-4 bg-white text-black px-3 py-1 rounded-full text-xs font-medium">
                    featured
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs bg-white/10 text-white/70 px-3 py-1 rounded-full">
                    {cabin.type}
                  </span>
                  <span className="text-white/50 text-sm">custom quote</span>
                </div>
                <h3 className="text-white text-xl font-medium mb-2">{cabin.name}</h3>
                <p className="text-white/70 text-sm mb-4">{cabin.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {cabin.features.map((feature, idx) => (
                    <span key={idx} className="text-xs text-white/60 flex items-center gap-1">
                      <span>✓</span> {feature}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="text-white/70 hover:text-white text-sm font-medium transition-colors inline-flex items-center gap-2"
                >
                  enquire <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
