"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    quote:
      "GHL Resources made our transition from London to Singapore seamless. They understood exactly what we were looking for and found us our dream waterfront home in Sentosa Cove within weeks.",
    name: "James & Catherine Hartley",
    role: "Private Equity, relocated from London",
  },
  {
    quote:
      "Their market knowledge is unmatched. When the opportunity arose on Nassim Road, the GHL team moved decisively and secured the property ahead of five competing offers. Exceptional advisory.",
    name: "David Tan Wei Ming",
    role: "Family Office Principal",
  },
  {
    quote:
      "We've entrusted GHL with our Singapore property portfolio for over a decade. Their strategic advice has consistently outperformed our expectations, delivering both capital appreciation and rental yields.",
    name: "Sarah & Michael Chen",
    role: "Multi-generational family investors",
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      id="testimonials"
      className="bg-[#0a0a0a] py-24 lg:py-32 px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mb-4" />
          <p className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase mb-3 font-medium">
            Testimonials
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-semibold text-white mb-4">
            What Our Clients Say
          </h2>
        </div>

        <div
          ref={ref}
          className={`grid lg:grid-cols-3 gap-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-[#1a1a1a] border border-[#2a2a2a] p-8"
            >
              <span className="font-[family-name:var(--font-playfair)] text-5xl text-[#c9a84c]/30 leading-none block mb-4">
                &ldquo;
              </span>
              <p className="text-white/80 italic leading-relaxed mb-6">
                {t.quote}
              </p>
              <div className="border-t border-[#2a2a2a] pt-4">
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-[#707070] text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
