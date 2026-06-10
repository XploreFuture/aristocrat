import { Link } from "react-router-dom";
import ourstory from "../assets/home1.png";

const OurStory = () => {
  return (
    <section className="relative overflow-hidden bg-[#faf7f2] px-5 py-24">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[42px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[42px] border border-[#eadcc8] bg-[#fffdf8] p-4 shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
              <img
                src={ourstory}
                alt="Handloom Saree"
                className="h-full w-full rounded-[34px] object-cover"
              />

              <div className="absolute inset-4 rounded-[34px] bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              <div className="absolute bottom-8 right-8 rounded-[28px] border border-[#eadcc8] bg-white/90 px-7 py-6 shadow-xl backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-900/70">
                  Since 1972
                </p>

                <h3 className="mt-2 font-serif text-3xl text-red-950">
                  Handwoven Heritage
                </h3>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[42px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[42px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)] md:p-12">
              <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border-[26px] border-rose-100/70" />
              <div className="pointer-events-none absolute -left-16 -bottom-16 h-52 w-52 rounded-full border-[28px] border-[#f0dfc8]/80" />

              <p className="font-handwritten text-4xl text-amber-700">
                Our Legacy
              </p>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.35em] text-red-900/60">
                Our Story
              </p>

              <h2 className="mt-5 font-serif text-5xl leading-none text-red-950 md:text-6xl">
                Every Saree Tells A Story
              </h2>

              <p className="mt-8 text-[15px] leading-8 text-gray-600">
                Aristocrat Handloom was founded with a simple vision — to
                preserve the timeless beauty of Indian handloom traditions.
                Every saree in our collection represents generations of
                craftsmanship, culture, and artistic excellence.
              </p>

              <p className="mt-5 text-[15px] leading-8 text-gray-600">
                From luxurious silks to breathable cottons and elegant
                handwoven masterpieces, our artisans dedicate countless hours to
                creating sarees that celebrate tradition while embracing modern
                elegance.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                <div className="rounded-[26px] border border-[#eadcc8] bg-[#f8efe2] p-5">
                  <h3 className="font-serif text-5xl text-red-950">50+</h3>
                  <p className="mt-2 text-sm text-gray-600">Years Heritage</p>
                </div>

                <div className="rounded-[26px] border border-[#eadcc8] bg-[#f8efe2] p-5">
                  <h3 className="font-serif text-5xl text-red-950">500+</h3>
                  <p className="mt-2 text-sm text-gray-600">Designs</p>
                </div>

                <div className="rounded-[26px] border border-[#eadcc8] bg-[#f8efe2] p-5">
                  <h3 className="font-serif text-5xl text-red-950">10K+</h3>
                  <p className="mt-2 text-sm text-gray-600">Happy Customers</p>
                </div>
              </div>

              <Link
                to="/sarees"
                className="mt-10 inline-block rounded-full bg-red-950 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(69,10,10,0.25)] transition-all hover:-translate-y-1 hover:bg-red-900"
              >
                Explore Collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;