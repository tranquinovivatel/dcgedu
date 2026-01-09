type BadgeProps = {
  label: string
  icon?: React.ReactNode
}

export function AutoContrastBadge({ label, icon }: BadgeProps) {
  return (
    <span
      className="
        fixed top-4 left-4 z-50
        inline-flex items-center gap-2
        px-4 py-2 rounded-full
        bg-white
        text-black
        mix-blend-difference
        text-sm font-medium
        select-none
      "
    >
      {icon && <span>{icon}</span>}
      {label}
    </span>
  )
}
