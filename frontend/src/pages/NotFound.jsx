import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="mb-4 text-4xl font-semibold text-gray-800">404</h1>
      <p className="mb-6 text-gray-600">Sorry, that page could not be found.</p>
      <Link to="/" className="rounded bg-theme px-5 py-2 text-white">
        Back to Home
      </Link>
    </section>
  );
}
