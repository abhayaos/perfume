
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  Heart,
  ShoppingBag,
  ChevronDown,
  X,
  ArrowUpDown,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Midnight Oud",
    category: "Woody",
    type: "For Him",
    price: 4500,
    oldPrice: 5200,
    rating: 4.9,
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700",
  },
  {
    id: 2,
    name: "Rose Éternelle",
    category: "Floral",
    type: "For Her",
    price: 3800,
    oldPrice: null,
    rating: 4.8,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700",
  },
  {
    id: 3,
    name: "Golden Aura",
    category: "Amber",
    type: "Unisex",
    price: 5200,
    oldPrice: null,
    rating: 4.9,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700",
  },
  {
    id: 4,
    name: "Pure Essence",
    category: "Fresh",
    type: "Unisex",
    price: 3200,
    oldPrice: null,
    rating: 4.7,
    tag: "",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700",
  },
  {
    id: 5,
    name: "Velvet Bloom",
    category: "Floral",
    type: "For Her",
    price: 4100,
    oldPrice: 4600,
    rating: 4.8,
    tag: "SALE",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700",
  },
  {
    id: 6,
    name: "Ocean Mist",
    category: "Fresh",
    type: "For Him",
    price: 3500,
    oldPrice: null,
    rating: 4.6,
    tag: "",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700",
  },
  {
    id: 7,
    name: "Amber Nights",
    category: "Amber",
    type: "Unisex",
    price: 4900,
    oldPrice: null,
    rating: 4.9,
    tag: "EXCLUSIVE",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700",
  },
  {
    id: 8,
    name: "Royal Woods",
    category: "Woody",
    type: "For Him",
    price: 5600,
    oldPrice: null,
    rating: 4.8,
    tag: "",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700",
  },
];

const categories = ["All", "Woody", "Floral", "Fresh", "Amber"];
const types = ["All", "For Him", "For Her", "Unisex"];

