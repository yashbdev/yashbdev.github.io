/**
 * Editable content for the Creative Archive section.
 *
 * Presentation lives in components/creative-archive/*. To change copy, order, colours or
 * links, edit this file only. Project links point at the existing case-study pages and are
 * real; descriptions marked `placeholder: true` are temporary and will be replaced later.
 */

import { devProjects } from "./dev-projects";
import { projectAsset, uiUxProjects } from "./ui-ux-projects";

export type ArchiveIcon = "ui-ux" | "graphic" | "video" | "development";

export type ArchiveProject = {
  title: string;
  /** Existing page URL, relative to the site root (same form as the original grid). */
  href: string;
  /** Visible link text. */
  cta: string;
  /** Accessible name, kept identical to the original project links. */
  ariaLabel: string;
  /** Short line under the name on the category page. */
  summary?: string;
  /** Shown on the card instead of the placeholder preview. `src` is relative to the site root. */
  logo?: { src: string; alt: string; backdrop: string };
  /** Small line naming the platform, shown on featured-project cards. */
  platform?: string;
};

/** A single-image page layout, used instead of the project cards. */
export type ArchiveShowcase = {
  /** `src` and `href` are relative to the site root. The image links to the project page. */
  image: { src: string; alt: string; width: number; height: number; href: string; linkLabel: string };
  /**
   * Optional video in place of the linked picture, with the picture as its poster. Put a 16:9
   * .mp4 in assets/, `git add` it and give its path here. The picture's link goes away then.
   */
  video?: string;
  /** Cards shown under the picture, before the text sections. */
  featured?: { title: string; projects: ArchiveProject[] };
  sections: { title: string; text?: string; items?: string[] }[];
};

export type ArchiveCategory = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  /** Category accent colour (any CSS colour). */
  accent: string;
  icon: ArchiveIcon;
  /** Short line shown on the card under the heading (editable dummy copy). */
  blurb: string;
  /** Focus areas listed in the category view (editable dummy copy). */
  focus: string[];
  /** Introduction shown in the category view. */
  description: string;
  placeholder: boolean;
  projects: ArchiveProject[];
  showcase?: ArchiveShowcase;
};

export const archiveHeading = {
  /** The id is relied upon by the chatbot's "Explore Yash's Work" action. */
  id: "projects-title",
  lead: "Creative",
  accent: "archive",
};

/** Lettering on the front wall of the box. */
export const archiveBrand = ["Yash Bhardwaj", "Creative Archive"] as const;

/** Card order on the UI/UX Design page, by project folder name. Unlisted projects go last. */
const uiUxOrder = [
  "verde-springs", "helpella", "motopacker", "free420", "therapy",
  "apex-agency", "fyle-my-style", "questboard", "macro-tech-titan",
];

function inUiUxOrder(projects: ArchiveProject[]) {
  const rank = ({ href }: ArchiveProject) => {
    const at = uiUxOrder.indexOf(href.split("/")[1]);
    return at < 0 ? uiUxOrder.length : at;
  };
  return projects.sort((a, b) => rank(a) - rank(b));
}

