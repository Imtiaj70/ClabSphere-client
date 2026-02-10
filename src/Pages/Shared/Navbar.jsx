// Navbar.jsx
import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X, User, LogOut } from "lucide-react";
import Logo from "./Logo";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const { user, signOutUserFunction, loading } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActive = (path) => location.pathname === path;
  const navLinkClass = (path) =>
    `text-gray-700 font-medium transition hover:text-blue-600 ${
      isActive(path) ? "underline underline-offset-4" : ""
    }`;

  const handleLogout = () => {
    signOutUserFunction();
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="bg-gray-400 shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Logo />
            
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 ">
            <NavLink to="/" className={navLinkClass("/")}>Home</NavLink>
            <NavLink to="/clubs" className={navLinkClass("/clubs")}>Clubs</NavLink>
            <NavLink to="/events" className={navLinkClass("/events")}>Events</NavLink>
            <NavLink to="/pricing" className={navLinkClass("/pricing")}>Pricing</NavLink>

            {!loading && (
              user ? (
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 border px-3 py-1 rounded hover:bg-gray-100 transition"
                  >
                    <User size={18} />
                    {user.displayName || "Dashboard"}
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg overflow-hidden z-20">
                      <Link
                        to="/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        My Dashboard
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                      >
                        <LogOut size={16} className="inline mr-2" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Sign In
                </Link>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden flex flex-col gap-4 pb-4 border-t border-gray-200">
            <NavLink to="/" className={navLinkClass("/")} onClick={() => setMobileOpen(false)}>Home</NavLink>
            <NavLink to="/clubs" className={navLinkClass("/clubs")} onClick={() => setMobileOpen(false)}>Clubs</NavLink>
            <NavLink to="/events" className={navLinkClass("/events")} onClick={() => setMobileOpen(false)}>Events</NavLink>
            <NavLink to="/pricing" className={navLinkClass("/pricing")} onClick={() => setMobileOpen(false)}>Pricing</NavLink>

            {!loading && (
              user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded"
                    onClick={() => setMobileOpen(false)}
                  >
                    <User size={18} /> Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-gray-100 rounded"
                  >
                    <LogOut size={18} /> Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </Link>
              )
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
