import { ReactNode } from 'react';

interface ExperienceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function ExperienceCard({
  icon,
  title,
  description,
}: ExperienceCardProps) {
  return (
    <article className="rounded-lg bg-sand-50 p-8 text-center transition-all duration-250 hover:-translate-y-1 hover:shadow-md">
      {/* Icon */}
      <div className="mx-auto flex h-12 w-12 items-center justify-center text-sand-400">
        {icon}
      </div>

      {/* Title */}
      <h3 className="mt-4 font-display text-xl font-semibold text-linden-800">
        {title}
      </h3>

      {/* Description */}
      <p className="mx-auto mt-3 max-w-[280px] text-base text-linden-500">
        {description}
      </p>
    </article>
  );
}

// Icon Components for Experiences
export function WineGlassIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 6h24l-4 18c-1 4-5 6-8 6s-7-2-8-6L12 6z" />
      <path d="M24 30v12" />
      <path d="M16 42h16" />
      <path d="M12 14h24" />
    </svg>
  );
}

export function FrameIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="6" y="8" width="36" height="28" rx="2" />
      <rect x="10" y="12" width="28" height="20" />
      <path d="M10 32l8-8 6 6 8-8 6 6" />
    </svg>
  );
}

export function UtensilsIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 6v36" />
      <path d="M10 6v10c0 4 4 6 4 6s4-2 4-6V6" />
      <path d="M34 6v14c0 2-2 4-4 4h-2v18" />
      <path d="M28 6v8c0 3 3 6 6 6s6-3 6-6V6" />
    </svg>
  );
}
