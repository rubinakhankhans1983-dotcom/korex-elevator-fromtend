/**
 * Stats Component - Korex Elevator
 * Design Philosophy: Minimalist luxury with dark elegance
 * - Company statistics display
 * - Animated counter effect
 */

import { useEffect, useState } from "react";

export default function Stats() {
  const [counts, setCounts] = useState({
    projects: 0,
    years: 0,
    clients: 0,
    satisfaction: 0,
  });

  useEffect(() => {
    const targets = {
      projects: 200,
      years: 15,
      clients: 50,
      satisfaction: 98,
    };

    const duration = 2000; // 2 seconds
    const startTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);

      setCounts({
        projects: Math.floor(targets.projects * progress),
        years: Math.floor(targets.years * progress),
        clients: Math.floor(targets.clients * progress),
        satisfaction: Math.floor(targets.satisfaction * progress),
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, []);

  const stats = [
    { label: "projects delivered", value: counts.projects, suffix: "+" },
    { label: "years in industry", value: counts.years, suffix: "+" },
    { label: "corporate clients", value: counts.clients, suffix: "+" },
    { label: "client satisfaction", value: counts.satisfaction, suffix: "%" },
  ];

  return (
    <section className="bg-black py-20 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                {stat.value}
                <span className="text-4xl md:text-5xl">{stat.suffix}</span>
              </div>
              <p className="text-white/70 text-sm uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
