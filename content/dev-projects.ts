/**
 * The AI-Assisted Development case studies (VIONIX, CHRONOVILLE), shown under "Featured
 * Projects" on the AI-Assisted Development category page. They use the same case-study
 * template as the UI/UX projects but are kept out of `uiUxProjects`, which lists the UI/UX
 * category cards.
 *
 * Only facts supplied by the project owner are written here.
 */
import { uiUxProjects, type UiUxProject } from "./ui-ux-projects";

const DARK = "#070a0f";

/**
 * The CHRONOVILLE simulation runs on a local dev server for now. Its address is used only when
 * the site is built for local work (`next dev`, or a build with CHRONOVILLE_LOCAL=1). A normal
 * production build leaves it out, so the public page shows "Live Demo — Coming Soon" until the
 * public address is added as `url` below.
 */
const CHRONOVILLE_LOCAL_URL = "http://localhost:5173/#top";
const localBuild = process.env.NODE_ENV === "development" || process.env.CHRONOVILLE_LOCAL === "1";

export const devProjects = [
  {
    slug: "vionix",
    name: "VIONIX",
    category: "AI Personal Assistant",
    platform: "Mobile Application",
    indexable: true,
    discipline: "AI Development",
    metaDescription: "VIONIX AI personal assistant case study for Android & iOS: chat, voice, image generation and OCR. In active development and testing.",
    cardDescription: "AI-Powered Personal Assistant",
    heroTitle: "Beyond Imagination.",
    overview: "VIONIX is an all-in-one AI-powered personal assistant designed for Android and iOS. It combines conversational intelligence, voice interaction, image generation, visual understanding, document intelligence, and everyday productivity tools into a unified mobile experience.",
    objective: "Building a cross-platform AI assistant within a short development timeline: 4 days of initial development, as a solo project.",
    solution: "One Flutter app for Android and iOS that unifies conversational AI, voice interaction and document intelligence around a glowing AI orb, on a modular backend built for future features.",
    roleSummary: "Product Concept, UI/UX Design & AI-Assisted Development",
    metaThirdLabel: "TOOLS & TECHNOLOGIES",
    tools: "Flutter, Dart, Node.js, PostgreSQL, Cloudflare Workers AI, Figma, Claude Code, OpenAI Codex",
    featureLabel: "Implemented",
    features: [
      "AI Chat & Specialist Assistants",
      "Live AI Voice Conversations",
      "AI Image Generation & Web Image Discovery",
      "AI Vision & Camera Snapshot Analysis",
      "Document Intelligence & OCR",
      "Voice-Activated Device Commands",
      "Smart Reminders & Notifications",
      "AI Memory, Chat History & Account Sync",
    ],
    reviewHeadings: ["My Role & Responsibilities", "Development Challenges", "Design & Development Decisions", "Key Learnings"],
    approachPillars: [
      { heading: "Design-First Workflow", text: "A design-first development workflow that combines intuitive interface design with AI-assisted engineering." },
      { heading: "Prototyping & Integration", text: "Functional prototyping and API integration to turn the design into a working application." },
      { heading: "Iterative Testing", text: "Iterative testing and refinement throughout development." },
    ],
    review: {
      challenges: [
        "Building a cross-platform AI assistant within a short development timeline.",
        "Voice response latency.",
        "Scanned document processing.",
        "Backend connectivity.",
        "Authentication and account data isolation.",
        "Consistent performance across Android and iOS.",
      ],
      decisions: [
        "Created a distinctive glowing AI orb as the central visual identity.",
        "Used Flutter for cross-platform mobile development.",
        "Integrated conversational AI, voice interaction and document intelligence into a unified experience.",
        "Used a modular backend architecture to support future feature expansion.",
        "Refined functionality through iterative debugging and testing.",
      ],
      learnings: [
        "Cross-platform application development.",
        "AI model and backend API integration.",
        "Voice interaction and OCR implementation.",
        "Authentication and account data security.",
        "Debugging, automated testing and release builds.",
        "Transforming design concepts into functional applications using AI-assisted development.",
      ],
      role: [
        "Product Concept & Strategy",
        "UI/UX Design",
        "AI-Assisted Full-Stack Development",
        "AI Integration",
        "Testing & Iterative Refinement",
      ],
    },
    extraSections: [
      {
        heading: "Project Details",
        items: [
          "Project type: Personal AI Development Project.",
          "Platform: Android & iOS.",
          "Project duration: 4 days (initial development).",
          "Team size: solo / independent.",
          "Development method: AI-assisted development.",
        ],
      },
      {
        heading: "Project Status & Upcoming Features",
        items: [
          "Status: Active development and testing. Full real-device validation of the latest build is still pending.",
          "VIONIX is not publicly released and is not presented as production-ready.",
          "Upcoming, not yet implemented: AI Video Generation.",
          "Upcoming, not yet implemented: Live Video Understanding.",
        ],
      },
    ],
    logo: { file: "logo.jpg", alt: "VIONIX logo: a crescent moon behind a glowing V with the tagline Beyond Imagination", backdrop: DARK },
    images: {
      hero: { file: "header.jpg", alt: "VIONIX app showcase: AI categories, home screen, chat with an AI-generated image, and a live voice call" },
      wireframes: { file: "wireframes.jpg", alt: "VIONIX wireframes for the main app screens" },
      finalDesign: { file: "header.jpg", alt: "VIONIX app showcase: AI categories, home screen, chat with an AI-generated image, and a live voice call" },
    },
  },
  {
    slug: "chronoville",
    name: "CHRONOVILLE",
    category: "AI Life Simulator",
    platform: "Web Application",
    indexable: true,
    discipline: "AI Development",
    metaDescription: "CHRONOVILLE 3D AI life simulator case study by Yash Bhardwaj: autonomous AI residents, economy and timelines. Under active development.",
    cardDescription: "AI-Powered Life Simulator",
    heroTitle: "One World. Infinite Futures.",
    overview: "CHRONOVILLE is an interactive 3D virtual city simulation where AI-powered residents live virtual lives, develop relationships, pursue careers, and make independent decisions. Users can influence the environment, explore alternative possibilities, and observe how their decisions shape future outcomes.",
    objective: "Coordinating multiple autonomous AI residents inside one consistent, interconnected simulation.",
    solution: "An immersive 3D city with a dedicated simulation dashboard, combining AI-driven interactions with structured simulation logic.",
    roleSummary: "Product Concept, UI/UX Design & AI-Assisted Development",
    metaThirdLabel: "TOOLS & TECHNOLOGIES",
    tools: "React, TypeScript, Three.js, Ollama, Qwen3, Figma, Claude Code, OpenAI Codex",
    tryLive: {
      heading: "One World. Infinite Futures.",
      description: "Explore an interactive AI-powered city and discover how decisions shape different futures.",
      label: "Launch Live Simulation",
      badge: "Interactive Demo \u00b7 Under Active Development",
      unavailableLabel: "Live Demo \u2014 Coming Soon",
      // Public address goes here when available; until then only local builds get a working link.
      url: localBuild ? CHRONOVILLE_LOCAL_URL : undefined,
    },
    features: [
      "Interactive 3D World",
      "AI-Powered Residents",
      "AI Conversations",
      "Relationships & Memory",
      "Career Simulation",
      "Dynamic Economy",
      "Time Travel",
      "Alternate Timelines",
      "Live Simulation Dashboard",
    ],
    featureDescriptions: [
      "Explore homes, offices, shops, and public spaces.",
      "10 unique residents with personalities, goals, routines, and independent decisions.",
      "Interact with residents and observe their conversations.",
      "Friendships, trust, conflicts, and evolving memories.",
      "Employment, career changes, promotions, and salaries.",
      "Businesses, shopping, stock, profits, loans, rent, and property.",
      "Pause, fast-forward, and rewind the simulation.",
      "Explore and compare different future outcomes.",
      "Monitor residents, activities, finances, and city statistics.",
    ],
    approachPillars: [
      { heading: "Design-First Thinking", text: "Design-first thinking applied to a dynamic virtual world experience." },
      { heading: "Interactive 3D Prototyping", text: "Interactive 3D prototyping to explore how the city, residents and dashboard fit together." },
      { heading: "AI-Assisted Engineering", text: "AI-assisted engineering with iterative testing throughout development." },
    ],
    reviewHeadings: ["My Role & Responsibilities", "Development Challenges", "Design & Development Decisions", "Key Learnings"],
    review: {
      role: [
        "Product Concept & Strategy",
        "UI/UX Design",
        "AI-Assisted Development",
        "Interactive 3D World Development",
        "Simulation System Design",
        "AI Integration & Testing",
      ],
      challenges: [
        "Coordinating multiple autonomous AI residents.",
        "Maintaining consistent simulation states and character memories.",
        "Designing interconnected economic and relationship systems.",
        "Managing timeline branching and historical states.",
        "Balancing interactive 3D rendering with simulation performance.",
      ],
      decisions: [
        "Designed an immersive 3D city with a dedicated simulation dashboard.",
        "Created a modular architecture for resident behavior and world systems.",
        "Combined AI-driven interactions with structured simulation logic.",
        "Designed intuitive time controls and timeline exploration.",
        "Prioritized scalability, usability, and performance.",
      ],
      learnings: [
        "Interactive 3D web development.",
        "Autonomous AI character behavior.",
        "Simulation architecture and state management.",
        "Timeline branching and data consistency.",
        "AI model integration and performance optimization.",
      ],
    },
    extraSections: [
      {
        heading: "Project Details",
        items: [
          "Project type: Personal AI Development Project.",
          "Platform: Interactive 3D web application.",
          "Project status: Under Active Development.",
          "Live demo: Coming Soon.",
        ],
      },
      {
        heading: "Project Status",
        items: [
          "CHRONOVILLE is under active development and is not production-ready.",
          "The features above describe the simulation being built. Some may be partially implemented or still in development.",
          "Advanced world controls remain under development.",
        ],
      },
    ],
    logo: { file: "logo.png", alt: "CHRONOVILLE logo: a robot face in a circle surrounded by cyan and purple shapes", backdrop: DARK },
    images: {
      hero: { file: "header.jpg", alt: "CHRONOVILLE showcase: the welcome screen, the 3D city with a resident panel and time controls, and the agents list" },
      wireframes: { file: "wireframes.jpg", alt: "CHRONOVILLE wireframes for the welcome screen, the 3D city view and the agents list" },
      finalDesign: { file: "header.jpg", alt: "CHRONOVILLE showcase: the welcome screen, the 3D city with a resident panel and time controls, and the agents list" },
    },
  },
] as const satisfies readonly UiUxProject[];

/** Every project rendered with the shared case-study template, in index order. */
export const caseStudyProjects: readonly UiUxProject[] = [...uiUxProjects, ...devProjects];

export type CaseStudySlug = (typeof uiUxProjects)[number]["slug"] | (typeof devProjects)[number]["slug"];
