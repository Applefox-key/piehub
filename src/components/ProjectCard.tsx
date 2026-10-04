import type { ReactNode } from "react";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string;
  href: string;
  aboutHref: string;
  icon: ReactNode;
  iconBg: string;
  tag: string;
  tagColor: string;
  chips: string[];
  chipColor: string;
  btnBg: string;
  blobBg: string;
  cardBg: string;
  border: string;
}

export default function ProjectCard({
  title,
  subtitle,
  description,
  href,
  aboutHref,
  icon,
  iconBg,
  tag,
  tagColor,
  chips,
  chipColor,
  btnBg,
  blobBg,
  cardBg,
  border,
}: ProjectCardProps) {
  return (
    <div
      className={`group relative flex flex-col ${cardBg} rounded-3xl p-6 border ${border} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden`}>
      {/* Decorative blob top-right */}
      <a
        href={aboutHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`absolute top-0 right-0 w-32 h-32 ${blobBg} text-black rounded-full opacity-40 translate-x-10 -translate-y-10 text-gray-400 hover:opacity-80 hover:text-gray-700 hover:cursor-pointer transition-colors duration-200`}>
        <span className="absolute bottom-8 left-4 z-10 flex items-center gap-1 text-xs font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-200">
          learn more <span className="text-[10px]">↗</span>
        </span>
      </a>

      {/* Learn more link — top right */}
      {/* <a
        href={aboutHref}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-4 right-2 z-10 flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-gray-700 transition-colors duration-200">
        Learn more
        <span className="text-[10px]">↗</span>
      </a> */}

      {/* Icon */}
      <div
        className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300"
        style={{ backgroundColor: iconBg }}>
        {icon}
      </div>

      {/* Tag */}
      <span className={`self-start text-xs font-bold px-3 py-1 rounded-full mb-3 ${tagColor}`}>{tag}</span>

      {/* Title */}
      <h2 className="text-xl font-black text-gray-800 mb-1">{title}</h2>

      {/* Subtitle (optional) */}
      {subtitle && <p className="text-sm font-semibold text-gray-400 mb-2">{subtitle}</p>}

      {/* Description */}
      <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{description}</p>

      {/* Feature chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {chips.map((chip) => (
          <span key={chip} className={`text-xs font-semibold px-3 py-1 rounded-full ${chipColor}`}>
            {chip}
          </span>
        ))}
      </div>

      {/* Button */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-white font-bold text-sm ${btnBg} transition-all duration-200`}>
        Open project
        <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
      </a>
    </div>
  );
}