function Shop() {
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesType =
        type === "All" || product.type === type;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesPrice = product.price <= maxPrice;

      return (
        matchesCategory &&
        matchesType &&
        matchesSearch &&
        matchesPrice
      );
    });

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [category, type, search, sort, maxPrice]);

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const clearFilters = () => {
    setCategory("All");
    setType("All");
    setSearch("");
    setMaxPrice(10000);
    setSort("featured");
  };

  return (
    <main className="bg-[#F8F6F1] min-h-screen text-[#292722]">

      {/* PAGE HERO */}
      <section className="bg-[#EDE8DF] px-5 py-16 md:py-24 text-center">
        <p className="text-xs tracking-[0.35em] text-[#A68A5C]">
          DISCOVER YOUR SIGNATURE
        </p>

        <h1 className="font-serif text-5xl md:text-7xl mt-5">
          The Collection
        </h1>

        <p className="text-sm text-[#77736B] mt-5 max-w-lg mx-auto leading-7">
          Explore our curated collection of exceptional fragrances.
          Find a scent that tells your story.
        </p>

        <div className="flex justify-center gap-3 mt-7 text-xs text-[#88837A]">
          <Link to="/" className="hover:text-black">Home</Link>
          <span>/</span>
          <span className="text-[#B69A6B]">Shop</span>
        </div>
      </section>

      {/* SHOP CONTENT */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-14">

        {/* TOOLBAR */}
        <div className="flex flex-col lg:flex-row justify-between gap-5 mb-10">

          <div>
            <p className="text-xs tracking-[0.25em] text-[#A68A5C]">
              OUR FRAGRANCES
            </p>

            <h2 className="font-serif text-3xl mt-2">
              Shop All Perfumes
            </h2>

            <p className="text-xs text-[#88837A] mt-2">
              Showing {filteredProducts.length} fragrances
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">

            {/* SEARCH */}
            <div className="flex items-center gap-3 bg-white border border-[#E9E4DA] px-4 py-3 min-w-0 sm:w-64">
              <Search size={17} className="text-[#999]" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search fragrances..."
                className="bg-transparent outline-none text-sm w-full"
              />

              {search && (
                <button onClick={() => setSearch("")} aria-label="Clear search">
                  <X size={15} />
                </button>
              )}
            </div>

            {/* SORT */}
            <div className="flex items-center gap-2 bg-white border border-[#E9E4DA] px-4">
              <ArrowUpDown size={15} className="text-[#A68A5C]" />

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent outline-none py-3 text-sm w-full"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {/* FILTER BUTTON */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 border border-[#292722] px-5 py-3 text-xs tracking-widest hover:bg-[#292722] hover:text-white transition"
            >
              <SlidersHorizontal size={16} />
              FILTERS
            </button>

          </div>
        </div>

        {/* FILTER PANEL */}
        {showFilters && (
          <div className="bg-white border border-[#E9E4DA] p-6 mb-10 grid md:grid-cols-3 gap-8">

            <div>
              <h3 className="text-xs tracking-widest mb-4">FRAGRANCE TYPE</h3>

              <div className="flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`px-4 py-2 text-xs border transition ${
                      category === item
                        ? "bg-[#292722] text-white border-[#292722]"
                        : "border-[#E9E4DA] hover:border-[#B69A6B]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs tracking-widest mb-4">COLLECTION</h3>

              <div className="flex flex-wrap gap-2">
                {types.map((item) => (
                  <button
                    key={item}
                    onClick={() => setType(item)}
                    className={`px-4 py-2 text-xs border transition ${
                      type === item
                        ? "bg-[#292722] text-white border-[#292722]"
                        : "border-[#E9E4DA] hover:border-[#B69A6B]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-4">
                <h3 className="text-xs tracking-widest">MAXIMUM PRICE</h3>
                <span className="text-xs text-[#A68A5C]">
                  Rs. {maxPrice.toLocaleString("en-IN")}
                </span>
              </div>

              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#B69A6B]"
              />

              <div className="flex justify-between text-xs text-[#999] mt-2">
                <span>Rs. 1,000</span>
                <span>Rs. 10,000</span>
              </div>
            </div>

            <div className="md:col-span-3 flex justify-end">
              <button
                onClick={clearFilters}
                className="text-xs tracking-widest underline text-[#A68A5C]"
              >
                CLEAR ALL FILTERS
              </button>
            </div>

          </div>
        )}

        {/* CATEGORY QUICK FILTERS */}
        <div className="flex gap-3 overflow-x-auto pb-5 mb-8 border-b border-[#E9E4DA]">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 px-5 py-3 text-xs tracking-widest transition ${
                category === item
                  ? "bg-[#292722] text-white"
                  : "bg-white text-[#77736B] hover:text-[#B69A6B]"
              }`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-7 gap-y-12">

            {filteredProducts.map((product) => (
              <article key={product.id} className="group">

                <div className="relative overflow-hidden bg-[#EAE5DC]">

                  <Link to={`/product/${product.id}`}>
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-[#F8F6F1] px-3 py-2 text-[8px] tracking-widest">
                      {product.tag}
                    </span>
                  )}

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={`absolute top-3 right-3 p-2.5 rounded-full transition ${
                      wishlist.includes(product.id)
                        ? "bg-[#292722] text-white"
                        : "bg-white text-[#292722] hover:bg-[#B69A6B] hover:text-white"
                    }`}
                  >
                    <Heart
                      size={17}
                      fill={wishlist.includes(product.id) ? "currentColor" : "none"}
                    />
                  </button>

                  <Link
                    to={`/product/${product.id}`}
                    className="absolute bottom-3 left-3 right-3 bg-white/95 py-3 text-center text-[10px] tracking-[0.2em] opacity-100 md:opacity-0 md:translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition"
                  >
                    VIEW PRODUCT
                  </Link>

                </div>

                <div className="pt-4 space-y-2">

                  <p className="text-[10px] tracking-widest text-[#A68A5C]">
                    {product.category} · {product.type}
                  </p>

                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-serif text-xl hover:text-[#B69A6B] transition">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">
                      Rs. {product.price.toLocaleString("en-IN")}
                    </span>

                    {product.oldPrice && (
                      <span className="text-xs line-through text-[#999]">
                        Rs. {product.oldPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#999]">
                    ★ {product.rating} / 5
                  </p>

                </div>
              </article>
            ))}

          </div>
        ) : (
          <div className="py-24 text-center">
            <ShoppingBag
              size={35}
              className="mx-auto text-[#B69A6B] mb-5"
            />

            <h3 className="font-serif text-3xl">
              No fragrances found.
            </h3>

            <p className="text-sm text-[#88837A] mt-3">
              Try changing your search or filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-7 bg-[#292722] text-white px-7 py-3 text-xs tracking-widest"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}

      </section>

      {/* BOTTOM BANNER */}
      <section className="bg-[#EDE8DF] py-20 px-5 text-center">
        <p className="text-xs tracking-[0.3em] text-[#A68A5C]">
          YOUR NEXT SIGNATURE SCENT
        </p>

        <h2 className="font-serif text-4xl md:text-5xl mt-4">
          Find the fragrance that feels like you.
        </h2>

        <Link
          to="/collections"
          className="inline-flex items-center gap-3 mt-8 bg-[#292722] text-white px-8 py-4 text-xs tracking-widest hover:bg-[#B69A6B] transition"
        >
          EXPLORE COLLECTIONS
        </Link>
      </section>

    </main>
  );
}

export default Shop;
