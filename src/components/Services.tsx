"use client";

import { Search, BarChart3, TrendingUp, Globe } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: Search,
    title: "Property Acquisition",
    description:
      "End-to-end buyer representation for luxury properties across Singapore's prime districts. From search to settlement, we handle every detail.",
  },
  {
    icon: BarChart3,
    title: "Portfolio Management",
    description:
      "Strategic oversight of your real estate portfolio, maximising returns through data-driven analysis and proactive asset management.",
  },
  {
    icon: TrendingUp,
    title: "Market Advisory",
    description:
      "Proprietary market intelligence and valuation advisory for informed investment decisions in Singapore's dynamic luxury property market.",
  },
  {
    icon: Globe,
    title: "Relocation Services",
    description:
      "White-glove relocation assistance for international executives and families moving to Singapore, from property search to settling in.",
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="services" className="bg-[#1a1a1a] py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mb-4" />
          <p className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase mb-3 font-medium">
            What We Do
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-semibold text-white mb-4">
            Our Services
          </h2>
          <p className="text-[#b0b0b0] max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored for high net worth
            individuals and families
          </p>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {services.map((service) => (
            <div
              key={service.title}
              className="border-t-2 border-[#c9a84c] bg-[#111111] p-8 hover:bg-[#151515] transition-colors duration-300"
            >
              <service.icon size={40} className="text-[#c9a84c] mb-6" />
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-white mb-4">
                {service.title}
              </h3>
              <p className="text-[#b0b0b0] text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
