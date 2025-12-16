import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-6xl font-black text-(--color-text-dark) mb-4">404</h1>
      <p className="text-xl text-(--color-text-light) mb-8">Page not found</p>
      <Link
        to="/"
        className="px-6 py-3 bg-(--color-primary) text-(--color-text-dark) rounded-full font-bold hover:bg-(--color-primary-dark) transition-colors"
      >
        Go Home
      </Link>
    </div>
  )
}
