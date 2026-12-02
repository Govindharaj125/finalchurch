import { useEffect, useState } from 'react';
import { apiGet, apiPostJson } from '../lib/api.js';

const blank = { id: null, Name: '', Description: '', Type: '', Link: '', Date: '' };

export default function Events() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    apiGet('/api/admin/events')
      .then((data) => setEvents(data.events))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await apiPostJson('/api/admin/events', { ...form, _action: form.id ? 'update' : 'create' });
      setForm(blank);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this event?')) return;
    await apiPostJson('/api/admin/events', { id, _action: 'delete' });
    load();
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">Events</h1>

      <form onSubmit={handleSubmit} className="mb-8 max-w-lg space-y-3 rounded border bg-white p-4">
        <h2 className="font-semibold">{form.id ? 'Edit Event' : 'Add Event'}</h2>
        <input
          placeholder="Name"
          value={form.Name}
          onChange={(e) => setForm((f) => ({ ...f, Name: e.target.value }))}
          className="w-full rounded border px-3 py-2"
        />
        <textarea
          placeholder="Description"
          value={form.Description}
          onChange={(e) => setForm((f) => ({ ...f, Description: e.target.value }))}
          className="w-full rounded border px-3 py-2"
        />
        <input
          placeholder="Type"
          value={form.Type}
          onChange={(e) => setForm((f) => ({ ...f, Type: e.target.value }))}
          className="w-full rounded border px-3 py-2"
        />
        <input
          placeholder="Link"
          value={form.Link}
          onChange={(e) => setForm((f) => ({ ...f, Link: e.target.value }))}
          className="w-full rounded border px-3 py-2"
        />
        <input
          type="date"
          value={form.Date}
          onChange={(e) => setForm((f) => ({ ...f, Date: e.target.value }))}
          className="w-full rounded border px-3 py-2"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-theme px-4 py-2 text-white">
            {form.id ? 'Update' : 'Add'}
          </button>
          {form.id && (
            <button type="button" onClick={() => setForm(blank)} className="rounded border px-4 py-2">
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <table className="w-full border-collapse bg-white text-sm shadow-sm">
          <thead>
            <tr className="border-b bg-gray-100 text-left">
              <th className="p-2">Name</th>
              <th className="p-2">Type</th>
              <th className="p-2">Date</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => (
              <tr key={ev.id} className="border-b">
                <td className="p-2">{ev.Name}</td>
                <td className="p-2">{ev.Type}</td>
                <td className="p-2">{ev.Date}</td>
                <td className="p-2">
                  <button className="mr-2 text-theme hover:underline" onClick={() => setForm(ev)}>
                    Edit
                  </button>
                  <button className="text-red-600 hover:underline" onClick={() => handleDelete(ev.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
