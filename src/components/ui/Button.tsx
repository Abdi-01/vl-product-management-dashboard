import type { ButtonHTMLAttributes, ReactNode } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: "primary" | "secondary" | "icon"
  fullWidth?: boolean
}

export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses = "flex items-center justify-center cursor-pointer transition-colors"

  const variantClasses = {
    primary:
      "py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold text-(--color-text-dark) bg-(--color-primary) hover:bg-(--color-primary-dark)",
    secondary:
      "py-2 px-4 rounded-full bg-(--color-primary)/20 text-(--color-text-dark) text-sm font-medium hover:bg-(--color-primary)/30",
    icon: "rounded-full size-8 bg-(--color-primary)/20 text-(--color-text-dark) hover:bg-(--color-primary)/30",
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