export const archiveCategories: ArchiveCategory[] = [
  {
    id: "ui-ux",
    number: "01",
    title: "UI/UX Design",
    subtitle: "Digital Experiences",
    accent: "#00D9FF",
    icon: "ui-ux",
    blurb: "Interfaces and product flows shaped around real people.",
    focus: ["Interface design", "Experience design", "Product flows"],
    description: "Mobile apps, web platforms, and digital product experiences designed around clarity and usability.",
    placeholder: false,
    projects: inUiUxOrder([
      { title: "Therapy", href: "projects/therapy/", cta: "Therapy", summary: "Awaken your body, calm your mind.", ariaLabel: "View Case Study: Therapy", logo: { src: "assets/therapy-logo.png", alt: "THERAPY logo", backdrop: "#070a0f" } },
      { title: "APEX Agency", href: "projects/apex-agency/", cta: "APEX Agency", summary: "Building systems and leaders that outlast us.", ariaLabel: "View Case Study: Apex Agency", logo: { src: "assets/apex-logo.png", alt: "APEX Agency logo", backdrop: "#070a0f" } },
      { title: "FyleMyStyle", href: "projects/fyle-my-style/", cta: "FyleMyStyle", summary: "Style Your World.", ariaLabel: "View Case Study: Fyle My Style", logo: { src: "assets/fylemystyle-logo.png", alt: "FyleMyStyle logo", backdrop: "#070a0f" } },
      ...uiUxProjects.map((project) => ({
        title: project.name,
        href: `projects/${project.slug}/`,
        cta: project.name,
        ariaLabel: `View Case Study: ${project.name}`,
        summary: project.cardDescription,
        logo: { src: projectAsset(project.slug, project.logo.file), alt: project.logo.alt, backdrop: project.logo.backdrop },
      })),
    ]),
  },
  {
    id: "graphic",
    number: "02",
    title: "Graphic Design",
    subtitle: "Visual Identity & Branding",
    accent: "#A855F7",
    icon: "graphic",
    blurb: "Identity systems, logos and visuals with a clear voice.",
    focus: ["Logo systems", "Brand identity", "Campaign visuals"],
    showcase: {
      image: {
        src: "assets/graphic-design-showcase.jpg",
        alt: "Pencil logo sketches for STYLISTIC, TravelMedVault, PrimePet Looks and TROPHY QR",
        width: 1672,
        height: 941,
        href: "projects/logo-design/",
        linkLabel: "View Project: Logo & Brand Identity",
      },
      sections: [
        { title: "About My Work", text: "I create clean, impactful and visually engaging designs that combine creativity with clear communication." },
        { title: "What I Design", items: ["Logo Design & Branding", "Social Media Creatives", "Marketing & Promotional Graphics", "Visual Identity Design"] },
        { title: "My Design Approach", text: "I focus on simplicity, visual balance, typography and brand consistency to create designs that are both engaging and purposeful." },
        { title: "Tools I Use", items: ["Adobe Photoshop", "Adobe Illustrator", "Figma"] },
      ],
    },
    description: "Creating meaningful visuals that communicate ideas and strengthen brand identity.",
    placeholder: false,
    projects: [
      { title: "Logo Design & Branding", href: "projects/logo-design/", cta: "Logo Design & Branding", ariaLabel: "View Project: Logo & Brand Identity" },
    ],
  },
  {
    id: "video",
    number: "03",
    title: "Video Editing",
    subtitle: "Motion & Storytelling",
    accent: "#FFB547",
    icon: "video",
    blurb: "Edits and motion that carry a story from start to finish.",
    focus: ["Editing and pacing", "Motion graphics", "Colour and sound"],
    showcase: {
      image: {
        src: "assets/video-editing-showcase.jpg",
        alt: "Video editing workstation with Premiere Pro and After Effects on two monitors, headphones, keyboard and mouse",
        width: 1672,
        height: 941,
        href: "projects/video-editing/",
        linkLabel: "View Project: Video Editing & Motion Graphics",
      },
      sections: [
        { title: "About My Work", text: "I create engaging video content by combining creative storytelling, smooth transitions, motion graphics and precise editing." },
        { title: "What I Edit", items: ["Social Media Reels & Shorts", "Promotional Videos", "Motion Graphics", "Educational Videos", "AI-Generated Video Content"] },
        { title: "My Editing Approach", text: "I focus on storytelling, pacing, visual consistency, sound design and attention to detail to create engaging video experiences." },
        { title: "Tools I Use", items: ["Adobe Premiere Pro", "Adobe After Effects", "Adobe Media Encoder"] },
      ],
    },
    description: "Transforming raw footage into engaging visual stories through creative editing and motion.",
    placeholder: false,
    projects: [
      { title: "Video Editing", href: "projects/video-editing/", cta: "Video Editing", ariaLabel: "View Project: Video Editing & Motion Graphics" },
    ],
  },
  {
    id: "development",
    number: "04",
    title: "AI-Assisted Development",
    subtitle: "Design Meets Technology",
    accent: "#2DD4A0",
    icon: "development",
    blurb: "Designs turned into working products with AI assistance.",
    focus: ["Design to code", "Prototyping", "Web builds"],
    showcase: {
      image: {
        src: "assets/ai-development-showcase.jpg",
        alt: "Development workstation with a code editor and AI assistant on one monitor and a portfolio website preview on the other",
        width: 1672,
        height: 941,
        href: "projects/design-development/",
        linkLabel: "View Project: Design & Development Workspace",
      },
      featured: {
        title: "Featured Projects",
        projects: devProjects.map((project) => ({
          title: project.name,
          href: `projects/${project.slug}/`,
          cta: project.name,
          ariaLabel: `View Case Study: ${project.name}`,
          summary: project.cardDescription,
          platform: project.platform,
          logo: { src: projectAsset(project.slug, project.logo.file), alt: project.logo.alt, backdrop: project.logo.backdrop },
        })),
      },
      sections: [
        { title: "About My Work", text: "I combine UI/UX design with AI-assisted development to transform design concepts into interactive, functional digital experiences." },
        { title: "What I Build", items: ["Responsive Websites", "Interactive Web Experiences", "AI-Powered Chatbot Integrations", "Functional Prototypes", "Creative Portfolio Websites"] },
        { title: "My Development Approach", text: "I follow a design-first approach, using AI-assisted coding, iterative refinement and testing to bring creative concepts to life." },
        { title: "Tools & Technologies", items: ["Claude Code", "OpenAI Codex", "Google Antigravity", "Next.js", "React", "TypeScript", "GitHub", "Figma"] },
      ],
    },
    description: "Turning creative ideas into functional digital experiences through AI-assisted development.",
    placeholder: false,
    projects: [
      { title: "Design & Development", href: "projects/design-development/", cta: "Design & Development", ariaLabel: "View Project: Design & Development Workspace" },
    ],
  },
];
