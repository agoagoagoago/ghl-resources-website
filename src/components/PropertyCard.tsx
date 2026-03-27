import Image from "next/image";
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import type { Property } from "@/data/properties";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="group bg-[#111111] border border-[#2a2a2a] hover:border-[#c9a84c]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a84c]/5">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute bottom-0 left-0 bg-[#c9a84c] px-4 py-2">
          <span className="text-[#0a0a0a] text-sm font-semibold">
            {property.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-white mb-2">
          {property.title}
        </h3>
        <div className="flex items-center gap-1.5 text-[#c9a84c] text-sm mb-4">
          <MapPin size={14} />
          <span>{property.location}</span>
        </div>

        <div className="border-t border-[#2a2a2a] pt-4 mb-4">
          <div className="flex items-center gap-6 text-[#b0b0b0] text-sm">
            <div className="flex items-center gap-1.5">
              <BedDouble size={14} className="text-[#c9a84c]" />
              <span>{property.bedrooms} Bed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath size={14} className="text-[#c9a84c]" />
              <span>{property.bathrooms} Bath</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize size={14} className="text-[#c9a84c]" />
              <span>{property.sqft} sqft</span>
            </div>
          </div>
        </div>

        <p className="text-[#707070] text-sm leading-relaxed line-clamp-2">
          {property.description}
        </p>
      </div>
    </div>
  );
}
