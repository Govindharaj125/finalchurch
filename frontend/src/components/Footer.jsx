import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#222] text-gray-300">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 border-b border-gray-700 px-4 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <img src="/frontend/images/logo-wide-white.png" alt="" className="mb-5 mt-2 h-10" />
          <p>
            CSI St. Mark&rsquo;s Church
            <br />
            # 212, Velachery Main Road,
            <br />
            Selaiyur, Chennai &ndash; 600073.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <i className="fa fa-phone mr-2 text-theme" /> +91 9150611667
            </li>
            <li>
              <i className="fa fa-envelope-o mr-2 text-theme" /> csistmarkchurch@gmail.com
            </li>
          </ul>
        </div>

        <div>
          <h5 className="mb-4 border-b border-gray-700 pb-2 font-semibold text-white">About Us</h5>
          <ul className="space-y-2 text-sm">
            <li><Link to="/historyofcsi" className="hover:text-theme">History of CSI</Link></li>
            <li><Link to="/historyofthechurch" className="hover:text-theme">History of St. Marks Church</Link></li>
            <li><Link to="/pcmembers" className="hover:text-theme">PC Members</Link></li>
            <li><Link to="/pastorsrollcall" className="hover:text-theme">Pastor&rsquo;s Roll Call</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="mb-4 border-b border-gray-700 pb-2 font-semibold text-white">Ministers</h5>
          <ul className="space-y-2 text-sm">
            <li><Link to="/fellowships" className="hover:text-theme">Fellowship</Link></li>
            <li><Link to="/evangelism" className="hover:text-theme">Evangelism</Link></li>
            <li><Link to="/outreachministries" className="hover:text-theme">Outreach Ministries</Link></li>
            <li><Link to="/counselling" className="hover:text-theme">Counselling</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="mb-4 border-b border-gray-700 pb-2 font-semibold text-white">Connect With Us</h5>
          <div className="flex gap-3">
            <a href="https://twitter.com/csistmarkschrch" target="_blank" rel="noreferrer" className="rounded-full bg-gray-700 p-2 hover:bg-theme">
              <i className="fa fa-twitter text-white" />
            </a>
            <a href="https://www.facebook.com/CSIStMarksChurch" target="_blank" rel="noreferrer" className="rounded-full bg-gray-700 p-2 hover:bg-theme">
              <i className="fa fa-facebook text-white" />
            </a>
            <a href="https://www.instagram.com/csistmarkschurch" target="_blank" rel="noreferrer" className="rounded-full bg-gray-700 p-2 hover:bg-theme">
              <i className="fa fa-instagram text-white" />
            </a>
            <a href="https://www.youtube.com/csistmarkschurchselaiyurchennai" target="_blank" rel="noreferrer" className="rounded-full bg-gray-700 p-2 hover:bg-theme">
              <i className="fa fa-youtube-play text-white" />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-[#333] py-5 text-center text-xs text-gray-400">
        Copyright &copy; {new Date().getFullYear()} CSI St. MARK&rsquo;S Church | All Rights Reserved
      </div>
    </footer>
  );
}
