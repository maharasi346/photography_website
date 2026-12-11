export const navLinks = ["Home", "Portfolio", "Services", "About", "Contact"];

// Add your files inside public/images, then use paths like:
// image: "/photography_website/images/wedding.jpg"
// video: "/photography_website/images/brand-film.mp4"
/**
 * @typedef {Object} WorkItem
 * @property {string} className
 * @property {string} gradient
 * @property {string} icon
 * @property {string} category
 * @property {string} name
 * @property {string} [image]
 * @property {string} [video]
 */

/** @type {WorkItem[]} */
export const allWorkItems = [
  {
    className: "mg1",
    gradient: "linear-gradient(135deg,#D4A853,#C17E3A)",
    icon: "camera",
    category: "PHOTOGRAPHY",
    name: "Wedding - Chennai",
    image: "/photography_website/images/wedding.jpg"

  },
  {
    className: "mg2",
    gradient: "linear-gradient(135deg,#8B4A6B,#5C2D4A)",
    icon: "movie",
    category: "FILM",
    name: "Brand film",
    video: "/photography_website/videos/brand-film.mp4"
  },
  {
    className: "mg3",
    gradient: "linear-gradient(135deg,#2D6E4E,#1A4A34)",
    icon: "billboard",
    category: "OUTDOOR",
    name: "Hoarding",
    image: "/photography_website/images/Hoarding.png"

  },
  {
    className: "mg4",
    gradient: "linear-gradient(135deg,#3D5A8A,#263D6B)",
    icon: "growth",
    category: "DIGITAL",
    name: "Meta ads",
    image: "/photography_website/images/ads.png"

  },
  {
    className: "mg5",
    gradient: "linear-gradient(135deg,#C17E3A,#8B5120)",
    icon: "aperture",
    category: "PHOTOGRAPHY",
    name: "Product shoot",
    image: "/photography_website/images/product.jpg"
  },
  {
    className: "mg6",
    gradient: "linear-gradient(135deg,#7B3F6E,#4A2444)",
    icon: "tv",
    category: "FILM",
    name: "Documentary",
    video: "/photography_website/videos/Documentary-film.mp4"
  },
  {
    className: "mg1",
    gradient: "linear-gradient(135deg,#B85C38,#6F2D21)",
    icon: "heart",
    category: "PHOTOGRAPHY",
    name: "Engagement - Erode",
    image: "/photography_website/images/Engagement.jpg"
  },
  {
    className: "mg2",
    gradient: "linear-gradient(135deg,#1F6F8B,#183A59)",
    icon: "play",
    category: "FILM",
    name: "Cafe launch reel",
    video: "/photography_website/videos/Cafe-film.mp4"
  },
  {
    className: "mg3",
    gradient: "linear-gradient(135deg,#527853,#23452E)",
    icon: "billboard",
    category: "OUTDOOR",
    name: "Bus shelter campaign",
    image: "/photography_website/images/Bus-shelter.png"
  },
  {
    className: "mg4",
    gradient: "linear-gradient(135deg,#B45309,#7C2D12)",
    icon: "growth",
    category: "DIGITAL",
    name: "Festival ad campaign",
    image: "/photography_website/images/Festival.png"
  },
  {
    className: "mg5",
    gradient: "linear-gradient(135deg,#4C6A92,#22324E)",
    icon: "aperture",
    category: "PHOTOGRAPHY",
    name: "Fashion editorial",
    image:"/photography_website/images/Fashion.jpg"
  },
  {
    className: "mg6",
    gradient: "linear-gradient(135deg,#6B4E71,#2D1B3D)",
    icon: "tv",
    category: "FILM",
    name: "Real estate walkthrough",
    video:"/photography_website/videos/walkthrough.mp4"
  },
  {
    className: "mg2",
    gradient: "linear-gradient(135deg,#116466,#1F2833)",
    icon: "growth",
    category: "DIGITAL",
    name: "SEO content sprint",
    image:"/photography_website/images/SEO.png"
  },
  {
    className: "mg3",
    gradient: "linear-gradient(135deg,#A64B2A,#5A2415)",
    icon: "camera",
    category: "PHOTOGRAPHY",
    name: "Temple event coverage",
    image:"/photography_website/images/Temple.jpg"
  },
];

export const galleryItems = allWorkItems.slice(0, 6);

export const workFilters = ["ALL", "PHOTOGRAPHY", "FILM", "OUTDOOR", "DIGITAL"];

