import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import { GetUserQuery } from "../api/user";
import { useTheme } from "../context/ThemeContext";
import { IoMdSchool } from "react-icons/io";
import { FiSun, FiMoon } from "react-icons/fi";
import { HiMenu, HiX } from "react-icons/hi";

function Navbar() {
  const data = GetUserQuery();
  const [user, setuser] = useState();
  const { darkMode, toggleDarkMode } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    setuser(data.data);
  }, [data.data]);
  
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group" aria-label="Go to homepage">
            <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <IoMdSchool className="text-white text-lg" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Green<span className="text-emerald-600 dark:text-emerald-400">IQ</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Contact
            </Link>
            <Link to="/faculty" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Faculty
            </Link>
            <Link to="/notices" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Notices
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? (
                <FiSun className="w-4 h-4 text-yellow-400" />
              ) : (
                <FiMoon className="w-4 h-4 text-indigo-500" />
              )}
            </button>

            {/* User Menu */}
            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Hi, <span className="font-semibold text-gray-900 dark:text-white">{user?.name}</span>
                </span>
                {user?.role === "mentor" ? (
                  <Link to="/mentor/Meetings" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                    Meetings
                  </Link>
                ) : user?.role === "student" ? (
                  <Link to="/user/book-meeting" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                    Book a Call
                  </Link>
                ) : null}
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-xl transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="px-5 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-all">
                  Log in
                </Link>
                <Link to="/register" className="px-5 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm transition-all">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            <MobileNavLink to="/" label="Home" onClick={() => setMobileMenuOpen(false)} />
            <MobileNavLink to="/about" label="About" onClick={() => setMobileMenuOpen(false)} />
            <MobileNavLink to="/contact" label="Contact" onClick={() => setMobileMenuOpen(false)} />
            <MobileNavLink to="/faculty" label="Faculty" onClick={() => setMobileMenuOpen(false)} />
            <MobileNavLink to="/notices" label="Notices" onClick={() => setMobileMenuOpen(false)} />
            
            <hr className="my-3 border-gray-100 dark:border-gray-800" />
            
            {user ? (
              <>
                <div className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">
                  Signed in as <span className="font-semibold text-gray-900 dark:text-white">{user?.name}</span>
                </div>
                {user?.role === "mentor" ? (
                  <MobileNavLink to="/mentor/Meetings" label="Meetings" onClick={() => setMobileMenuOpen(false)} />
                ) : user?.role === "student" ? (
                  <MobileNavLink to="/user/book-meeting" label="Book a Call" onClick={() => setMobileMenuOpen(false)} />
                ) : null}
                <button
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="w-full text-left px-3 py-2.5 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-2">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full px-4 py-2.5 text-sm font-medium text-center text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
                  Log in
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="w-full px-4 py-2.5 text-sm font-medium text-center text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition-all">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

const MobileNavLink = ({ to, label, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block px-3 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-all"
  >
    {label}
  </Link>
);

export default Navbar;
