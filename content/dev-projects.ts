/**
 * The AI-Assisted Development case studies (VIONIX, CHRONOVILLE), shown under "Featured
 * Projects" on the AI-Assisted Development category page. They use the same case-study
 * template as the UI/UX projects but are kept out of `uiUxProjects`, which lists the UI/UX
 * category cards.
 *
 * Only facts supplied by the project owner are written here. Anything else reads "To be added."
 */
import { uiUxProjects, type UiUxProject } from "./ui-ux-projects";

const DARK = "#070a0f";

export const devProjects = [
  {
    slug: "vionix",
    name: "VIONIX",
    category: "AI Personal Assistant",
    platform: "Mobile Application",
    cardDescription: "AI-Powered Personal Assistant",
    heroTitle: "Beyond Imagination.",
    overview: "VIONIX is an all-in-one AI-powered personal assistant designed for Android and iOS. It combines conversational intelligence, voice interaction, image generation, visual understanding, document intelligence, and everyday productivity tools into a unified mobile experience.",
    objective: "Building a cross-platform AI assistant within a short development timeline: 4 days of initial development, as a solo project.",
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
    logo: { file: "logo.png", alt: "VIONIX logo: a crescent moon behind a glowing V with the tagline Beyond Imagination", backdrop: DARK },
    images: {
      hero: { file: "header.png", alt: "VIONIX app showcase: AI categories, home screen, chat with an AI-generated image, and a live voice call" },
      wireframes: { file: "wireframes.png", alt: "VIONIX wireframes for the main app screens" },
      finalDesign: { file: "header.png", alt: "VIONIX app showcase: AI categories, home screen, chat with an AI-generated image, and a live voice call" },
    },
  },
  {
    slug: "chronoville",
    name: "CHRONOVILLE",
    category: "AI Life Simulator",
    platform: "Web Application",
    cardDescription: "AI-Powered Life Simulator",
    heroTitle: "AI-Powered Life Simulator.",
    overview: "Project details are being prepared and will be added here.",
    objective: "To be added.",
    features: ["Features to be added."],
    logo: { file: "logo.png", alt: "CHRONOVILLE logo: a robot face in a circle surrounded by cyan and purple shapes", backdrop: DARK },
    images: {},
  },
] as const satisfies readonly UiUxProject[];

/** Every project rendered with the shared case-study template, in index order. */
export const caseStudyProjects: readonly UiUxProject[] = [...uiUxProjects, ...devProjects];

export type CaseStudySlug = (typeof uiUxProjects)[number]["slug"] | (typeof devProjects)[number]["slug"];
