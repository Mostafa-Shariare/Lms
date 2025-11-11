import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { authActions } from "../store/auth"; // adjust the path if needed
import { Menu, X } from "lucide-react"; // icons for mobile menu

function NavBar() {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(authActions.logout());
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg px-6 py-4">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide hover:text-yellow-300 transition duration-300"
        >
          LMS
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-lg font-medium">
          <Link to="/" className="hover:text-yellow-300 transition duration-200">
            Home
          </Link>
          <Link
            to="/contact"
            className="hover:text-yellow-300 transition duration-200"
          >
            Contact
          </Link>
          <Link
            to="/resource"
            className="hover:text-yellow-300 transition duration-200"
          >
            Resources
          </Link>
        </div>

        {/* Right Side Buttons */}
        <div className="hidden md:flex space-x-4 items-center">
          {!isLoggedIn && (
            <>
              <Link
                to="/login"
                className="border border-white px-4 py-1 rounded-lg hover:bg-white hover:text-blue-700 transition duration-200"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-yellow-400 text-blue-900 font-semibold px-4 py-1 rounded-lg hover:bg-yellow-300 transition duration-200"
              >
                Sign Up
              </Link>
            </>
          )}

          {isLoggedIn && (
            <>
              {role === "admin" ? (
                <Link
                  to="/admin-profile"
                  className="bg-yellow-400 text-blue-900 font-semibold px-4 py-1 rounded-lg hover:bg-yellow-300 transition duration-200"
                >
                  Admin Profile
                </Link>
              ) : (
                <Link
                  to="/profile"
                  className="bg-yellow-400 text-blue-900 font-semibold px-4 py-1 rounded-lg hover:bg-yellow-300 transition duration-200"
                >
                  Profile
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="border border-white px-4 py-1 rounded-lg hover:bg-white hover:text-blue-700 transition duration-200"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-3 bg-blue-700 rounded-lg p-4 shadow-lg">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-yellow-300 transition duration-200"
          >
            Home
          </Link>
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-yellow-300 transition duration-200"
          >
            Contact
          </Link>
          <Link
            to="/resource"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-yellow-300 transition duration-200"
          >
            Resources
          </Link>

          {!isLoggedIn && (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block border border-white text-center px-4 py-1 rounded-lg hover:bg-white hover:text-blue-700 transition duration-200"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="block bg-yellow-400 text-blue-900 font-semibold text-center px-4 py-1 rounded-lg hover:bg-yellow-300 transition duration-200"
              >
                Sign Up
              </Link>
            </>
          )}

          {isLoggedIn && (
            <>
              {role === "admin" ? (
                <Link
                  to="/admin-profile"
                  onClick={() => setMenuOpen(false)}
                  className="block bg-yellow-400 text-blue-900 font-semibold text-center px-4 py-1 rounded-lg hover:bg-yellow-300 transition duration-200"
                >
                  Admin Profile
                </Link>
              ) : (
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="block bg-yellow-400 text-blue-900 font-semibold text-center px-4 py-1 rounded-lg hover:bg-yellow-300 transition duration-200"
                >
                  Profile
                </Link>
              )}
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="block w-full text-center border border-white px-4 py-1 rounded-lg hover:bg-white hover:text-blue-700 transition duration-200"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default NavBar;
