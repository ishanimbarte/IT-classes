import { Link } from "react-router-dom";
import logo from "../assets/graduation.png";

export default function Footer() {
  return (
    <footer className="bg-blue-50 text-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src={logo}
                alt="Scholartude"
                className="h-10 w-10 rounded-full"
              />
              <span className="text-xl font-semibold text-black">
                Scholartude
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Scholartude WebEducation empowers students with industry-ready
              skills through expert-led online and offline learning.
            </p>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-black font-semibold mb-4">Courses</h4>
            <ul className="space-y-2 text-sm">
              <Link to="/online-courses">
                <li className="hover:text-white transition cursor-pointer">Online Courses</li>
              </Link>
              <Link to="/offline-courses">
                <li className="hover:text-white transition cursor-pointer">Offline Courses</li>
              </Link>
              <Link to="/it-courses">
                <li className="hover:text-white transition cursor-pointer">IT Courses</li>
              </Link>
              <Link to="/exams">
                <li className="hover:text-white transition cursor-pointer">Exams</li>
              </Link>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-black font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <Link to="/about">
                <li className="hover:text-white transition cursor-pointer">About Us</li>
              </Link>
              <Link to="/whychooseus">
                <li className="hover:text-white transition cursor-pointer">Why Choose Us</li>
              </Link>
              <Link to="/gallery">
                <li className="hover:text-white transition cursor-pointer">Gallery</li>
              </Link>
              <Link to="/careers">
                <li className="hover:text-white transition cursor-pointer">Careers</li>
              </Link>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-black font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>📍 India</li>
              <li>📞 +91 90000 00000</li>
              <li>✉️ info@scholartude.com</li>
            </ul>
            <div className="flex gap-4 mt-4 text-lg">
              <span className="cursor-pointer hover:text-white">🌐</span>
              <span className="cursor-pointer hover:text-white">📘</span>
              <span className="cursor-pointer hover:text-white">📸</span>
              <span className="cursor-pointer hover:text-white">▶️</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-sm">
          <p>© {new Date().getFullYear()} Scholartude WebEducation. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <span className="cursor-pointer hover:text-white">Privacy Policy</span>
            <span className="cursor-pointer hover:text-white">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