export const services = [
  {
    slug: "photography",
    number: "01",
    color: "#D4A853",
    name: "Photography",
    description: "Weddings, portraits, events, products",
    chip: "CREATIVE",
    chipStyle: "gold",
    intro: "Clean, emotional photography for people, brands, products, and events.",
    provides: ["Wedding photography", "Engagement shoots", "Portrait sessions", "Product photography", "Temple and event coverage"],
    images: ["/photography_website/images/wedding.jpg", "/photography_website/images/Engagement.jpg", "/photography_website/images/product.jpg"],
    videos: ["/photography_website/videos/brand-film.mp4", "/photography_website/videos/Documentary-film.mp4"],
  },
  {
    slug: "film-production",
    number: "02",
    color: "#8B4A6B",
    name: "Film production",
    description: "Brand films, ad films, reels, docs",
    chip: "CINEMATIC",
    chipStyle: "violet",
    intro: "Cinematic video production for brands, launches, campaigns, and stories.",
    provides: ["Brand films", "Ad films", "Instagram reels", "Documentary videos", "Cafe and launch films"],
    images: ["/photography_website/images/Fashion.jpg", "/photography_website/images/product.jpg", "/photography_website/images/wedding.jpg"],
    videos: ["/photography_website/videos/brand-film.mp4", "/photography_website/videos/Cafe-film.mp4", "/photography_website/videos/Documentary-film.mp4"],
  },
  {
    slug: "outdoor-advertising",
    number: "03",
    color: "#2D6E4E",
    name: "Outdoor advertising",
    description: "Hoardings, flex, vehicle branding",
    chip: "IMPACTFUL",
    chipStyle: "green",
    intro: "High-visibility outdoor creatives designed for roads, streets, and public spaces.",
    provides: ["Hoarding design", "Bus shelter ads", "Flex banners", "Vehicle branding", "Outdoor campaign planning"],
    images: ["/photography_website/images/Hoarding.png", "/photography_website/images/Bus-shelter.png", "/photography_website/images/Festival.png"],
    videos: ["/photography_website/videos/walkthrough.mp4"],
  },
  {
    slug: "digital-marketing",
    number: "04",
    color: "#3D5A8A",
    name: "Digital marketing",
    description: "Meta ads, SEO, social content",
    chip: "GROWTH",
    chipStyle: "blue",
    intro: "Digital campaigns that combine creative content with practical growth strategy.",
    provides: ["Meta ads", "SEO content", "Social media creatives", "Festival campaigns", "Performance campaign assets"],
    images: ["/photography_website/images/ads.png", "/photography_website/images/SEO.png", "/photography_website/images/Festival.png"],
    videos: ["/photography_website/videos/brand-film.mp4", "/photography_website/videos/Documentary-film.mp4"],
  },
];

export const testimonials = [
  {
    quote:
      "The wedding photos were breathtaking. Every emotion, every laugh, every tear - perfectly captured.",
    initials: "AK",
    color: "#D4A853",
    name: "Arun Kumar",
    role: "Wedding client, Chennai",
  },
  {
    quote:
      "Our brand film got 2 lakh views in the first week. Truly cinematic storytelling.",
    initials: "PM",
    color: "#8B4A6B",
    name: "Priya M.",
    role: "Business owner, Coimbatore",
  },
  {
    quote:
      "Digital campaign gave us 5x ROI in 3 months. Best creative team in Tamil Nadu!",
    initials: "RV",
    color: "#2D6E4E",
    name: "Ravi V.",
    role: "Brand manager, Madurai",
  },
];

export const filmFrames = [
  ["#D4A853", "camera"],
  ["#8B4A6B", "aperture"],
  ["#2D6E4E", "movie"],
  ["#3D5A8A", "growth"],
  ["#C17E3A", "sun"],
  ["#7B3F6E", "heart"],
  ["#2D6E4E", "star"],
  ["#D4A853", "camera"],
  ["#8B4A6B", "aperture"],
  ["#2D6E4E", "movie"],
  ["#3D5A8A", "growth"],
  ["#C17E3A", "sun"],
  ["#7B3F6E", "heart"],
  ["#2D6E4E", "star"],
  ["#D4A853", "camera"],
  ["#8B4A6B", "aperture"],
  ["#3D5A8A", "growth"],
  ["#C17E3A", "sun"],
];
