export const site = {
  name: "Horizon Properties",
  logoTop: "HORIZON",
  logoBottom: "PROPERTIES",
  phone: "(555) 246-7890",
  phoneHref: "tel:+15552467890",
  email: "hello@horizonproperties.com",
  emailHref: "mailto:hello@horizonproperties.com",
  address: {
    line: "2200 Congress Avenue, Suite 1400",
    city: "Austin, Texas 78701",
  },
  hours: "Mon – Fri, 9:00 – 18:00 CT",
  description:
    "Horizon Properties curates exceptional homes and investment properties in prime locations, pairing architectural discernment with quiet, attentive service.",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Properties", to: "/properties" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Team", to: "/team" },
  { label: "Contact", to: "/contact" },
] as const;
