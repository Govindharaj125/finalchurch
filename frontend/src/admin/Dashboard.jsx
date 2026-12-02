import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">Dashboard</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        <Link to="/admin/banners" className="rounded border bg-white p-6 shadow-sm hover:shadow">
          <div className="text-lg font-semibold">Banners</div>
          <div className="text-sm text-gray-500">Home page slider images</div>
        </Link>
        <Link to="/admin/events" className="rounded border bg-white p-6 shadow-sm hover:shadow">
          <div className="text-lg font-semibold">Events</div>
          <div className="text-sm text-gray-500">Church events</div>
        </Link>
        <Link to="/admin/quotes" className="rounded border bg-white p-6 shadow-sm hover:shadow">
          <div className="text-lg font-semibold">Quotes</div>
          <div className="text-sm text-gray-500">Word of the day, by date</div>
        </Link>
        <Link to="/admin/card-members" className="rounded border bg-white p-6 shadow-sm hover:shadow">
          <div className="text-lg font-semibold">Card Members</div>
          <div className="text-sm text-gray-500">Church member records</div>
        </Link>
      </div>
    </div>
  );
}
