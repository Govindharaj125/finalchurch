import { useEffect, useState } from 'react';
import { apiGet, apiPostJson } from '../lib/api.js';

// Same column list as the backend's MEMBER_FIELDS in api/admin/card-members.php
const FIELDS = [
  'MembershipDt', 'Title', 'Name', 'MemberName', 'NewCardNo', 'Suffix', 'CardNo',
  'Relationship', 'Gender', 'MaritalStatus', 'Status', 'MobNo', 'SecMobNo', 'Landline',
  'DOB', 'DOBday', 'DOBMon', 'DOM', 'DOMDay', 'DOMMon', 'CoupleName',
  'Address', 'Address1', 'Address2', 'Address3', 'Address4', 'PinCode',
  'Qualification', 'Profession', 'Company', 'Email', 'BloodGroup',
];

const blank = Object.fromEntries(FIELDS.map((f) => [f, '']));

export default function CardMembers() {
  const [members, setMembers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  function load() {
    setLoading(true);
    apiGet('/api/admin/card-members')
      .then((data) => setMembers(data.members))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function startEdit(id) {
    const data = await apiGet(`/api/admin/card-members?id=${id}`);
    setForm({ ...blank, ...data.member });
    setEditingId(id);
    setShowForm(true);
  }

  function startCreate() {
    setForm(blank);
    setEditingId(null);
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await apiPostJson('/api/admin/card-members', {
        ...form,
        id: editingId,
        _action: editingId ? 'update' : 'create',
      });
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this member record?')) return;
    await apiPostJson('/api/admin/card-members', { id, _action: 'delete' });
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Card Members</h1>
        <button onClick={startCreate} className="rounded bg-theme px-4 py-2 text-sm text-white">
          + Add Member
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 rounded border bg-white p-4">
          <h2 className="mb-3 font-semibold">{editingId ? 'Edit Member' : 'New Member'}</h2>
          {error && <p className="mb-2 text-sm text-red-600">{error}</p>}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {FIELDS.map((field) => (
              <div key={field}>
                <label className="mb-1 block text-xs font-medium text-gray-600">{field}</label>
                <input
                  value={form[field] ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                  className="w-full rounded border px-2 py-1 text-sm"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button type="submit" className="rounded bg-theme px-4 py-2 text-sm text-white">
              {editingId ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded border px-4 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p>Loading…</p>
      ) : (
        <table className="w-full border-collapse bg-white text-sm shadow-sm">
          <thead>
            <tr className="border-b bg-gray-100 text-left">
              <th className="p-2">Name</th>
              <th className="p-2">Card No</th>
              <th className="p-2">Mobile</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id} className="border-b">
                <td className="p-2">{m.MemberName}</td>
                <td className="p-2">{m.CardNo}</td>
                <td className="p-2">{m.MobNo}</td>
                <td className="p-2">{m.Status}</td>
                <td className="p-2">
                  <button className="mr-2 text-theme hover:underline" onClick={() => startEdit(m.id)}>
                    Edit
                  </button>
                  <button className="text-red-600 hover:underline" onClick={() => handleDelete(m.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="mt-3 text-xs text-gray-400">Showing up to 500 most recent records.</p>
    </div>
  );
}
