import { Link } from "react-router-dom";
import specialoffer from "../assets/home2.png";

const SpecialOffer = () => {
  return (
    <section className="relative px-5 py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="relative">
          {/* Paper Shadow */}
          <div className="absolute inset-0 translate-x-5 translate-y-5 rounded-[42px] bg-[#d8c2a3]" />

          {/* Main Card */}
          <div className="relative overflow-hidden rounded-[42px] border border-[#eadcc8] bg-[#fffdf8] shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
            {/* Decorative Elements */}
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-rose-100 blur-3xl opacity-60" />
            <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-100 blur-3xl opacity-60" />

            <div className="grid lg:grid-cols-2 items-center">
              {/* Content */}
              <div className="relative z-10 p-8 md:p-14 lg:p-16">
                <p className="font-handwritten text-4xl text-amber-700">
                  Limited Edition
                </p>

                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.35em] text-red-900/60">
                  Wedding Collection
                </p>

                <h2 className="mt-5 font-serif text-5xl md:text-6xl leading-none text-red-950">
                  Bridal Handloom
                  <br />
                  Sarees
                </h2>

                <p className="mt-6 max-w-xl text-[15px] leading-8 text-gray-600">
                  Celebrate life's most precious moments with timeless
                  handloom craftsmanship. Discover exclusive wedding sarees
                  woven with elegance, tradition and artistry.
                </p>

                {/* Offer Card */}
                <div className="mt-10 inline-block rounded-[28px] border border-[#eadcc8] bg-[#f8efe2] px-8 py-6 shadow-lg">
                  <p className="text-xs uppercase tracking-[0.25em] text-red-900/60">
                    Exclusive Offer
                  </p>

                  <h3 className="mt-2 font-serif text-6xl text-red-950">
                    20%
                  </h3>

                  <p className="text-gray-600">
                    Off on selected wedding collections
                  </p>
                </div>

                <div className="mt-10">
                  <Link
                    to="/sarees"
                    className="
                      inline-flex items-center
                      rounded-full
                      bg-red-950
                      px-8 py-4
                      text-sm font-semibold
                      uppercase tracking-widest
                      text-white
                      shadow-[0_15px_30px_rgba(69,10,10,0.25)]
                      transition-all
                      hover:-translate-y-1
                      hover:bg-red-900
                    "
                  >
                    Explore Collection
                  </Link>
                </div>
              </div>

              {/* Image */}
              <div className="relative h-full">
                <img
                  src={specialoffer}
                  alt="Wedding Saree Collection"
                  className="h-full w-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                {/* Floating Badge */}
                <div className="absolute bottom-8 right-8 rounded-full border border-white/40 bg-white/90 backdrop-blur-md p-8 shadow-2xl">
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-[0.25em] text-red-900">
                      Save
                    </p>

                    <h3 className="font-serif text-5xl text-red-950">
                      20%
                    </h3>
                  </div>
                </div>

                {/* Luxury Tag */}
                <div className="absolute top-8 left-8 rounded-full bg-white/90 backdrop-blur-md px-5 py-2 text-sm font-medium text-red-950">
                  Premium Bridal Collection
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;