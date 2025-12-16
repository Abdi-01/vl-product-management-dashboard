import type { InputHTMLAttributes } from "react"

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export default function Input({ label, id, className = "", ...props }: InputProps) {
  return (
    <div>
      {label && (
        <label className="text-sm font-medium text-(--color-text-dark)" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        id={id}
        className={`mt-1 block w-full rounded-full border-(--color-primary)/30 bg-(--color-primary)/10 text-(--color-text-dark) focus:ring-(--color-primary) focus:border-(--color-primary) px-4 py-2 ${className}`}
        {...props}
      />
    </div>
  )
}
