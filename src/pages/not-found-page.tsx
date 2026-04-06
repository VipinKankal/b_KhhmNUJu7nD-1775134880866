import { Link } from "react-router-dom"

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#fbf8f3] px-4 py-20">
      <div className="mx-auto max-w-2xl border border-black/8 bg-white px-6 py-16 text-center">
        <h2 className="font-serif text-4xl tracking-[-0.03em] text-neutral-900">Page not found</h2>
        <p className="mt-3 text-sm leading-7 text-neutral-500">The page you are looking for does not exist.</p>
        <Link
          to="/"
          className="mt-8 inline-block bg-neutral-900 px-8 py-3 text-[11px] tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
        >
          GO HOME
        </Link>
      </div>
    </div>
  )
}
