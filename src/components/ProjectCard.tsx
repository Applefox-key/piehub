interface ProjectCardProps {
  title: string
  subtitle: string
  description: string
  href: string
  emoji: string
  gradient: string
  border: string
  hoverBorder: string
  tag: string
  tagColor: string
}

export default function ProjectCard({
  title,
  subtitle,
  description,
  href,
  emoji,
  gradient,
  border,
  hoverBorder,
  tag,
  tagColor,
}: ProjectCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col bg-white/80 backdrop-blur-sm rounded-3xl p-6 border-2 ${border} ${hoverBorder} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
    >
      {/* Icon */}
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-3xl mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
        {emoji}
      </div>

      {/* Tag */}
      <span className={`self-start text-xs font-800 px-3 py-1 rounded-full mb-3 ${tagColor}`}>
        {tag}
      </span>

      {/* Text */}
      <div className="flex-1">
        <h2 className="text-xl font-black text-gray-800 mb-1">{title}</h2>
        <p className="text-sm font-bold text-gray-400 mb-3">{subtitle}</p>
        <p className="text-sm text-gray-600 leading-relaxed font-semibold">{description}</p>
      </div>

      {/* Arrow */}
      <div className="mt-5 flex items-center gap-1 text-sm font-bold text-gray-400 group-hover:text-gray-700 transition-colors duration-200">
        Go there
        <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
      </div>
    </a>
  )
}
