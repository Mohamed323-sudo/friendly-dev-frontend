import { useState } from "react";
import { FaBars, FaLaptopCode, FaTimes } from "react-icons/fa";
import { NavLink } from "react-router";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const base =
    "transition hover:text-blue-400 hover:border-b hover:pb-2 hover:border-b-2";
  const active = "text-blue-400 font-semibold";
  return (
    <nav className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-blue-300"
        >
          <FaLaptopCode className="text-blue-400 text-xl" />
          <span>The Friendly Developer</span>
        </NavLink>
        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-6">
          <div className="space-x-4 text-sm text-gray-300">
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? active : base)}
            >
              Home
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) => (isActive ? active : base)}
            >
              Projects
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) => (isActive ? active : base)}
            >
              Blog
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? active : base)}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? active : base)}
            >
              Contact
            </NavLink>
          </div>
        </div>
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-blue-400 text-xl cursor-pointer"
            title="Menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-4 space-y-2 space-x-4 text-center text-white">
          <NavLink
            onClick={() => setMenuOpen(false)}
            to="/"
            className={({ isActive }) => (isActive ? active : base)}
          >
            Home
          </NavLink>
          <NavLink
            onClick={() => setMenuOpen(false)}
            to="/projects"
            className={({ isActive }) => (isActive ? active : base)}
          >
            Projects
          </NavLink>
          <NavLink
            onClick={() => setMenuOpen(false)}
            to="/blog"
            className={({ isActive }) => (isActive ? active : base)}
          >
            Blog
          </NavLink>
          <NavLink
            onClick={() => setMenuOpen(false)}
            to="/about"
            className={({ isActive }) => (isActive ? active : base)}
          >
            About
          </NavLink>
          <NavLink
            onClick={() => setMenuOpen(false)}
            to="/contact"
            className={({ isActive }) => (isActive ? active : base)}
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
