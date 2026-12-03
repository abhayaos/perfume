
import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

function NotFound() {
  return (
    <main className="min-h-[75vh] bg-[#F8F6F1] flex items-center justify-center px-5 py-20">

      <div className="max-w-5xl w-full mx-auto grid md:grid-cols-2 items-center gap-12">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left order-2 md:order-1">

          <div className="flex items-center justify-center md:justify-start gap-2 text-[#B69A6B] mb-6">
            <Sparkles size={17} />
            <span className="text-xs tracking-[0.35em]">
              A LITTLE LOST?
            </span>
          </div>

          <h1 className="font-serif text-[110px] md:text-[150px] leading-none text-[#292722]">
            404<span className="text-[#B69A6B]">.</span>
          </h1>

          <h2 className="font-serif text-3xl md:text-4xl mt-5">
            This scent doesn't exist.
          </h2>

          <p className="text-sm text-[#77736B] leading-7 mt-5 max-w-md mx-auto md:mx-0">
            Looks like the page you're searching for has
            disappeared into thin air. Perhaps it's time
            to discover something new.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-9">

            <Link
              to="/"
              className="bg-[#292722] text-white px-8 py-4 text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-[#B69A6B] transition"
            >
              <ArrowLeft size={16} />
              BACK TO HOME
            </Link>

            <Link
              to="/shop"
              className="border border-[#D8D1C5] px-8 py-4 text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:border-[#292722] transition"
            >
              EXPLORE SHOP
              <ArrowRight size={16} />
            </Link>

          </div>

          <p className="text-[10px] text-[#AAA49A] tracking-[0.2em] mt-12">
            ESSENCE. · THE ART OF FRAGRANCE
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative order-1 md:order-2 max-w-md mx-auto w-full">

          <div className="aspect-[4/5] overflow-hidden bg-[#EAE5DC]">
            <img
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900"
              alt="Luxury perfume bottle"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 -left-5 bg-[#EDE8DF] px-6 py-5">
            <p className="text-[9px] tracking-[0.3em] text-[#A68A5C]">
              FIND YOUR SIGNATURE
            </p>
            <p className="font-serif text-xl mt-2">
              A new story awaits.
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}

export default NotFound;
