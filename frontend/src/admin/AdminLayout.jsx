import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { apiGet, apiPostJson } from '../lib/api.js';

const navItems = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/banners', label: 'Banners' },
  { to: '/admin/events', label: 'Events' },
  { to: '/admin/quotes', label: 'Quotes' },
  { to: '/admin/card-members', label: 'Card Members' },
];

export default function AdminLayout() {
  const [status, setStatus] = useState('checking'); // checking | ok | out
  const navigate = useNavigate();

  useEffect(() => {
    apiGet('/api/admin/me')
      .then((data) => setStatus(data.loggedIn ? 'ok' : 'out'))
      .catch(() => setStatus('out'));
  }, []);

  useEffect(() => {
    if (status === 'out') navigate('/admin/login');
  }, [status, navigate]);

  async function handleLogout() {
    await apiPostJson('/api/admin/logout', {});
    navigate('/admin/login');
  }

  if (status !== 'ok') {
    return <div className="p-10 text-center text-gray-500">Checking session…</div>;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 bg-gray-900 text-gray-200">
        <div className="border-b border-gray-700 p-4 font-semibold text-white">Admin Panel</div>
        <nav className="flex flex-col py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-4 py-2 text-sm hover:bg-gray-800 ${isActive ? 'bg-gray-800 text-white' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="mt-4 px-4 py-2 text-left text-sm text-red-400 hover:bg-gray-800"
          >
            Logout
          </button>
        </nav>
      </aside>
      <main className="flex-1 bg-gray-50 p-6">
        <Outlet />
      </main>
    </div>
  );
}
