import { Link } from "react-router-dom";
import FeaturedProducts from "../components/FeaturedProduct";
import OurStory from "../components/OurStory";
import SpecialOffer from "../components/SpecialOffer";
import heroimage from "../assets/hero1.png";

const Home = () => {
  return (
    <main className="relative overflow-hidden bg-[#faf7f2] pt-12">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      <section className="relative px-5 py-16 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text Paper Card */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[38px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[38px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)] md:p-12">
              <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border-[26px] border-rose-100/70" />

              <p className="font-handwritten text-4xl text-amber-700">
                Handcrafted Elegance
              </p>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.35em] text-red-900/70">
                Traditional Indian Sarees
              </p>

              <h1 className="mt-5 font-serif text-6xl font-semibold leading-none text-red-950 md:text-7xl">
                Aristocrat Handloom
              </h1>

              <p className="mt-6 max-w-lg text-[15px] leading-8 text-gray-600">
                Discover elegant handloom sarees crafted with heritage,
                comfort, and timeless beauty. Every drape carries the soul of
                Indian craftsmanship.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/sarees"
                  className="rounded-full bg-red-950 px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(69,10,10,0.25)] transition-all hover:-translate-y-1 hover:bg-red-900"
                >
                  Shop Sarees
                </Link>

                <Link
                  to="/about"
                  className="rounded-full border border-red-950 px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest text-red-950 transition-all hover:-translate-y-1 hover:bg-red-950 hover:text-white"
                >
                  Our Story
                </Link>
              </div>
            </div>
          </div>

          {/* Image Paper Card */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[42px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[42px] border border-[#eadcc8] bg-[#fffdf8] p-4 shadow-[0_24px_70px_rgba(80,35,10,0.14)]">
              <div className="relative overflow-hidden rounded-[34px] bg-[#f4eadc]">
                <img
                  src={heroimage}
                  alt="Traditional Indian saree"
                  className="h-[560px] w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 rounded-full bg-white/90 px-5 py-2 text-sm font-semibold text-red-950 backdrop-blur-md">
                  Premium Handloom Collection
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts />
      <SpecialOffer />
      <OurStory />
    </main>
  );
};

export default Home;