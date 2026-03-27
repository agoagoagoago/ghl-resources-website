import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(https://picsum.photos/seed/luxury-sg/1920/1080)",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0a]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <p className="text-[#c9a84c] text-sm tracking-[0.25em] uppercase mb-6 font-medium">
          Singapore&apos;s Premier Luxury Real Estate
        </p>
        <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mb-8" />
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 leading-tight">
          GHL Resources
        </h1>
        <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Curating exceptional properties for discerning individuals since 2008
        </p>
        <a
          href="#properties"
          className="inline-block bg-[#c9a84c] text-[#0a0a0a] px-10 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-[#a08839] transition-colors duration-300"
        >
          View Collection
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <a href="#about" className="text-white/40 hover:text-[#c9a84c] transition-colors">
          <ChevronDown size={28} className="animate-[bounce-slow_2s_ease-in-out_infinite]" />
        </a>
      </div>
    </section>
  );
}
