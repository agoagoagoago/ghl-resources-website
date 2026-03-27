"use client";

import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  isVisible,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let frame: number;
    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isVisible, target]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { target: 500, suffix: "+", label: "Properties Sold" },
  { target: 2.8, suffix: "B+", prefix: "S$", label: "Transaction Value", useDecimal: true },
  { target: 98, suffix: "%", label: "Client Satisfaction" },
  { target: 18, label: "Years of Excellence" },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="about" className="bg-[#1a1a1a] py-24 lg:py-32 px-6 lg:px-8">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Text */}
        <div>
          <div className="w-16 h-0.5 bg-[#c9a84c] mb-4" />
          <p className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase mb-3 font-medium">
            About Us
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-semibold text-white mb-8 leading-tight">
            About GHL Resources
          </h2>
          <p className="text-[#b0b0b0] leading-relaxed mb-6">
            For nearly two decades, GHL Resources has been the trusted partner of
            Singapore&apos;s most discerning property investors. We specialise in
            ultra-luxury residential and commercial properties across the
            city-state&apos;s most coveted addresses — from the waterfront estates
            of Sentosa Cove to the prestigious Good Class Bungalows of Districts 10
            and 11.
          </p>
          <p className="text-[#b0b0b0] leading-relaxed">
            Our team of seasoned professionals combines deep market intelligence
            with an unrivalled network of connections, ensuring every client
            receives bespoke service tailored to their unique portfolio objectives
            and lifestyle aspirations.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border border-[#2a2a2a] p-8 text-center"
            >
              <div className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-bold text-[#c9a84c] mb-2">
                {stat.useDecimal ? (
                  <span>
                    {stat.prefix}
                    {isVisible ? "2.8" : "0"}
                    {stat.suffix}
                  </span>
                ) : (
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    prefix={stat.prefix || ""}
                    isVisible={isVisible}
                  />
                )}
              </div>
              <p className="text-white/70 text-sm tracking-wide uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
