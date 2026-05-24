export const site = {
  name: "THE FITNESS ZONE",
  tagline: "Sheikhpura's Premium Fitness Destination",
  description:
    "THE FITNESS ZONE — Sheikhpura's most premium unisex gym above SPICE HOTEL. World-class equipment, expert trainers, transformation programs, weight-loss & strength training in Bihar.",
  url: "https://thefitnesszone.in",
  phone: "+91 70333 60350",
  phoneRaw: "+917033360350",
  whatsapp: "917033360350",
  whatsappMessage:
    "Hi! I'd like to know more about THE FITNESS ZONE membership and free trial.",
  address: {
    line1: "Above SPICE HOTEL",
    city: "Sheikhpura",
    state: "Bihar",
    pin: "811105",
    country: "India",
    full: "Above SPICE HOTEL, Sheikhpura, Bihar 811105",
  },
  rating: 4.4,
  reviews: 9,
  hours: {
    weekdays: "5:00 AM – 10:00 PM",
    weekends: "6:00 AM – 9:00 PM",
  },
  social: {
    instagram: "https://instagram.com/thefitnesszone",
    facebook: "https://facebook.com/thefitnesszone",
    youtube: "https://youtube.com/@thefitnesszone",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Fitness+Zone+Sheikhpura+Bihar",
  mapsEmbed:
    "https://www.google.com/maps?q=Sheikhpura,Bihar+811105&z=15&output=embed",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/membership", label: "Membership" },
  { href: "/trainers", label: "Trainers" },
  { href: "/transformations", label: "Transformations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/tools", label: "Tools" },
  { href: "/contact", label: "Contact" },
] as const;

export const waLink = (msg = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const telLink = `tel:${site.phoneRaw}`;
