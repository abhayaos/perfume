
import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-[#242321] text-[#F8F6F1]">

      {/* Newsletter */}
      <section className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 text-center">

          <p className="text-[#B69A6B] text-xs tracking-[0.35em]">
            THE WORLD OF ESSENCE
          </p>

          <h2 className="font-serif text-3xl md:text-5xl mt-5">
            Discover something unforgettable.
          </h2>

          <p className="text-white/50 text-sm mt-4">
            Be the first to discover new fragrances and exclusive offers.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="max-w-md mx-auto flex border-b border-white/30 mt-8"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="flex-1 min-w-0 bg-transparent py-4 outline-none text-sm placeholder:text-white/40"
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className="text-[#B69A6B] hover:text-white transition"
            >
              <ArrowRight size={21} />
            </button>
          </form>
        </div>
      </section>

      {/* Main Footer */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="space-y-6">

            <Link
              to="/"
              className="font-serif text-3xl tracking-[0.15em]"
            >
              ESSENCE<span className="text-[#B69A6B]">.</span>
            </Link>

            <p className="text-sm text-white/50 leading-7 max-w-xs">
              Discover the art of fine fragrances.
              Crafted for those who appreciate elegance,
              individuality and unforgettable moments.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-5">

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-[#B69A6B] transition"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:text-[#B69A6B] transition"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="hover:text-[#B69A6B] transition"
              >
                <FaXTwitter size={18} />
              </a>

            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs tracking-[0.25em] mb-7 text-[#B69A6B]">
              EXPLORE
            </h3>

            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/shop" className="hover:text-white">Shop All</Link></li>
              <li><Link to="/collections" className="hover:text-white">Collections</Link></li>
              <li><Link to="/wishlist" className="hover:text-white">Wishlist</Link></li>
              <li><Link to="/about" className="hover:text-white">Our Story</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs tracking-[0.25em] mb-7 text-[#B69A6B]">
              CUSTOMER CARE
            </h3>

            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
              <li><Link to="/track-order" className="hover:text-white">Track Your Order</Link></li>
              <li><Link to="/shipping" className="hover:text-white">Shipping Information</Link></li>
              <li><Link to="/returns" className="hover:text-white">Returns & Refunds</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs tracking-[0.25em] mb-7 text-[#B69A6B]">
              GET IN TOUCH
            </h3>

            <div className="space-y-5 text-sm text-white/60">

              <div className="flex gap-3 items-start">
                <Mail size={17} className="text-[#B69A6B] shrink-0" />
                <a href="mailto:hello@essence.com" className="hover:text-white">
                  hello@essence.com
                </a>
              </div>

              <div className="flex gap-3 items-start">
                <Phone size={17} className="text-[#B69A6B] shrink-0" />
                <a href="tel:+9779800000000" className="hover:text-white">
                  +977 9800000000
                </a>
              </div>

              <div className="flex gap-3 items-start">
                <MapPin size={17} className="text-[#B69A6B] shrink-0" />
                <span>Kathmandu, Nepal</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Bottom Footer */}
      <section className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-xs text-white/40 text-center">
            © {new Date().getFullYear()} ESSENCE. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-white/40">
            <Link to="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>

          <p className="text-xs text-white/40">
            Made with elegance in Nepal.
          </p>

        </div>
      </section>

    </footer>
  );
}

export default Footer;
