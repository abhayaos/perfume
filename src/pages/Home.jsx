
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Midnight Oud",
    category: "Woody · Oriental",
    price: "Rs. 4,500",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "Rose Éternelle",
    category: "Floral · Fresh",
    price: "Rs. 3,800",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700",
    tag: "NEW ARRIVAL",
  },
  {
    id: 3,
    name: "Golden Aura",
    category: "Amber · Sweet",
    price: "Rs. 5,200",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700",
    tag: "POPULAR",
  },
  {
    id: 4,
    name: "Pure Essence",
    category: "Fresh · Citrus",
    price: "Rs. 3,200",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700",
    tag: "EXCLUSIVE",
  },
];

const collections = [
  {
    title: "For Her",
    subtitle: "Soft, elegant & unforgettable",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900",
  },
  {
    title: "For Him",
    subtitle: "Bold, confident & timeless",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900",
  },
];

function ImageBox({ src, alt, width, height, className = "" }) {
  return (
    <div
      className={`relative overflow-hidden bg-[#EAE5DC] ${className}`}
      style={{ width: "100%", aspectRatio: `${width}/${height}` }}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
      />
      <span className="absolute bottom-2 left-2 bg-white/85 px-2 py-1 text-[9px] tracking-wider text-[#555]">
        {width} × {height} PX
      </span>
    </div>
  );
}

