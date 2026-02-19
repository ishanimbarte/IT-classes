import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/graduation.png"


const menuClass = "px-2 py-1 hover:text-[#1f3c88] transition-colors duration-200";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <nav className="fixed top-0 z-50 w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Link to="/" className="flex items-center gap-2">
              <img
                src={logo}
                alt="Scholartude"
                className="h-9 w-9 rounded-full"
              />
              <span className="text-xl font-semibold text-[#1f3c88]">
                Scholartude
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-7 text-[#2c2c2c] font-medium">
            {/* Dropdown menus without items */}
            {[
              { title: "Online Courses", path: "/online-courses" },
              { title: "Offline Courses", path: "/offline-courses" },
            ].map((menu) => (
              <div key={menu.title} className="relative">
                {menu.path ? (
                  // Online Courses is clickable
                  <Link to={menu.path} className={`${menuClass} flex items-center gap-1`}>
                    {menu.title}
                  </Link>
                ) : (
                  // Offline Courses remains a button
                  <button className={`${menuClass} flex items-center gap-1`}>
                    {menu.title}
                  </button>
                )}
              </div>
            ))}


            {/* IT Courses */}
            <div className="flex items-center gap-1 cursor-pointer hover:text-[#1f3c88] transition">
              <Link to="/it-courses" className={menuClass}>
                IT Courses
              </Link>
              <span className="h-2 w-2 bg-red-500 rounded-full"></span>
            </div>

            <Link to="/exams" className={menuClass}>
              Exams
            </Link>

            <Link to="/careers" className="hover:text-[#1f3c88] transition">
              Careers
            </Link>

            <Link to="/gallery" className={menuClass}>
              Gallery
            </Link>
          </div>


          {/* Login Button */}
          <Link to="/auth">
            <button className="hidden md:block px-6 py-2 rounded-full border-2 border-[#1f3c88] text-[#1f3c88] font-semibold hover:bg-[#1f3c88] hover:text-white transition-all duration-300">
              Login / Register
            </button>
          </Link>
        </div>
      </div>

      {/* Animation */}
    </nav>
  );
}
