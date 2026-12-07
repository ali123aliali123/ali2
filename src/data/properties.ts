export type PropertyType = "Villa" | "House" | "Estate" | "Residence" | "Retreat" | "Penthouse";

export type ListingStatus = "For Sale" | "New Listing" | "Exclusive";

export type PropertyStatus = "For Sale" | "New Listing" | "Exclusive";

export interface Agent {
  name: string;
  role: string;
  phone: string;
  email: string;
  photo: string;
}

export interface PropertyImage {
  src: string;
  alt: string;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  city: string;
  region: string;
  country: string;
  price: number;
  type: "Villa" | "House" | "Estate" | "Residence" | "Retreat" | "Penthouse";
  bedrooms: number;
  bathrooms: number;
  area: number;
  lot: string;
  year: number;
  featured: boolean;
  status: PropertyStatus;
  tagline: string;
  description: string[];
  features: string[];
  amenities: string[];
  images: PropertyImage[];
  agent: Agent;
}

const agents = {
  daniel: {
    name: "Daniel Morgan",
    role: "Managing Director",
    phone: "(555) 246-7890",
    email: "daniel@horizonproperties.com",
    photo: "/images/team-1.jpg",
  },
  olivia: {
    name: "Olivia Carter",
    role: "Luxury Property Advisor",
    phone: "(555) 246-7891",
    email: "olivia@horizonproperties.com",
    photo: "/images/team-2.jpg",
  },
  james: {
    name: "James Wilson",
    role: "Investment Consultant",
    phone: "(555) 246-7892",
    email: "james@horizonproperties.com",
    photo: "/images/team-3.jpg",
  },
  sophia: {
    name: "Sophia Bennett",
    role: "Senior Property Specialist",
    phone: "(555) 246-7893",
    email: "sophia@horizonproperties.com",
    photo: "/images/team-4.jpg",
  },
} satisfies Record<string, Agent>;

/**
 * Static, typed property catalogue. Everything the UI needs is here, so the
 * data layer can be swapped for an API or database query later without
 * touching a single component.
 */
