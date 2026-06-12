interface FloatingShapeProps {
  label: string
  className?: string
}

export default function FloatingShape({ label, className = '' }: FloatingShapeProps) {
  return (
    <span
      className={`absolute select-none pointer-events-none opacity-60 ${className}`}
      aria-hidden="true"
    >
      {label}
    </span>
  )
}
