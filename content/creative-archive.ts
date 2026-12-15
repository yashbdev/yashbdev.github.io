/**
 * Editable content for the Creative Archive section.
 *
 * Presentation lives in components/creative-archive/*. To change copy, order, colours or
 * links, edit this file only. Project links point at the existing case-study pages and are
 * real; descriptions marked `placeholder: true` are temporary and will be replaced later.
 */

export type ArchiveIcon = "ui-ux" | "graphic" | "video" | "development";

export type ArchiveProject = {
  title: string;
  /** Existing page URL, relative to the site root (same form as the original grid). */
  href: string;
  /** Visible link text. */
  cta: string;
  /** Accessible name, kept identical to the original project links. */
  ariaLabel: string;
};

export type ArchiveCategory = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  /** Category accent colour (any CSS colour). */
  accent: string;
  icon: ArchiveIcon;
  /** Temporary description used by the category view in a later phase. */
  description: string;
  placeholder: boolean;
  projects: ArchiveProject[];
};

export const archiveHeading = {
  /** The id is relied upon by the chatbot's "Explore Yash's Work" action. */
  id: "projects-title",
  lead: "Creative",
  accent: "archive",
};

/** Lettering on the front wall of the box. */
export const archiveBrand = ["Yash Bhardwaj", "Creative Archive"] as const;

export const archiveCategories: ArchiveCategory[] = [
  {
    id: "ui-ux",
    number: "01",
    title: "UI/UX Design",
    subtitle: "Digital Experiences",
    accent: "#00D9FF",
    icon: "ui-ux",
    description: "Placeholder: interface and product design work. Final copy will be added later.",
    placeholder: true,
    projects: [
      { title: "Therapy", href: "projects/therapy/", cta: "Therapy", ariaLabel: "View Case Study: Therapy" },
      { title: "APEX Agency", href: "projects/apex-agency/", cta: "APEX Agency", ariaLabel: "View Case Study: Apex Agency" },
      { title: "FyleMyStyle", href: "projects/fyle-my-style/", cta: "FyleMyStyle", ariaLabel: "View Case Study: Fyle My Style" },
    ],
  },
  {
    id: "graphic",
    number: "02",
    title: "Graphic Design",
    subtitle: "Visual Identity & Branding",
    accent: "#A855F7",
    icon: "graphic",
    description: "Placeholder: logo and brand identity work. Final copy will be added later.",
    placeholder: true,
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
    description: "Placeholder: video editing and motion work. Final copy will be added later.",
    placeholder: true,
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
    description: "Placeholder: design-to-code and AI-assisted development work. Final copy will be added later.",
    placeholder: true,
    projects: [
      { title: "Design & Development", href: "projects/design-development/", cta: "Design & Development", ariaLabel: "View Project: Design & Development Workspace" },
    ],
  },
];
