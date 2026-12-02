import { useEffect, useState } from 'react';
import { apiGet, apiPostForm } from '../lib/api.js';

const blank = { id: null, Name: '', Description: '', Status: 'Active' };

export default function Banners() {
  const [banners, setBanners] = useState([]);
  const [form, setForm] = useState(blank);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    apiGet('/api/admin/banners')
      .then((data) => setBanners(data.banners))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const fd = new FormData();
    fd.append('_action', form.id ? 'update' : 'create');
    if (form.id) fd.append('id', form.id);
    fd.append('Name', form.Name);
    fd.append('Description', form.Description);
    fd.append('Status', form.Status);
    if (file) fd.append('image', file);

    try {
      await apiPostForm('/api/admin/banners', fd);
      setForm(blank);
      setFile(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this banner?')) return;
    const fd = new FormData();
    fd.append('_action', 'delete');
    fd.append('id', id);
    await apiPostForm('/api/admin/banners', fd);
    load();
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">Banners</h1>

      <form onSubmit={handleSubmit} className="mb-8 max-w-lg space-y-3 rounded border bg-white p-4">
        <h2 className="font-semibold">{form.id ? 'Edit Banner' : 'Add Banner'}</h2>
        <input
          placeholder="Name"
          value={form.Name}
          onChange={(e) => setForm((f) => ({ ...f, Name: e.target.value }))}
          className="w-full rounded border px-3 py-2"
        />
        <input
          placeholder="Description"
          value={form.Description}
          onChange={(e) => setForm((f) => ({ ...f, Description: e.target.value }))}
          className="w-full rounded border px-3 py-2"
        />
        <select
          value={form.Status}
          onChange={(e) => setForm((f) => ({ ...f, Status: e.target.value }))}
          className="w-full rounded border px-3 py-2"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button type="submit" className="rounded bg-theme px-4 py-2 text-white">
            {form.id ? 'Update' : 'Add'}
          </button>
          {form.id && (
            <button
              type="button"
              onClick={() => { setForm(blank); setFile(null); }}
              className="rounded border px-4 py-2"
            >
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
              <th className="p-2">Image</th>
              <th className="p-2">Name</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {banners.map((b) => (
              <tr key={b.id} className="border-b">
                <td className="p-2">
                  {b.imageUrl && <img src={b.imageUrl} alt="" className="h-12 w-20 object-cover" />}
                </td>
                <td className="p-2">{b.Name}</td>
                <td className="p-2">{b.Status}</td>
                <td className="p-2">
                  <button
                    className="mr-2 text-theme hover:underline"
                    onClick={() => setForm({ id: b.id, Name: b.Name, Description: b.Description, Status: b.Status })}
                  >
                    Edit
                  </button>
                  <button className="text-red-600 hover:underline" onClick={() => handleDelete(b.id)}>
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
