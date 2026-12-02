import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

export default function ForgotPassword() {
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      const res = await fetch('/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile_number: mobile }),
      });
      const data = await res.json();
      setMessage(data.message || (res.ok ? 'Check your phone for further instructions.' : 'Something went wrong.'));
    } catch {
      setMessage('Could not reach the server.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHero title="Quick Contact" />
      <section className="mx-auto max-w-md px-4 py-14">
        <h2 className="mb-2 text-2xl text-gray-600">Forgot Password</h2>
        <hr className="mb-6" />
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="mobile" className="mb-1 block text-sm font-medium">
              Mobile Number
            </label>
            <input
              id="mobile"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full rounded border px-3 py-2"
            />
          </div>
          {message && <p className="text-sm text-gray-700">{message}</p>}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="rounded bg-gray-800 px-4 py-2 text-sm text-white hover:bg-theme disabled:opacity-50"
            >
              {submitting ? 'Submitting…' : 'Submit'}
            </button>
          </div>
          <div className="pt-2 text-center">
            <Link to="/login" className="text-sm font-semibold text-theme">
              Back to Login
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
