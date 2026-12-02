import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { apiGet, apiPostJson } from '../lib/api.js';

const EDITABLE_FIELDS = [
  'Email', 'MobNo', 'SecMobNo', 'Landline',
  'Address', 'Address1', 'Address2', 'Address3', 'Address4', 'PinCode',
  'Qualification', 'Profession', 'Company',
];

const READ_ONLY_FIELDS = ['MemberName', 'CardNo', 'Relationship', 'Status', 'DOB', 'DOM'];

export default function MemberProfile() {
  const [member, setMember] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    apiGet('/api/member/profile')
      .then((data) => {
        setMember(data.member);
        setForm(Object.fromEntries(EDITABLE_FIELDS.map((f) => [f, data.member?.[f] ?? ''])));
      })
      .catch(() => navigate('/login'));
  }, [navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await apiPostJson('/api/member/profile', form);
      setMessage('Profile updated successfully.');
    } catch (err) {
      setError(err.message);
    }
  }

  if (!member) {
    return <div className="p-10 text-center text-gray-500">Loading…</div>;
  }

  return (
    <div>
      <PageHero title="My Profile" />
      <section className="mx-auto max-w-2xl px-4 py-14">
        <div className="mb-8 rounded border bg-gray-50 p-4">
          {READ_ONLY_FIELDS.map((f) => (
            <p key={f} className="text-sm">
              <span className="font-semibold">{f}:</span> {member[f] ?? '—'}
            </p>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <h2 className="mb-2 text-lg font-semibold">Edit Contact Details</h2>
          {EDITABLE_FIELDS.map((field) => (
            <div key={field}>
              <label className="mb-1 block text-sm font-medium">{field}</label>
              <input
                value={form[field] ?? ''}
                onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                className="w-full rounded border px-3 py-2"
              />
            </div>
          ))}
          {error && <p className="text-sm text-red-600">{error}</p>}
          {message && <p className="text-sm text-green-600">{message}</p>}
          <button type="submit" className="rounded bg-theme px-4 py-2 text-white">
            Save Changes
          </button>
        </form>
      </section>
    </div>
  );
}
