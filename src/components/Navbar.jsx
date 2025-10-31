import { use, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = use(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "All Products", path: "/all-products" },
    ...(user
      ? [
          { name: "My Products", path: "/my-products" },

          { name: "My Bids", path: "/my-bids" },
          { name: "Create Product", path: "/create-product" },
        ]
      : []),
  ];
  const handleLogout = () => {
    logout()
      .then(() => {})
      .catch((err) => console.log(err));
  };

  return (
    <nav
      className=" bg-white w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-100 z-50 py-6 shadow
     "
    >
      {/* Logo */}
      <Link to="/" className="font-bold text-2xl">
        Smart<span className="text-[#632ee3]">Deals</span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, i) => (
          <NavLink
            key={i}
            to={link.path}
            className={({ isActive }) =>
              `text-lg font-medium hover:border-b-2 border-[#632ee3] transition-all duration-500 ${
                isActive ? " text-[#632ee3]" : "  "
              }`
            }
          >
            {link.name}
            {/* <div
              className={`${"bg-gray-700 "} h-0.5 w-0 group-hover:w-full transition-all duration-300`}
            /> */}
          </NavLink>
        ))}
      </div>

      {/* Desktop Right */}
      {user ? (
        <div className="flex f items-center gap-4">
          <img
            className="size-12 rounded-full border border-gray-300 object-cover"
            src={user.photoURL || "https://via.placeholder.com/80"}
            alt={user.displayName || "User"}
          />

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-2.5 rounded-full transition-all duration-500"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="space-x-5 hidden md:block">
          <Link
            to="/login"
            className="btn btn-outline btn-primary  px-8 py-2.5  transition-all duration-500"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white px-8 py-2.5 transition-all btn duration-500"
          >
            Register
          </Link>
        </div>
      )}

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 md:hidden">
        <svg
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`h-6 w-6 cursor-pointer`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          className="absolute top-4 right-4"
          onClick={() => setIsMenuOpen(false)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {navLinks.map((link, i) => (
          <NavLink
            className={({ isActive }) =>
              `text-xl font-medium hover:border-b-2 border-[#632ee3] transition-all duration-500 ${
                isActive ? "border-b-2 border-[#632ee3]" : "  "
              }`
            }
            key={i}
            to={link.path}
            onClick={() => setIsMenuOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}

        <button className="btn btn-primary btn-outline  px-8 py-2.5  transition-all duration-500">
          Login
        </button>
        <button className="bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white px-8 py-2.5 btn transition-all duration-500">
          Register
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
