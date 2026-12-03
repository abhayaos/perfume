
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  UserRound,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ];

  return (
    <header className="w-full bg-[#F8F6F1] text-[#242321]">
      {/* Announcement */}
      <div className="bg-[#242321] text-white text-center py-2 text-xs tracking-widest">
        FREE DELIVERY ON ORDERS ABOVE RS. 5000
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">

        {/* Mobile Menu */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-serif tracking-[0.15em]">
          ESSENCE<span className="text-[#B69A6B]">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-9">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-colors hover:text-[#B69A6B] ${
                  isActive ? "text-[#B69A6B]" : "text-[#494743]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <button aria-label="Search" className="hover:text-[#B69A6B]">
            <Search size={20} strokeWidth={1.5} />
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="hidden sm:block hover:text-[#B69A6B]"
          >
            <Heart size={20} strokeWidth={1.5} />
          </Link>

          <Link
            to="/login"
            aria-label="Account"
            className="hidden sm:block hover:text-[#B69A6B]"
          >
            <UserRound size={20} strokeWidth={1.5} />
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="hover:text-[#B69A6B] relative"
          >
            <ShoppingBag size={21} strokeWidth={1.5} />
          </Link>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-[#F8F6F1] border-t border-[#E9E5DC] px-6 py-5 space-y-5">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block text-sm tracking-wider ${
                  isActive ? "text-[#B69A6B]" : "text-[#494743]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