export const properties: Property[] = [
  {
    id: "lakeside-modern-villa",
    slug: "lakeside-modern-villa",
    name: "Lakeside Modern Villa",
    city: "Austin",
    region: "Texas",
    country: "USA",
    price: 2_350_000,
    type: "Villa",
    bedrooms: 5,
    bathrooms: 6,
    area: 6400,
    lot: "0.82 acres",
    year: 2021,
    featured: true,
    status: "Exclusive",
    tagline: "A glass-walled pavilion set over the water, with a seventy-foot infinity edge.",
    description: [
      "Positioned on a quiet stretch of Lake Austin, this single-level villa dissolves the boundary between interior and landscape. Floor-to-ceiling glazing wraps three sides of the living volume, framing the pool terrace and the cypress line beyond.",
      "The plan is deliberately restrained: a limestone core for the private wing, an open pavilion for living and dining, and a floating oak staircase to the guest suite. Every principal room opens directly onto the water.",
      "Completed in 2021 by a local architectural practice, the house is engineered for quiet comfort — geothermal climate control, integrated shading, and a whole-home water filtration system.",
    ],
    features: [
      "Seventy-foot infinity pool",
      "Floor-to-ceiling glazing",
      "Floating oak staircase",
      "Private boat dock",
      "Chef's kitchen with butler's pantry",
      "Primary suite with water views",
    ],
    amenities: [
      "Infinity pool",
      "Private dock",
      "Home cinema",
      "Wine room",
      "Outdoor kitchen",
      "Smart climate control",
      "Three-car garage",
      "Guest pavilion",
    ],
    images: [
      { src: "/images/p1-1.jpg", alt: "Lakeside villa with infinity pool at dusk" },
      { src: "/images/p1-2.jpg", alt: "Rear elevation of the villa opening onto the terrace" },
      { src: "/images/p1-3.jpg", alt: "Open-plan living room with lake views" },
      { src: "/images/p1-4.jpg", alt: "Kitchen and dining volume with oak joinery" },
    ],
    agent: agents.daniel,
  },
  {
    id: "pacific-glass-house",
    slug: "pacific-glass-house",
    name: "Pacific Glass House",
    city: "Malibu",
    region: "California",
    country: "USA",
    price: 4_800_000,
    type: "House",
    bedrooms: 4,
    bathrooms: 5,
    area: 5200,
    lot: "0.64 acres",
    year: 2022,
    featured: true,
    status: "For Sale",
    tagline: "An ocean-facing glass volume with uninterrupted horizon views.",
    description: [
      "Perched above the Pacific, this residence was conceived as a single continuous room facing the horizon. Structural glass corners remove the usual weight of a house, leaving only the ocean and the sky.",
      "The lower level holds a private spa, screening room and guest wing, all opening to a sheltered courtyard planted with olive trees.",
      "Materials are quiet and durable — board-formed concrete, white oak, and bronze — chosen to weather beautifully in the salt air.",
    ],
    features: ["Structural glass corners", "Ocean-facing infinity pool", "Private spa and sauna", "Solar and battery backup"],
    amenities: ["Gated entry", "Wine cellar", "Home cinema", "Outdoor kitchen", "Two-car garage", "Guest wing"],
    images: [
      { src: "/images/p2-1.jpg", alt: "White modern villa with pool and palm trees" },
      { src: "/images/p2-2.jpg", alt: "Glass-walled living space facing the coast" },
      { src: "/images/p2-3.jpg", alt: "Dining area with warm timber detailing" },
      { src: "/images/p2-4.jpg", alt: "Stone bathroom with glass shower" },
    ],
    agent: agents.olivia,
  },
  {
    id: "desert-horizon-estate",
    slug: "desert-horizon-estate",
    name: "Desert Horizon Estate",
    city: "Scottsdale",
    region: "Arizona",
    country: "USA",
    price: 3_150_000,
    type: "Estate",
    bedrooms: 6,
    bathrooms: 7,
    area: 8100,
    lot: "1.6 acres",
    year: 2018,
    featured: true,
    status: "For Sale",
    tagline: "Rammed earth walls and deep overhangs framing the McDowell range.",
    description: [
      "Set on a private desert plateau, the estate is composed of three low pavilions connected by shaded walkways. Deep overhangs and rammed-earth walls keep the interiors calm and temperate year-round.",
      "A central courtyard with a still reflecting pool anchors the plan, while the western terrace is oriented for evening light across the valley.",
      "The estate includes a separate casita, a studio, and a landscaped desert garden that needs almost no irrigation.",
    ],
    features: ["Architect-designed in 2019", "Detached casita and studio", "Passive cooling design", "Desert garden"],
    amenities: ["Infinity pool", "Outdoor fireplace", "Chef's kitchen", "Home gym", "Four-car garage", "Guest casita"],
    images: [
      { src: "/images/p3-1.jpg", alt: "Desert estate exterior with deep overhangs" },
      { src: "/images/p3-2.jpg", alt: "Living room with fireplace and valley views" },
      { src: "/images/p3-3.jpg", alt: "Primary bedroom opening to the courtyard" },
      { src: "/images/p3-4.jpg", alt: "Interior living area with natural light" },
    ],
    agent: agents.james,
  },
  {
    id: "oceanfront-residence",
    slug: "oceanfront-residence",
    name: "Oceanfront Residence",
    city: "Miami",
    region: "Florida",
    country: "USA",
    price: 5_200_000,
    type: "Residence",
    bedrooms: 5,
    bathrooms: 6,
    area: 7000,
    lot: "0.45 acres",
    year: 2022,
    featured: true,
    status: "New Listing",
    tagline: "Direct ocean frontage with a private beach path and a rooftop terrace.",
    description: [
      "With one hundred feet of private ocean frontage, this residence is built for the light. Deep terraces shade the interior while pocketing doors open the living level completely to the sea.",
      "A rooftop terrace with a plunge pool sits above the guest suites, offering a private view of the shoreline in both directions.",
      "The interiors were completed in 2022 with a calm palette of limestone, bleached oak, and linen.",
    ],
    features: ["Direct beach access", "Rooftop terrace and plunge pool", "Storm-rated glazing", "Elevator to all levels"],
    amenities: ["Summer kitchen", "Beach path", "Wine room", "Staff suite", "Two-car garage", "Outdoor shower"],
    images: [
      { src: "/images/p4-1.jpg", alt: "Oceanfront residence with terrace and pool" },
      { src: "/images/p4-3.jpg", alt: "Timber-clad exterior with glazed openings" },
      { src: "/images/p4-4.jpg", alt: "Bedroom with ocean outlook" },
      { src: "/images/p4-2.jpg", alt: "Living area with natural materials" },
    ],
    agent: agents.olivia,
  },
  {
    id: "modern-hillside-retreat",
    slug: "modern-hillside-retreat",
    name: "Modern Hillside Retreat",
    city: "Los Angeles",
    region: "California",
    country: "USA",
    price: 3_750_000,
    type: "Retreat",
    bedrooms: 4,
    bathrooms: 4,
    area: 4600,
    lot: "1.1 acres",
    year: 2020,
    featured: false,
    status: "For Sale",
    tagline: "Terraced above the canyon, with a deck that follows the ridge line.",
    description: [
      "Set into a south-facing ridge, the house steps down the slope in three terraces, each opening to a different view of the canyon and the city beyond.",
      "Warm cedar soffits and dark steel frames give the exterior a quiet, grounded presence against the chaparral.",
      "The primary suite occupies the top terrace with a private deck and outdoor shower, while the lower level holds a studio and a lap pool.",
    ],
    features: ["Three terraced levels", "Cedar and steel construction", "Lap pool", "Studio and workshop"],
    amenities: ["Outdoor shower", "Fire pit", "Two-car carport", "Landscaped canyon garden", "Smart climate control"],
    images: [
      { src: "/images/p5-1.jpg", alt: "Hillside house entrance with timber cladding" },
      { src: "/images/p5-2.jpg", alt: "Exterior of the house among mature trees" },
      { src: "/images/p5-3.jpg", alt: "Kitchen with island and timber stools" },
      { src: "/images/p5-4.jpg", alt: "Living room with fireplace" },
    ],
    agent: agents.sophia,
  },
  {
    id: "palm-garden-residence",
    slug: "palm-garden-residence",
    name: "Palm Garden Residence",
    city: "Beverly Hills",
    region: "California",
    country: "USA",
    price: 6_400_000,
    type: "Estate",
    bedrooms: 6,
    bathrooms: 8,
    area: 9300,
    lot: "1.4 acres",
    year: 2023,
    status: "Exclusive",
    featured: true,
    tagline: "A classical plan around a central garden court, entirely contemporary in execution.",
    description: [
      "Behind a hedge of mature palms, this estate unfolds around a central garden court. The plan is classical in proportion and completely contemporary in execution.",
      "Public rooms run the length of the garden with pocketing glass walls; the private wing holds six suites, a library, and a spa.",
      "A separate pool pavilion and a guest house complete the grounds, which were re-landscaped in 2023.",
    ],
    features: ["Central garden court", "Pool pavilion and guest house", "Six en-suite bedrooms", "Library and study"],
    amenities: ["Spa and sauna", "Tennis-ready lawn", "Wine room", "Staff quarters", "Motor court", "Security house"],
    images: [
      { src: "/images/p6-1.jpg", alt: "Estate exterior with palm garden" },
      { src: "/images/p6-2.jpg", alt: "Primary suite opening onto the garden" },
      { src: "/images/p6-3.jpg", alt: "Minimal white residence with glazing" },
      { src: "/images/p6-4.jpg", alt: "Architectural detail of the facade screen" },
    ],
    agent: agents.daniel,
  },
  {
    id: "contemporary-lake-house",
    slug: "contemporary-lake-house",
    name: "Contemporary Lake House",
    city: "Lake Tahoe",
    region: "Nevada",
    country: "USA",
    price: 2_950_000,
    type: "House",
    bedrooms: 4,
    bathrooms: 5,
    area: 4900,
    lot: "0.6 acres",
    year: 2018,
    featured: false,
    status: "For Sale",
    tagline: "A winter house built for snow, with a double-height hearth at its centre.",
    description: [
      "Designed for the Tahoe climate, the house pairs a steep metal roof with deep snow-shedding eaves and a stone base that anchors it to the slope.",
      "At the centre of the plan, a double-height stone hearth separates the living and dining volumes, with a mezzanine library above.",
      "A covered terrace with an outdoor fireplace extends the living space into the pines for most of the year.",
    ],
    features: ["Double-height stone hearth", "Snow-shedding roof design", "Mezzanine library", "Heated terrace"],
    amenities: ["Boot room", "Outdoor fireplace", "Ski storage", "Heated driveway", "Guest suite", "Two-car garage"],
    images: [
      { src: "/images/p7-1.jpg", alt: "Lake house exterior at twilight" },
      { src: "/images/p7-2.jpg", alt: "House surrounded by lawn and trees" },
      { src: "/images/p7-4.jpg", alt: "Living volume with glazed wall" },
      { src: "/images/p7-3.jpg", alt: "Open kitchen and dining space" },
    ],
    agent: agents.james,
  },
  {
    id: "architectural-downtown-penthouse",
    slug: "architectural-downtown-penthouse",
    name: "Architectural Downtown Penthouse",
    city: "Austin",
    region: "Texas",
    country: "USA",
    price: 1_850_000,
    type: "Penthouse",
    bedrooms: 3,
    bathrooms: 3,
    area: 3200,
    lot: "Full floor",
    year: 2023,
    featured: false,
    status: "New Listing",
    tagline: "A corner penthouse above downtown, wrapped in a continuous loggia.",
    description: [
      "Occupying the top floor of a 2023 tower, the residence is wrapped on two sides by a deep loggia that shades the interior and doubles the entertaining space.",
      "Interiors were specified with a restrained material set: pale plaster, bronze, and wide-plank oak throughout.",
      "Two parking spaces and a private storage room are included, with building amenities on the ninth floor.",
    ],
    features: ["Corner residence with wrap terrace", "Completed 2023", "Two parking spaces", "Concierge building"],
    amenities: ["Residents' pool", "Fitness studio", "Private lounge", "Storage", "Secure entry", "Concierge"],
    images: [
      { src: "/images/p8-1.jpg", alt: "Contemporary building exterior at dusk" },
      { src: "/images/p8-2.jpg", alt: "Residential facade with generous glazing" },
      { src: "/images/p8-3.jpg", alt: "Moody architectural exterior at twilight" },
      { src: "/images/p8-4.jpg", alt: "Detail of the entrance canopy" },
    ],
    agent: agents.james,
  },
];

export const propertyTypes = ["Villa", "House", "Estate", "Residence", "Retreat", "Penthouse"] as const;

export const locations = Array.from(
  new Set(properties.map((property) => `${property.city}, ${property.region}`))
).sort();

export function getProperty(slug: string) {
  return properties.find((property) => property.slug === slug);
}

export function similarProperties(property: Property, limit = 3) {
  return properties
    .filter((candidate) => candidate.id !== property.id)
    .sort((a, b) => {
      const score = (item: Property) =>
        (item.region === property.region ? 2 : 0) + (item.type === property.type ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
}

export const featuredProperties = properties.filter((property) => property.featured);
