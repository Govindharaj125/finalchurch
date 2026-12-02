import { useEffect, useState } from 'react';
import { apiGet, apiPostJson } from '../lib/api.js';

export default function Quotes() {
  const [quotes, setQuotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const perPage = 20;

  useEffect(() => {
    apiGet('/api/admin/quotes')
      .then((data) => setQuotes(data.quotes))
      .finally(() => setLoading(false));
  }, []);

  function startEdit(q) {
    setEditingId(q.id);
    setDraft(q.Quote);
  }

  async function save(id) {
    await apiPostJson('/api/admin/quotes', { id, Quote: draft });
    setQuotes((qs) => qs.map((q) => (q.id === id ? { ...q, Quote: draft } : q)));
    setEditingId(null);
  }

  const paged = quotes.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(quotes.length / perPage) || 1;

  return (
    <div>
      <h1 className="mb-2 text-2xl font-semibold text-gray-800">Quotes</h1>
      <p className="mb-6 text-sm text-gray-500">
        One quote per day of the year (id = day-of-year) — same as the original admin panel.
        Only editing is supported, no add/delete.
      </p>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <>
          <table className="w-full border-collapse bg-white text-sm shadow-sm">
            <thead>
              <tr className="border-b bg-gray-100 text-left">
                <th className="w-16 p-2">Day #</th>
                <th className="p-2">Quote</th>
                <th className="w-32 p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((q) => (
                <tr key={q.id} className="border-b align-top">
                  <td className="p-2">{q.id}</td>
                  <td className="p-2">
                    {editingId === q.id ? (
                      <textarea
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        className="w-full rounded border px-2 py-1"
                      />
                    ) : (
                      q.Quote
                    )}
                  </td>
                  <td className="p-2">
                    {editingId === q.id ? (
                      <>
                        <button className="mr-2 text-theme hover:underline" onClick={() => save(q.id)}>
                          Save
                        </button>
                        <button className="text-gray-500 hover:underline" onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button className="text-theme hover:underline" onClick={() => startEdit(q)}>
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 flex items-center gap-3 text-sm">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded border px-3 py-1 disabled:opacity-40"
            >
              Previous
            </button>
            <span>Page {page} of {totalPages}</span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded border px-3 py-1 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
