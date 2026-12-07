export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  email: string;
  phone: string;
  bio: string;
}

export const team: TeamMember[] = [
  {
    id: "daniel-morgan",
    name: "Daniel Morgan",
    role: "Managing Director",
    photo: "/images/team-1.jpg",
    email: "daniel@horizonproperties.com",
    phone: "(555) 246-7890",
    bio: "Twenty years advising families on architectural homes, with a particular focus on waterfront and estate properties.",
  },
  {
    id: "olivia-carter",
    name: "Olivia Carter",
    role: "Luxury Property Advisor",
    photo: "/images/team-2.jpg",
    email: "olivia@horizonproperties.com",
    phone: "(555) 246-7891",
    bio: "Represents buyers and sellers along the California coast, with a background in interior architecture.",
  },
  {
    id: "james-wilson",
    name: "James Wilson",
    role: "Investment Consultant",
    photo: "/images/team-3.jpg",
    email: "james@horizonproperties.com",
    phone: "(555) 246-7892",
    bio: "Builds investment cases for private clients and small funds, from single assets to diversified holdings.",
  },
  {
    id: "sophia-bennett",
    name: "Sophia Bennett",
    role: "Senior Property Specialist",
    photo: "/images/team-4.jpg",
    email: "sophia@horizonproperties.com",
    phone: "(555) 246-7893",
    bio: "Specialises in hillside and mountain homes across the West, and in the practical detail of a move.",
  },
];
