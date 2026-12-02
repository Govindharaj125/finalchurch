import { useState } from 'react';
import { Link } from 'react-router-dom';

const aboutUsLinks = [
  { to: '/historyofcsi', label: 'History of CSI' },
  { to: '/historyofthechurch', label: 'History of the Church' },
  { to: '/pcmembers', label: 'PC Members' },
  { to: '/coordinators', label: 'Coordinators' },
  { to: '/pastorsrollcall', label: "Pastor's Roll Call" },
  { to: '/secretarytreasurerrollcall', label: 'Secretary & Treasurer Roll Call' },
];

const ministriesLinks = [
  { to: '/fellowships', label: 'Fellowships' },
  { to: '/evangelism', label: 'Evangelism' },
  { to: '/outreachministries', label: 'Outreach Ministries' },
  { to: '/counselling', label: 'Counselling' },
];

function Dropdown({ label, links }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 px-4 py-6 font-medium text-gray-700 hover:text-theme">
        {label}
        <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
          <path d="M5.5 7.5l4.5 4.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 w-64 rounded-b bg-white py-2 shadow-lg">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-theme"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
        <Link to="/" className="py-3">
          <img src="/frontend/images/logo-wide.png" alt="CSI St Mark's Church" className="h-12" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center md:flex">
          <Link to="/" className="px-4 py-6 font-medium text-gray-700 hover:text-theme">
            Home
          </Link>
          <Dropdown label="About Us" links={aboutUsLinks} />
          <Dropdown label="Ministries" links={ministriesLinks} />
          <Link to="/contactus" className="px-4 py-6 font-medium text-gray-700 hover:text-theme">
            Contact Us
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="p-3 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="flex flex-col border-t bg-white md:hidden">
          <Link to="/" className="border-b px-4 py-3" onClick={() => setMobileOpen(false)}>
            Home
          </Link>
          <div className="border-b px-4 py-3 font-semibold text-gray-500">About Us</div>
          {aboutUsLinks.map((l) => (
            <Link key={l.to} to={l.to} className="border-b px-8 py-2" onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="border-b px-4 py-3 font-semibold text-gray-500">Ministries</div>
          {ministriesLinks.map((l) => (
            <Link key={l.to} to={l.to} className="border-b px-8 py-2" onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/contactus" className="px-4 py-3" onClick={() => setMobileOpen(false)}>
            Contact Us
          </Link>
        </nav>
      )}
    </header>
  );
}