function Home() {
  return (
    <main className="bg-[#F8F6F1] text-[#292722]">

      {/* HERO SECTION */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 py-10 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div className="space-y-7 order-2 md:order-1">
            <p className="text-xs tracking-[0.35em] text-[#A68A5C]">
              DISCOVER YOUR SIGNATURE SCENT
            </p>

            <h1 className="font-serif text-5xl md:text-7xl leading-[1.08]">
              A fragrance
              <br />
              that speaks
              <br />
              <span className="italic text-[#B69A6B]">
                without words.
              </span>
            </h1>

            <p className="text-[#77736B] leading-7 max-w-md text-sm">
              Discover exceptional fragrances crafted to express
              your personality, capture moments and leave
              unforgettable impressions.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="bg-[#292722] text-white px-8 py-4 text-xs tracking-[0.2em] flex items-center gap-3 hover:bg-[#B69A6B] transition"
              >
                EXPLORE COLLECTION
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/about"
                className="border border-[#D8D1C5] px-8 py-4 text-xs tracking-[0.2em] hover:border-[#292722] transition"
              >
                OUR STORY
              </Link>
            </div>

            <div className="flex gap-10 pt-5">
              <div>
                <h3 className="font-serif text-3xl">50+</h3>
                <p className="text-xs text-[#88837A] mt-1">Unique Scents</p>
              </div>
              <div>
                <h3 className="font-serif text-3xl">100%</h3>
                <p className="text-xs text-[#88837A] mt-1">Authentic</p>
              </div>
              <div>
                <h3 className="font-serif text-3xl">24/7</h3>
                <p className="text-xs text-[#88837A] mt-1">Support</p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE: 650 × 780 */}
          <div className="order-1 md:order-2">
            <div className="relative">
              <ImageBox
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200"
                alt="Luxury perfume collection"
                width={650}
                height={780}
                className="max-h-[650px]"
              />

              <div className="absolute bottom-6 left-6 bg-[#F8F6F1] p-5 max-w-[220px]">
                <p className="text-[10px] tracking-[0.2em] text-[#A68A5C]">
                  THE COLLECTION
                </p>
                <p className="font-serif text-xl mt-2">
                  Luxury in every drop.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="border-y border-[#E7E1D7] py-6">
        <div className="max-w-7xl mx-auto px-5 flex flex-wrap justify-around gap-6 text-xs tracking-[0.25em] text-[#89847A]">
          <span>TIMELESS ELEGANCE</span>
          <span>✦</span>
          <span>EXCEPTIONAL QUALITY</span>
          <span>✦</span>
          <span>UNFORGETTABLE SCENTS</span>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-20">

        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#B69A6B] mb-3">
              HANDPICKED FOR YOU
            </p>
            <h2 className="font-serif text-4xl md:text-5xl">
              Best Sellers
            </h2>
          </div>

          <Link
            to="/shop"
            className="text-xs tracking-widest flex items-center gap-2 hover:text-[#B69A6B]"
          >
            VIEW ALL <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">
          {products.map((product) => (
            <div key={product.id} className="group">
              <Link to={`/product/${product.id}`}>
                <div className="relative">
                  <ImageBox
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={500}
                    className="bg-[#EAE5DC]"
                  />

                  <span className="absolute top-3 left-3 bg-[#F8F6F1] px-2 py-2 text-[8px] tracking-widest">
                    {product.tag}
                  </span>

                  <button
                    aria-label={`Add ${product.name} to cart`}
                    onClick={(e) => e.preventDefault()}
                    className="absolute bottom-3 right-3 bg-white p-3 hover:bg-[#292722] hover:text-white transition"
                  >
                    <ShoppingBag size={17} />
                  </button>
                </div>
              </Link>

              <div className="pt-4 space-y-2">
                <p className="text-[10px] text-[#A68A5C] tracking-widest">
                  {product.category}
                </p>
                <h3 className="font-serif text-xl">
                  {product.name}
                </h3>
                <p className="text-sm">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-10">
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] text-[#B69A6B]">
            EXPLORE OUR WORLD
          </p>
          <h2 className="font-serif text-4xl md:text-5xl mt-3">
            Find Your Fragrance
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {collections.map((item) => (
            <Link to="/collections" key={item.title} className="group relative">
              <ImageBox
                src={item.image}
                alt={item.title}
                width={700}
                height={480}
                className="max-h-[480px]"
              />

              <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-8 md:p-12 text-white">
                <p className="text-xs tracking-widest">{item.subtitle}</p>
                <h3 className="font-serif text-4xl md:text-5xl mt-2">
                  {item.title}
                </h3>
                <span className="flex items-center gap-2 text-xs tracking-widest mt-5">
                  EXPLORE <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SIGNATURE SCENT */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ImageBox
            src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=1000"
            alt="Signature perfume"
            width={600}
            height={700}
          />

          <div className="space-y-6">
            <Sparkles className="text-[#B69A6B]" size={28} />

            <p className="text-xs tracking-[0.3em] text-[#B69A6B]">
              MORE THAN A FRAGRANCE
            </p>

            <h2 className="font-serif text-5xl md:text-6xl leading-tight">
              Your scent.
              <br />
              Your identity.
              <br />
              <i className="text-[#B69A6B]">Your story.</i>
            </h2>

            <p className="text-sm text-[#77736B] leading-7 max-w-md">
              Every fragrance tells a story. Discover the notes
              that reflect who you are and create memories
              that last beyond the moment.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 border-b border-[#292722] pb-3 text-xs tracking-widest"
            >
              DISCOVER OUR STORY <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#EDE8DF] py-20 px-5 text-center">
        <p className="text-xs tracking-[0.3em] text-[#A68A5C]">
          STAY IN THE WORLD OF FRAGRANCE
        </p>

        <h2 className="font-serif text-4xl md:text-5xl mt-4">
          A little luxury, in your inbox.
        </h2>

        <p className="text-sm text-[#77736B] mt-4">
          Get updates on new arrivals, exclusive collections and offers.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex max-w-lg mx-auto mt-8 border-b border-[#BDB4A5]"
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            className="flex-1 bg-transparent py-4 outline-none text-sm"
          />
          <button className="text-xs tracking-widest flex items-center gap-2">
            SUBSCRIBE <ArrowRight size={16} />
          </button>
        </form>
      </section>

    </main>
  );
}

export default Home;
