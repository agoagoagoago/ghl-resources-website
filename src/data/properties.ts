export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  sqft: string;
  description: string;
  image: string;
}

export const properties: Property[] = [
  {
    id: "oceanfront-sentosa",
    title: "The Oceanfront, Sentosa Cove",
    location: "Sentosa Cove, District 4",
    price: "S$28,500,000",
    bedrooms: 6,
    bathrooms: 7,
    sqft: "12,000",
    description:
      "Waterfront bungalow with private yacht berth and unobstructed sea views across the South China Sea.",
    image: "https://picsum.photos/seed/sentosa-cove/800/600",
  },
  {
    id: "sky-penthouse-marina",
    title: "Sky Penthouse, Marina Bay",
    location: "Marina Bay, District 1",
    price: "S$45,000,000",
    bedrooms: 5,
    bathrooms: 6,
    sqft: "8,500",
    description:
      "Panoramic duplex penthouse crowning Marina Bay Suites with 360-degree city and harbour views.",
    image: "https://picsum.photos/seed/marina-bay/800/600",
  },
  {
    id: "orchard-boulevard",
    title: "Orchard Boulevard Residence",
    location: "Orchard Road, District 9",
    price: "S$18,800,000",
    bedrooms: 4,
    bathrooms: 5,
    sqft: "5,200",
    description:
      "Ultra-luxury apartment on Singapore's most prestigious boulevard with private lift lobby.",
    image: "https://picsum.photos/seed/orchard-blvd/800/600",
  },
  {
    id: "reserve-bukit-timah",
    title: "The Reserve, Bukit Timah",
    location: "Bukit Timah, District 10",
    price: "S$32,000,000",
    bedrooms: 7,
    bathrooms: 8,
    sqft: "15,000",
    description:
      "Good Class Bungalow in prime District 10 with lush landscaped grounds and infinity pool.",
    image: "https://picsum.photos/seed/bukit-timah/800/600",
  },
  {
    id: "reflections-keppel",
    title: "Reflections at Keppel Bay",
    location: "Keppel Bay, District 4",
    price: "S$12,500,000",
    bedrooms: 4,
    bathrooms: 4,
    sqft: "3,800",
    description:
      "Daniel Libeskind-designed waterfront residence with panoramic marina and sea views.",
    image: "https://picsum.photos/seed/keppel-bay/800/600",
  },
  {
    id: "nassim-estate",
    title: "Nassim Road Estate",
    location: "Nassim Road, District 10",
    price: "S$55,000,000",
    bedrooms: 8,
    bathrooms: 10,
    sqft: "20,000",
    description:
      "Ultra-premium Good Class Bungalow on Singapore's most coveted address with resort-style grounds.",
    image: "https://picsum.photos/seed/nassim-road/800/600",
  },
];
