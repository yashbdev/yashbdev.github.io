/**
 * The newer UI/UX case studies. Edit this file to change their copy or add artwork.
 * Each one gets a page at /projects/<slug>/ and a card on the UI/UX Design category page.
 *
 * Every page uses the same template as the Therapy case study. Text not supplied yet reads
 * "To be added." there, and each image slot shows the logo.
 *
 * Adding images later: put 16:9 files in assets/projects/<slug>/, `git add` them (the build
 * only publishes tracked assets) and fill the matching slot under `images`.
 */

export type ProjectImage = { file: string; alt: string; caption?: string };

export type UiUxProject = {
  slug: string;
  name: string;
  category: string;
  /** Shown on the category-page card and used as the page description. */
  cardDescription: string;
  heroTitle: string;
  heroSubtitle?: string;
  overview: string;
  objective: string;
  /** Design tools used, for the TOOLS field. */
  tools?: string;
  /** Either a flat list or named groups. */
  features?: string[];
  featureGroups?: { title: string; items: string[] }[];
  /** `file` is inside assets/projects/<slug>/. `backdrop` is the plate behind the logo. */
  logo: { file: string; alt: string; backdrop: string };
  images: {
    hero?: ProjectImage;
    wireframes?: ProjectImage;
    finalDesign?: ProjectImage;
  };
};

const DARK = "#070a0f";
const LIGHT = "#f4f2ee";

export const uiUxProjects = [
  {
    slug: "helpella",
    name: "HelpElla",
    category: "Healthcare & Caregiving",
    cardDescription: "Connecting families with trusted caregivers through a seamless, flexible and reliable care platform.",
    heroTitle: "One Platform, Two Journeys.",
    overview: "HelpElla connects families seeking reliable care with independent caregivers looking for flexible work opportunities. The platform brings care coordination, scheduling, payment security and insurance documentation into one unified experience.",
    objective: "Create an intuitive, trustworthy and accessible experience for both families and independent care providers.",
    features: ["Reliable Family Care", "Independent Caregiver Platform", "Flexible Scheduling", "Care Team Management", "Backup Care Pods", "Automated Insurance Receipts", "Secure Escrow and Guaranteed Payouts"],
    logo: { file: "logo.webp", alt: "HelpElla logo: two people forming a heart under a house roof", backdrop: LIGHT },
    images: {},
  },
  {
    slug: "motopacker",
    name: "Motopacker",
    category: "Travel & Motorcycle Utilities",
    cardDescription: "A smarter motorcycle packing experience with personalized gear lists, weight management and community inspiration.",
    heroTitle: "Pack Smarter. Ride Further.",
    overview: "Motopacker helps motorcycle riders prepare for weekend adventures and long-distance journeys. Riders can create personalized packing lists, organize their equipment, calculate luggage weight and volume, and explore community-created loadouts.",
    objective: "Simplify motorcycle trip preparation through an organized, practical and rider-friendly digital experience.",
    features: ["Custom Packing Lists", "Motorcycle Gear Organization", "Automatic Weight Calculation", "Bag Volume Calculation", "Load Distribution", "Community Loadouts", "Reusable Packing Templates", "Moto Camp Nerd Community"],
    logo: { file: "logo.webp", alt: "MotoPacker logo: a loaded motorcycle with an orange check mark and the line Pack well. Camp easy.", backdrop: LIGHT },
    images: {},
  },
  {
    slug: "free420",
    name: "Free420",
    category: "Lifestyle & Premium Membership",
    cardDescription: "A premium membership and loyalty experience featuring exclusive collections, points and member rewards.",
    heroTitle: "A Premium Membership Experience.",
    overview: "Free420 Premium is a membership platform centered around cannabis culture, loyalty rewards and exclusive member benefits. The experience organizes membership information, reward balances, limited collections and exclusive opportunities into a cohesive interface.",
    objective: "Present membership benefits, reward information and exclusive content through a clear, visually engaging interface.",
    features: ["Premium Membership Dashboard", "2,500 Monthly Points", "Early Access to Limited Drops", "Double Points Multiplier", "Premium-Only Merchandise", "Golden Ticket Management", "Exclusive Collections", "Giveaway Information"],
    logo: { file: "logo.webp", alt: "Free 420 logo: a treasure chest of gold coins with green leaves", backdrop: DARK },
    images: {},
  },
  {
    slug: "verde-springs",
    name: "Verde Springs",
    category: "E-commerce & Beverage",
    cardDescription: "A refined digital experience for premium glass-bottled water and seamless delivery.",
    heroTitle: "Water Tastes Better in Glass.",
    heroSubtitle: "Premium Water. Delivered Seamlessly.",
    overview: "Verde Springs presents premium glass-bottled water through a clean, sophisticated digital experience focused on product presentation and convenient delivery.",
    objective: "Communicate premium product quality through elegant typography, minimal layouts and a clear customer journey.",
    features: ["Premium Product Presentation", "Glass-Bottled Water", "Delivery-Focused Experience", "Refined Brand Presentation", "Minimal User Interface"],
    logo: { file: "logo.webp", alt: "Verde Springs logo: a dark letter V dissolving into water ripples", backdrop: "#f5f3ef" },
    images: {},
  },
  {
    slug: "questboard",
    name: "QuestBoard",
    category: "Marketplace & Community",
    cardDescription: "A community-driven marketplace connecting everyday tasks with local talent and flexible work opportunities.",
    heroTitle: "Get Things Done. Discover New Opportunities.",
    overview: "QuestBoard connects individuals who need assistance with local people looking for flexible work. From home repairs and yard work to everyday tasks, the platform simplifies finding help and discovering earning opportunities within local communities.",
    objective: "Create a simple and approachable marketplace experience that supports both task posters and skilled workers.",
    features: ["Create and Post Quests", "Discover Local Tasks", "Find Skilled Workers", "Flexible Work Opportunities", "Community Connections", "Task Management", "Secure Payment Experience"],
    logo: { file: "logo.webp", alt: "QuestBoard logo: a gold letter Q on a bevelled teal tile", backdrop: DARK },
    images: {},
  },
  {
    slug: "macro-tech-titan",
    name: "Macro Tech Titan (MTT)",
    category: "Smart Utilities & Artificial Intelligence",
    cardDescription: "An all-in-one digital toolkit combining smart utilities, measurement tools, navigation, wellness and AI.",
    heroTitle: "One App. Multiple Possibilities.",
    overview: "Macro Tech Titan brings a wide range of everyday digital tools into one unified mobile experience. The platform combines practical utilities, measurement capabilities, navigation tools, wellness features, entertainment and artificial intelligence.",
    objective: "Organize a diverse collection of tools into an intuitive, accessible and consistent interface.",
    featureGroups: [
      { title: "Measurement Tools", items: ["Ruler", "Measurement", "Conversion", "LiDAR", "Bubble Level", "Altitude"] },
      { title: "Smart Utilities", items: ["Flashlight", "Battery Optimization", "Phone Tools", "Watermark"] },
      { title: "Navigation", items: ["Compass", "GPS"] },
      { title: "Wellness and Entertainment", items: ["Meditation", "Music"] },
      { title: "Artificial Intelligence", items: ["AI"] },
    ],
    logo: { file: "logo.webp", alt: "Macro Tech Titan logo: blue MTT lettering inside a glowing arc", backdrop: "#04121f" },
    images: {},
  },
] as const satisfies readonly UiUxProject[];

export type UiUxSlug = (typeof uiUxProjects)[number]["slug"];

/** Path from the site root to a file in a project's asset folder. */
export const projectAsset = (slug: string, file: string) => `assets/projects/${slug}/${file}`;
