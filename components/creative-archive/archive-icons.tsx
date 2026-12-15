import type { ArchiveIcon } from "../../content/creative-archive";

const paths: Record<ArchiveIcon, React.ReactNode> = {
  // Interface frame with a cursor
  "ui-ux": (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M3 8.5h18" />
      <path d="M13 13l5 2-2 .8-.8 2z" />
    </>
  ),
  // Pen nib on a bezier path
  graphic: (
    <>
      <path d="M12 3l5 8-5 3-5-3z" />
      <path d="M12 14v4" />
      <circle cx="12" cy="20" r="1" />
    </>
  ),
  // Frame with a play triangle
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9.5v5l4.5-2.5z" />
    </>
  ),
  // Code brackets with a spark
  development: (
    <>
      <path d="M8 8l-4 4 4 4" />
      <path d="M16 8l4 4-4 4" />
      <path d="M12.5 6l-1 12" />
    </>
  ),
};

export function ArchiveIconSvg({ icon }: { icon: ArchiveIcon }) {
  return (
    <svg className="ca-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[icon]}
    </svg>
  );
}
