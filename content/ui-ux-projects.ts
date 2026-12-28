/**
 * The newer UI/UX case studies. Edit this file to change their copy or add artwork.
 * Each one gets a page at /projects/<slug>/ and a card on the UI/UX Design category page.
 *
 * Every page uses the same template as the Therapy case study. The build stops if a required
 * text or image is missing, so an unfinished page cannot be published.
 *
 * Images: put 16:9 files in assets/projects/<slug>/, `git add` them (the build only publishes
 * tracked assets) and fill the matching slot under `images`. A copy named <file>-800.webp,
 * 800px wide, is used on phones and offline when it exists.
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
  /** Text of the Challenge card (defaults to the objective). */
  challenge?: string;
  /** Design tools used, for the TOOLS field. */
  tools: string;
  /** Either a flat list or named groups. */
  features?: string[];
  featureGroups?: { title: string; items: string[] }[];
  /** Bullet points for the four closing sections of the page. */
  review: { role: string[]; challenges: string[]; decisions: string[]; learnings: string[] };
  /** `file` is inside assets/projects/<slug>/. `backdrop` is the plate behind the logo. */
  logo: { file: string; alt: string; backdrop: string };
  /** Word(s) before "Case Study" in the page title; defaults to UI/UX. */
  discipline?: string;
  /** Set once the page is complete: lets search engines index it (otherwise `noindex`). */
  indexable?: boolean;
  /** Meta description for search results; defaults to cardDescription. */
  metaDescription?: string;
  /** Optional overrides used by the AI-development projects (content/dev-projects.ts). */
  platform?: string;
  /** Short text for the ROLE field of the header strip (defaults to the UI/UX role). */
  roleSummary?: string;
  /** Label for the third header field (defaults to TOOLS). */
  metaThirdLabel?: string;
  /** Replaces the four closing-section headings: role, challenges, decisions, learnings. */
  reviewHeadings?: [string, string, string, string];
  /** Overrides the text of the Solution card (defaults to cardDescription). */
  solution?: string;
  /** One line per entry of `features`, shown on its card instead of `featureLabel`. */
  featureDescriptions?: string[];
  /** Marks every feature card; use to separate implemented work from planned work. */
  featureLabel?: string;
  /** Text for the three Design Approach cards. */
  approachPillars: { heading: string; text: string }[];
  /** "Try it" panel under the hero. Without `url` the button shows but is disabled. */
  tryLive?: { heading: string; description: string; label: string; badge: string; url?: string; unavailableLabel?: string };
  /** Extra closing sections, shown after the four standard ones. */
  extraSections?: { heading: string; items: string[] }[];
  images: {
    hero: ProjectImage;
    wireframes: ProjectImage;
    finalDesign: ProjectImage;
  };
};

const DARK = "#070a0f";
const LIGHT = "#f4f2ee";

