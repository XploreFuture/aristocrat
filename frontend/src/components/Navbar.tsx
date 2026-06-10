import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import logo from "../assets/Aristocrat.png";

const Navbar = () => {
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <nav className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#e8dcc7] bg-[#fffdf8]/95 shadow-[0_15px_35px_rgba(0,0,0,0.08)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-6 -top-4 h-20 w-40 rounded-full bg-[#f7efe3] opacity-60 blur-xl" />
          <div className="absolute right-10 top-0 h-16 w-32 rounded-full bg-[#f3e6d5] opacity-50 blur-lg" />
        </div>

        <div className="relative flex items-center justify-between px-5 py-4 md:px-8">
         <Link
  to="/"
  onClick={closeMenu}
  className="flex items-center gap-3"
>
  <img
    src={logo}
    alt="Aristocrat Handloom"
    className="
      h-12 w-12
      object-contain
      rounded-full
      border border-[#eadcc8]
      bg-white
      p-1
      shadow-md
      md:h-14 md:w-14
    "
  />

  <div className="hidden sm:block">
    <p className="font-handwritten text-lg leading-none text-amber-700">
      Since 1972
    </p>

    <h1 className="font-serif text-lg font-bold leading-none text-red-900 md:text-2xl">
      Aristocrat Handloom
    </h1>
  </div>
</Link>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-7 text-[15px] font-medium lg:flex">
            <Link to="/" className="text-gray-700 transition hover:text-red-900">
              Home
            </Link>

            <Link
              to="/sarees"
              className="text-gray-700 transition hover:text-red-900"
            >
              Sarees
            </Link>

            {token ? (
              <>
                <Link
                  to="/profile"
                  className="text-gray-700 transition hover:text-red-900"
                >
                  Profile
                </Link>

                <button
                  onClick={logout}
                  className="text-gray-700 transition hover:text-red-900"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 transition hover:text-red-900"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="rounded-full bg-red-900 px-4 py-2 text-white transition hover:bg-red-800"
                >
                  Register
                </Link>
              </>
            )}

            {user.role === "admin" && (
              <Link
                to="/admin"
                className="rounded-full bg-black px-4 py-2 text-sm text-white"
              >
                Admin
              </Link>
            )}

            <Link to="/cart" className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7efe3] shadow-md transition hover:scale-105">
                <span className="text-xl">🛍️</span>
              </div>

              {cartItems.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-900 text-[10px] text-white">
                  {cartItems.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Right */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link to="/cart" className="relative" onClick={closeMenu}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7efe3] shadow-md">
                <span className="text-lg">🛍️</span>
              </div>

              {cartItems.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-900 text-[10px] text-white">
                  {cartItems.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-red-950 text-white shadow-md"
              aria-label="Toggle menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`relative z-10 overflow-hidden border-t border-[#eadcc8] transition-all duration-300 lg:hidden ${
            menuOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-3 px-5 pb-5 pt-3">
            <Link
              to="/"
              onClick={closeMenu}
              className="block rounded-2xl bg-[#f8efe2] px-5 py-3 font-medium text-red-950"
            >
              Home
            </Link>

            <Link
              to="/sarees"
              onClick={closeMenu}
              className="block rounded-2xl bg-[#f8efe2] px-5 py-3 font-medium text-red-950"
            >
              Sarees
            </Link>

            {token ? (
              <>
                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="block rounded-2xl bg-[#f8efe2] px-5 py-3 font-medium text-red-950"
                >
                  Profile
                </Link>

                <button
                  onClick={logout}
                  className="block w-full rounded-2xl bg-red-950 px-5 py-3 text-left font-medium text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="block rounded-2xl bg-[#f8efe2] px-5 py-3 font-medium text-red-950"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="block rounded-2xl bg-red-950 px-5 py-3 font-medium text-white"
                >
                  Register
                </Link>
              </>
            )}

            {user.role === "admin" && (
              <Link
                to="/admin"
                onClick={closeMenu}
                className="block rounded-2xl bg-black px-5 py-3 font-medium text-white"
              >
                Admin
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;