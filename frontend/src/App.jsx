import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/Home.jsx';
import HistoryOfCsi from './pages/HistoryOfCsi.jsx';
import HistoryOfTheChurch from './pages/HistoryOfTheChurch.jsx';
import PcMembers from './pages/PcMembers.jsx';
import Coordinators from './pages/Coordinators.jsx';
import SecretaryTreasurerRollCall from './pages/SecretaryTreasurerRollCall.jsx';
import PastorsRollCall from './pages/PastorsRollCall.jsx';
import Fellowships from './pages/Fellowships.jsx';
import Evangelism from './pages/Evangelism.jsx';
import OutreachMinistries from './pages/OutreachMinistries.jsx';
import Counselling from './pages/Counselling.jsx';
import ContactUs from './pages/ContactUs.jsx';
import Login from './pages/Login.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import MemberProfile from './pages/MemberProfile.jsx';
import NotFound from './pages/NotFound.jsx';

import AdminLogin from './admin/AdminLogin.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import Dashboard from './admin/Dashboard.jsx';
import Banners from './admin/Banners.jsx';
import Events from './admin/Events.jsx';
import Quotes from './admin/Quotes.jsx';
import CardMembers from './admin/CardMembers.jsx';

// The public site layout (navbar + footer around every public page).
function PublicLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Admin panel — its own layout, no public navbar/footer */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="banners" element={<Banners />} />
        <Route path="events" element={<Events />} />
        <Route path="quotes" element={<Quotes />} />
        <Route path="card-members" element={<CardMembers />} />
      </Route>

      {/* Public site — same URL paths as the old CodeIgniter routes */}
      <Route path="/*" element={
        <PublicLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/index" element={<Home />} />
            <Route path="/historyofcsi" element={<HistoryOfCsi />} />
            <Route path="/historyofthechurch" element={<HistoryOfTheChurch />} />
            <Route path="/pcmembers" element={<PcMembers />} />
            <Route path="/coordinators" element={<Coordinators />} />
            <Route path="/secretarytreasurerrollcall" element={<SecretaryTreasurerRollCall />} />
            <Route path="/pastorsrollcall" element={<PastorsRollCall />} />
            <Route path="/fellowships" element={<Fellowships />} />
            <Route path="/evangelism" element={<Evangelism />} />
            <Route path="/outreachministries" element={<OutreachMinistries />} />
            <Route path="/counselling" element={<Counselling />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/member-profile" element={<MemberProfile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PublicLayout>
      } />
    </Routes>
  );
}
