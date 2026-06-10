import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";
import SareeCard from "./SareeCard";
import type { Saree } from "../type";

const FeaturedProducts = () => {
  const [sarees, setSarees] = useState<Saree[]>([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      const res = await API.get("/sarees");

      const featured = res.data.sarees.filter(
        (saree: Saree) => saree.isFeatured
      );

      setSarees(featured.slice(0, 4));
    };

    fetchFeatured();
  }, []);

  if (sarees.length === 0) return null;

  return (
    <section className="relative overflow-hidden px-5 py-24">
      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-rose-100 blur-3xl opacity-50" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-amber-100 blur-3xl opacity-50" />

      <div className="mx-auto max-w-7xl">
        {/* Header Card */}
        <div className="relative mb-14">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[34px] bg-[#d8c2a3]" />

          <div className="relative overflow-hidden rounded-[34px] border border-[#eadcc8] bg-[#fffdf8] px-8 py-10 shadow-[0_24px_70px_rgba(80,35,10,0.10)]">
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border-[24px] border-rose-100/70" />

            <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-handwritten text-4xl text-amber-700">
                  Curated For You
                </p>

                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.35em] text-red-900/60">
                  Featured Collection
                </p>

                <h2 className="mt-4 font-serif text-5xl text-red-950 md:text-6xl">
                  Handpicked Sarees
                </h2>

                <p className="mt-4 max-w-2xl text-gray-600">
                  A carefully curated collection showcasing timeless elegance,
                  handwoven craftsmanship and contemporary sophistication.
                </p>
              </div>
              

              <Link
                to="/sarees"
                className="
                  inline-flex items-center
                  rounded-full
                  border border-red-950
                  px-7 py-3
                  text-sm font-semibold
                  uppercase tracking-widest
                  text-red-950
                  transition-all
                  hover:-translate-y-1
                  hover:bg-red-950
                  hover:text-white
                "
              >
                View Collection
              </Link>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sarees.map((saree) => (
            <SareeCard key={saree._id} saree={saree} />
          ))}
        </div>

        {/* Bottom Luxury Banner */}
        <div className="mt-16 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            Crafted with Heritage
          </p>

          <p className="mt-3 text-sm uppercase tracking-[0.3em] text-red-900/60">
            Aristocrat Handloom
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;