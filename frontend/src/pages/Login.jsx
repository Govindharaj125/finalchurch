import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '', remember: false });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      // See ../../../backend — add an api_login() JSON endpoint to
      // PageController to make this actually authenticate.
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || 'Invalid username or password.');
      } else {
        window.location.href = '/member-profile';
      }
    } catch {
      setError('Could not reach the server.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHero title="Quick Contact" />
      <section className="mx-auto max-w-md px-4 py-14">
        <h2 className="mb-2 text-2xl text-gray-600">Login</h2>
        <hr className="mb-6" />
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="mb-1 block text-sm font-medium">
              Username/Mobile Number
            </label>
            <input
              id="username"
              name="username"
              required
              value={form.username}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} />
              Remember me
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="rounded bg-gray-800 px-4 py-2 text-sm text-white hover:bg-theme disabled:opacity-50"
            >
              {submitting ? 'Logging in…' : 'Login'}
            </button>
          </div>
          <div className="pt-2 text-center">
            <Link to="/forgot-password" className="text-sm font-semibold text-theme">
              Forgot Your Password?
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
