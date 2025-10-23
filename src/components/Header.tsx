import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BookOpen, Menu, X } from "lucide-react";

const Header: React.FC = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-orange-600"
        >
          <BookOpen className="w-6 h-6 text-orange-500" />
          BookShelf
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" label="Home" active={location.pathname === "/"} />
          <NavLink
            to="/add-book"
            label="Add Book"
            active={location.pathname === "/add-book"}
          />
          <NavLink
            to="/about"
            label="About"
            active={location.pathname === "/about"}
          />
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden focus:outline-none text-gray-700"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-sm">
          <div className="flex flex-col p-4 space-y-3">
            <NavLink
              to="/"
              label="Home"
              active={location.pathname === "/"}
              onClick={() => setMenuOpen(false)}
            />
            <NavLink
              to="/add-book"
              label="Add Book"
              active={location.pathname === "/add-book"}
              onClick={() => setMenuOpen(false)}
            />
            <NavLink
              to="/about"
              label="About"
              active={location.pathname === "/about"}
              onClick={() => setMenuOpen(false)}
            />
          </div>
        </div>
      )}
    </header>
  );
};

interface NavLinkProps {
  to: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ to, label, active, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`text-gray-700 hover:text-orange-600 font-medium ${
      active ? "text-orange-600" : ""
    }`}
  >
    {label}
  </Link>
);

export default Header;
