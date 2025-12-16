import type { SelectHTMLAttributes, ReactNode } from "react"

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  children: ReactNode
}

export default function Select({ label, id, children, className = "", ...props }: SelectProps) {
  return (
    <div>
      {label && (
        <label className="text-sm font-medium text-(--color-text-dark)" htmlFor={id}>
          {label}
        </label>
      )}
      <select
        id={id}
        className={`mt-1 block w-full rounded-full border-(--color-primary)/30 bg-(--color-primary)/10 text-(--color-text-dark) focus:ring-(--color-primary) focus:border-(--color-primary) px-4 py-2 ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}
