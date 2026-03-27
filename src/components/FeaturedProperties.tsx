import { properties } from "@/data/properties";
import PropertyCard from "./PropertyCard";

export default function FeaturedProperties() {
  return (
    <section id="properties" className="bg-[#0a0a0a] py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mb-4" />
          <p className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase mb-3 font-medium">
            Portfolio
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-semibold text-white mb-4">
            Featured Properties
          </h2>
          <p className="text-[#b0b0b0] max-w-2xl mx-auto">
            Discover our hand-picked selection of Singapore&apos;s most
            prestigious addresses
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
