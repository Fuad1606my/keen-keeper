import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="text-7xl font-extrabold text-keeper">404</h1>
      <h2 className="mt-4 text-3xl font-bold text-ink">Page not found</h2>
      <p className="mt-3 text-muted">Sorry, the page you are looking for does not exist. Go back to your friends list and keep your relationships organized.</p>
      <Link to="/" className="mt-8 inline-block rounded bg-keeper px-6 py-3 font-semibold text-white">Back to Home</Link>
    </main>
  )
}