export const uiUxProjects = [
  {
    slug: "helpella",
    name: "HelpElla",
    category: "Healthcare & Caregiving",
    metaDescription: "UI/UX case study for HelpElla by Yash Bhardwaj: a care platform connecting families with independent caregivers through two clear journeys.",
    cardDescription: "Connecting families with trusted caregivers through a seamless, flexible and reliable care platform.",
    heroTitle: "One Platform, Two Journeys.",
    overview: "HelpElla connects families seeking reliable care with independent caregivers looking for flexible work opportunities. The platform brings care coordination, scheduling, payment security and insurance documentation into one unified experience.",
    objective: "Create an intuitive, trustworthy and accessible experience for both families and independent care providers.",
    challenge: "Families looking for dependable care and caregivers looking for flexible work need different things from the same platform, including scheduling and payment details that are easy to follow.",
    solution: "Separate journeys for families and caregivers, joined by one care-management system for scheduling, care teams, backup care pods, insurance receipts and escrow payouts.",
    indexable: true,
    metaThirdLabel: "FOCUS",
    tools: "Two-Sided Care Platform UI/UX",
    features: ["Reliable Family Care", "Independent Caregiver Platform", "Flexible Scheduling", "Care Team Management", "Backup Care Pods", "Automated Insurance Receipts", "Secure Escrow and Guaranteed Payouts"],
    approachPillars: [
      { heading: "Visual Design Direction", text: "Reassuring colors and approachable visual elements establish trust across sensitive healthcare and caregiving workflows." },
      { heading: "Information Hierarchy", text: "Role-based journeys separate family care coordination from caregiver workflows while keeping scheduling and financial details structured." },
      { heading: "User Experience Considerations", text: "Consistent interface patterns and accessible navigation simplify complex care coordination for both user groups." },
    ],
    review: {
      role: ["UI/UX design for families and independent caregivers.", "Structuring two distinct user journeys within one platform.", "Designing interfaces for care coordination and scheduling.", "Simplifying payment and insurance-related information."],
      challenges: ["Balancing the different needs of families and caregivers.", "Establishing trust through a clear and approachable interface.", "Simplifying complex scheduling and financial information.", "Maintaining accessibility across both user journeys."],
      decisions: ["Separate user journeys based on care requirements.", "Clear navigation and structured information hierarchy.", "Reassuring colors and approachable visual elements.", "Consistent interface patterns for care management."],
      learnings: ["Trust is essential when designing care-related experiences.", "Role-based navigation can reduce unnecessary complexity.", "Clear financial information supports user confidence.", "Accessibility should remain central to healthcare-related design."],
    },
    logo: { file: "logo.webp", alt: "HelpElla logo: two people forming a heart under a house roof", backdrop: LIGHT },
    images: {
      hero: { file: "header.jpg", alt: "HelpElla app mockup showing the role selection, splash and bookings dashboard screens" },
      wireframes: { file: "wireframes.jpg", alt: "HelpElla wireframes showing the splash, role selection and bookings dashboard layouts" },
      finalDesign: { file: "header.jpg", alt: "HelpElla app mockup showing the role selection, splash and bookings dashboard screens" },
    },
  },
  {
    slug: "motopacker",
    name: "MotoPacker",
    category: "Travel & Motorcycle Utilities",
    metaDescription: "UI/UX case study for MotoPacker by Yash Bhardwaj: motorcycle packing lists, weight and volume calculations, and community loadouts.",
    cardDescription: "A smarter motorcycle packing experience with personalized gear lists, weight management and community inspiration.",
    heroTitle: "Pack Smarter. Ride Further.",
    overview: "MotoPacker helps motorcycle riders prepare for weekend adventures and long-distance journeys. Riders can create personalized packing lists, organize their equipment, calculate luggage weight and volume, and explore community-created loadouts.",
    objective: "Simplify motorcycle trip preparation through an organized, practical and rider-friendly digital experience.",
    challenge: "Riders have to plan gear, luggage weight and bag volume for very different trips, without the numbers becoming hard to read.",
    solution: "Personalized packing lists with structured gear categories, automatic weight and volume calculations, reusable templates and community-created loadouts.",
    indexable: true,
    metaThirdLabel: "FOCUS",
    tools: "Trip Packing & Utility App UI/UX",
    features: ["Custom Packing Lists", "Motorcycle Gear Organization", "Automatic Weight Calculation", "Bag Volume Calculation", "Load Distribution", "Community Loadouts", "Reusable Packing Templates", "Moto Camp Nerd Community"],
    approachPillars: [
      { heading: "Visual Design Direction", text: "Consistent packing-list components and structured gear categories keep a utility-focused interface clear and scannable." },
      { heading: "Information Hierarchy", text: "Clear visual grouping presents luggage weight and bag volume calculations without overwhelming riders preparing for a trip." },
      { heading: "User Experience Considerations", text: "Flexible layouts support different motorcycle travel scenarios while keeping community loadouts secondary to core packing tasks." },
    ],
    review: {
      role: ["UI/UX design for motorcycle packing and trip preparation.", "Structuring personalized packing lists and gear categories.", "Designing weight and volume management interfaces.", "Organizing community loadouts and reusable templates."],
      challenges: ["Presenting weight and volume information without overwhelming users.", "Supporting different motorcycle types and travel requirements.", "Making detailed packing lists easy to manage.", "Balancing practical tools with community features."],
      decisions: ["Structured gear categories for efficient organization.", "Clear visual hierarchy for weight and volume information.", "Consistent packing-list components.", "Accessible community loadout and template layouts."],
      learnings: ["Utility-focused interfaces should prioritize clarity.", "Complex numerical information benefits from visual organization.", "Flexible layouts can support different travel scenarios.", "Community content should complement core functionality."],
    },
    logo: { file: "logo.webp", alt: "MotoPacker logo: a loaded motorcycle with an orange check mark and the line Pack well. Camp easy.", backdrop: LIGHT },
    images: {
      hero: { file: "header.jpg", alt: "MotoPacker app mockup showing the template picker, dashboard and weight analysis screens" },
      wireframes: { file: "wireframes.jpg", alt: "MotoPacker wireframes showing the template picker, dashboard and weight analysis layouts" },
      finalDesign: { file: "header.jpg", alt: "MotoPacker app mockup showing the template picker, dashboard and weight analysis screens" },
    },
  },
  {
    slug: "free420",
    name: "Free420",
    category: "Lifestyle & Premium Membership",
    metaDescription: "UI/UX case study for Free420 by Yash Bhardwaj: a premium membership and loyalty app with points, rewards and exclusive collections.",
    cardDescription: "A premium membership and loyalty experience featuring exclusive collections, points and member rewards.",
    heroTitle: "A Premium Membership Experience.",
    overview: "Free420 Premium is a membership platform centered around cannabis culture, loyalty rewards and exclusive member benefits. The experience organizes membership information, reward balances, limited collections and exclusive opportunities into a cohesive interface.",
    objective: "Present membership benefits, reward information and exclusive content through a clear, visually engaging interface.",
    challenge: "Points, multipliers, early access, golden tickets and giveaways all need clear explanations, and premium content has to stand apart from standard membership.",
    solution: "A premium dashboard with structured points and benefits sections, consistent visual treatments, and dedicated referral, daily spin and mystery box screens.",
    indexable: true,
    metaThirdLabel: "FOCUS",
    tools: "Membership & Loyalty App UI/UX",
    features: ["Premium Membership Dashboard", "2,500 Monthly Points", "Early Access to Limited Drops", "Double Points Multiplier", "Premium-Only Merchandise", "Golden Ticket Management", "Exclusive Collections", "Giveaway Information"],
    approachPillars: [
      { heading: "Visual Design Direction", text: "Consistent premium visual treatments unify the referral, spin, mystery box, and membership screens into a cohesive identity." },
      { heading: "Information Hierarchy", text: "Dedicated visual hierarchy separates monthly points, benefits, and standard versus premium membership content clearly." },
      { heading: "User Experience Considerations", text: "Structured rewards and giveaway sections prioritize clarity and transparent presentation of membership benefits." },
    ],
    review: {
      role: ["UI/UX design for the premium membership experience.", "Organizing membership benefits and loyalty information.", "Designing interfaces for point balances and exclusive content.", "Establishing a consistent premium visual identity."],
      challenges: ["Presenting multiple membership benefits clearly.", "Communicating point allocations and reward information.", "Differentiating premium and standard membership content.", "Maintaining visual consistency across membership features."],
      decisions: ["Dedicated visual hierarchy for membership information.", "Clearly structured points and benefits sections.", "Consistent premium visual treatments.", "Transparent presentation of reward and giveaway information."],
      learnings: ["Membership information should be easy to understand.", "Visual hierarchy improves the clarity of complex benefit structures.", "Consistent branding supports a cohesive membership experience.", "Transparency is important when presenting rewards and eligibility."],
    },
    logo: { file: "logo.webp", alt: "Free 420 logo: a treasure chest of gold coins with green leaves", backdrop: DARK },
    images: {
      hero: { file: "header.jpg", alt: "Free420 app mockup showing the referral, daily spin and mystery box screens" },
      wireframes: { file: "wireframes.jpg", alt: "Free420 wireframes showing the referral, daily spin and mystery box layouts" },
      finalDesign: { file: "header.jpg", alt: "Free420 app mockup showing the referral, daily spin and mystery box screens" },
    },
  },
  {
    slug: "verde-springs",
    name: "Verde Springs",
    category: "E-commerce & Beverage",
    cardDescription: "A refined digital experience for premium glass-bottled water and seamless delivery.",
    metaDescription: "UI/UX case study for Verde Springs by Yash Bhardwaj: a minimal digital experience for premium glass-bottled water and seamless delivery.",
    heroTitle: "Water Tastes Better in Glass.",
    heroSubtitle: "Premium Water. Delivered Seamlessly.",
    overview: "Verde Springs presents premium glass-bottled water through a clean, sophisticated digital experience focused on product presentation and convenient delivery.",
    objective: "Communicate premium product quality through elegant typography, minimal layouts and a clear customer journey.",
    challenge: "Convey a premium glass-bottled product through restrained design while keeping delivery details easy to find.",
    solution: "Minimal layouts, refined typography and generous spacing that put the product first, with a focused journey across the login, dashboard and delivery details screens.",
    indexable: true,
    metaThirdLabel: "FOCUS",
    tools: "E-commerce & Brand UI/UX",
    features: ["Premium Product Presentation", "Glass-Bottled Water", "Delivery-Focused Experience", "Refined Brand Presentation", "Minimal User Interface"],
    approachPillars: [
      { heading: "Visual Design Direction", text: "Refined typography, generous visual spacing, and consistent brand-focused elements convey a minimal premium aesthetic." },
      { heading: "Information Hierarchy", text: "Minimal layouts balance product presentation with clear delivery details without unnecessary visual clutter." },
      { heading: "User Experience Considerations", text: "A focused customer journey guides visitors cleanly across login, dashboard, and delivery details." },
    ],
    review: {
      role: ["UI/UX design for a premium water brand.", "Structuring product presentation and delivery-focused interfaces.", "Translating brand identity into a digital experience.", "Maintaining consistency across typography and visual elements."],
      challenges: ["Communicating premium product quality through minimal design.", "Balancing brand storytelling with product information.", "Maintaining a clean and focused customer journey.", "Creating visual interest without unnecessary complexity."],
      decisions: ["Refined typography and generous visual spacing.", "Minimal layouts emphasizing product presentation.", "Clear hierarchy for delivery-related information.", "Consistent brand-focused visual elements."],
      learnings: ["Minimalism requires careful attention to visual hierarchy.", "Typography plays an important role in premium brand perception.", "Product presentation should support both clarity and brand identity.", "A focused interface can simplify the customer journey."],
    },
    logo: { file: "logo.webp", alt: "Verde Springs logo: a dark letter V dissolving into water ripples", backdrop: "#f5f3ef" },
    images: {
      hero: { file: "header.jpg", alt: "Verde Springs app mockup showing the login, dashboard and delivery details screens" },
      wireframes: { file: "wireframes.jpg", alt: "Verde Springs wireframes showing the login, dashboard and delivery details layouts" },
      finalDesign: { file: "header.jpg", alt: "Verde Springs app mockup showing the login, dashboard and delivery details screens" },
    },
  },
  {
    slug: "questboard",
    name: "QuestBoard",
    category: "Marketplace & Community",
    metaDescription: "UI/UX case study for QuestBoard by Yash Bhardwaj: a community marketplace where people post everyday tasks and local workers find them.",
    cardDescription: "A community-driven marketplace connecting everyday tasks with local talent and flexible work opportunities.",
    heroTitle: "Get Things Done. Discover New Opportunities.",
    overview: "QuestBoard connects individuals who need assistance with local people looking for flexible work. From home repairs and yard work to everyday tasks, the platform simplifies finding help and discovering earning opportunities within local communities.",
    objective: "Create a simple and approachable marketplace experience that supports both task posters and skilled workers.",
    challenge: "Serve two groups in one marketplace: people posting everyday tasks, and local workers deciding which ones to take.",
    solution: "Distinct paths for posting and finding quests, structured task cards that show the essential details, and consistent patterns for managing tasks.",
    indexable: true,
    metaThirdLabel: "FOCUS",
    tools: "Two-Sided Marketplace UI/UX",
    features: ["Create and Post Quests", "Discover Local Tasks", "Find Skilled Workers", "Flexible Work Opportunities", "Community Connections", "Task Management", "Secure Payment Experience"],
    approachPillars: [
      { heading: "Visual Design Direction", text: "Consistent interaction patterns and approachable layouts support trust across a community-based task marketplace." },
      { heading: "Information Hierarchy", text: "Structured task cards surface essential details so both task posters and local workers can evaluate quests quickly." },
      { heading: "User Experience Considerations", text: "Distinct navigation paths balance posting tasks and finding flexible work across a two-sided marketplace." },
    ],
    review: {
      role: ["UI/UX design for a community-driven task marketplace.", "Structuring experiences for task posters and workers.", "Designing task discovery and management interfaces.", "Organizing community and work-related information."],
      challenges: ["Supporting two different marketplace user groups.", "Simplifying task creation and discovery.", "Communicating trust and reliability through interface design.", "Maintaining clarity across different task categories."],
      decisions: ["Distinct navigation paths for posting and finding quests.", "Structured task cards with essential information.", "Clear visual hierarchy for task management.", "Consistent interaction patterns across the marketplace."],
      learnings: ["Two-sided marketplaces require balanced user journeys.", "Clear task information supports informed decisions.", "Consistent navigation reduces marketplace complexity.", "Trust and transparency are important in community-based platforms."],
    },
    logo: { file: "logo.webp", alt: "QuestBoard logo: a gold letter Q on a bevelled teal tile", backdrop: DARK },
    images: {
      hero: { file: "header.jpg", alt: "QuestBoard app mockup showing the start menu, splash and services screens" },
      wireframes: { file: "wireframes.jpg", alt: "QuestBoard wireframes showing the start menu, splash and services layouts" },
      finalDesign: { file: "header.jpg", alt: "QuestBoard app mockup showing the start menu, splash and services screens" },
    },
  },
  {
    slug: "macro-tech-titan",
    name: "Macro Tech Titan (MTT)",
    category: "Smart Utilities & Artificial Intelligence",
    metaDescription: "UI/UX case study for Macro Tech Titan (MTT) by Yash Bhardwaj: one app for smart utilities, measurement, navigation, wellness and AI.",
    cardDescription: "An all-in-one digital toolkit combining smart utilities, measurement tools, navigation, wellness and AI.",
    heroTitle: "One App. Multiple Possibilities.",
    overview: "Macro Tech Titan brings a wide range of everyday digital tools into one unified mobile experience. The platform combines practical utilities, measurement capabilities, navigation tools, wellness features, entertainment and artificial intelligence.",
    objective: "Organize a diverse collection of tools into an intuitive, accessible and consistent interface.",
    challenge: "Fit 15 different tools into one app without feature overload or complicated navigation.",
    solution: "Tools grouped into five clear categories, with consistent icons, reusable components and a focused, modular layout for each one.",
    indexable: true,
    metaThirdLabel: "FOCUS",
    tools: "Multi-Utility & AI App UI/UX",
    featureGroups: [
      { title: "Measurement Tools", items: ["Ruler", "Measurement", "Conversion", "LiDAR", "Bubble Level", "Altitude"] },
      { title: "Smart Utilities", items: ["Flashlight", "Battery Optimization", "Phone Tools", "Watermark"] },
      { title: "Navigation", items: ["Compass", "GPS"] },
      { title: "Wellness and Entertainment", items: ["Meditation", "Music"] },
      { title: "Artificial Intelligence", items: ["AI"] },
    ],
    approachPillars: [
      { heading: "Visual Design Direction", text: "Consistent iconography and reusable components maintain visual unity across diverse measurement, utility, and AI screens." },
      { heading: "Information Hierarchy", text: "Logical grouping organizes all 15 features into five clear categories to prevent feature overload and reduce cognitive load." },
      { heading: "User Experience Considerations", text: "Modular layouts and clear navigation let each individual tool stay focused while preserving a cohesive app experience." },
    ],
    review: {
      role: ["UI/UX design for a multifunctional utility application.", "Organizing all 15 features into logical categories.", "Establishing consistent interfaces across different tools.", "Structuring navigation for utilities, wellness and AI features."],
      challenges: ["Managing 15 different features within one application.", "Preventing feature overload and navigation complexity.", "Maintaining consistency across different utility interfaces.", "Balancing technical functionality with everyday usability."],
      decisions: ["Logical grouping of tools by functionality.", "Consistent iconography and interface components.", "Clear navigation for accessing individual utilities.", "Modular layouts that accommodate different tool requirements."],
      learnings: ["Information architecture is critical in multifunctional applications.", "Logical feature categorization can reduce cognitive load.", "Reusable components support design consistency.", "Complex functionality benefits from simple and focused interfaces."],
    },
    logo: { file: "logo-banner.webp", alt: "Macro Tech Titan logo: blue MTT lettering inside a glowing arc", backdrop: "#04121f" },
    images: {
      hero: { file: "header.jpg", alt: "Macro Tech Titan app mockup showing the AI chat, compass and altitude screens" },
      wireframes: { file: "wireframes.jpg", alt: "Macro Tech Titan wireframes showing the AI chat, compass and altitude layouts" },
      finalDesign: { file: "header.jpg", alt: "Macro Tech Titan app mockup showing the AI chat, compass and altitude screens" },
    },
  },
] as const satisfies readonly UiUxProject[];

export type UiUxSlug = (typeof uiUxProjects)[number]["slug"];

/** Path from the site root to a file in a project's asset folder. */
export const projectAsset = (slug: string, file: string) => `assets/projects/${slug}/${file}`;
