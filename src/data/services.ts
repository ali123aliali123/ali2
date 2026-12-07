export interface Service {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export const services: Service[] = [
  {
    id: "luxury-home-sales",
    title: "Luxury Home Sales",
    description: "Discreet representation for exceptional homes, from first viewing to closing.",
    detail:
      "We represent a small number of homes each year, which lets us know every detail of each one — the light in the morning, the way the plan works for a family, the questions a surveyor will ask.",
  },
  {
    id: "property-investment",
    title: "Property Investment",
    description: "Acquisition strategy built on evidence, not enthusiasm.",
    detail:
      "We model yield, holding cost, and exit assumptions before a single offer is made, then negotiate with the same discipline we apply to our own portfolio.",
  },
  {
    id: "property-marketing",
    title: "Property Marketing",
    description: "Architectural photography, film, and print for homes that deserve them.",
    detail:
      "Every listing is shot by an architectural photographer and presented in a printed folio. We treat the marketing of a home as an editorial project, not an advert.",
  },
  {
    id: "real-estate-advisory",
    title: "Real Estate Advisory",
    description: "Independent counsel on portfolios, structuring, and timing.",
    detail:
      "For families and funds holding several properties, we provide an independent view on what to keep, what to sell, and when the market is likely to agree.",
  },
  {
    id: "property-valuation",
    title: "Property Valuation",
    description: "Clear, defensible numbers for lenders, estates, and private owners.",
    detail:
      "Our valuations draw on closed and transactions, current inventory, and a close read of the property itself, delivered with a written rationale you can present.",
  },
  {
    id: "relocation-services",
    title: "Relocation Services",
    description: "Schools, neighbourhoods, and the practicalities of arriving.",
    detail:
      "From school introductions to utilities and staffing, we handle the parts of a move that are hardest to arrange from a distance.",
  },
];
