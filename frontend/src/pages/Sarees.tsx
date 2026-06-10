import { useEffect, useState } from "react";
import API from "../api/api";
import SareeCard from "../components/SareeCard";
import type { Category, Saree } from "../type";

const Sarees = () => {
  const [sarees, setSarees] = useState<Saree[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState("");

  const fetchSarees = async () => {
    const url = category ? `/sarees?category=${category}` : "/sarees";
    const res = await API.get(url);
    setSarees(res.data.sarees);
  };

  const fetchCategories = async () => {
    const res = await API.get("/categories");
    setCategories(res.data.categories);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchSarees();
  }, [category]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf7f2] px-5 pt-32">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      <div className="pointer-events-none absolute -left-20 top-24 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

      <section className="relative z-10 mx-auto max-w-7xl">
        {/* Header + Filter */}
        <div className="relative mb-12">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[34px] bg-[#d8c2a3]" />

          <div className="relative overflow-hidden rounded-[34px] border border-[#eadcc8] bg-[#fffdf8] px-7 py-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)] md:px-10">
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border-[24px] border-rose-100/70" />

            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-handwritten text-4xl text-amber-700">
                  Woven With Grace
                </p>

                <h1 className="mt-2 font-serif text-6xl text-red-950">
                  Sarees
                </h1>

                <p className="mt-3 text-gray-500">
                  Explore elegant handloom sarees crafted with heritage.
                </p>
              </div>

              <div className="w-full md:w-72">
                <label className="mb-2 block text-sm font-medium text-red-950">
                  Filter by Category
                </label>

                <select
                  className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 text-gray-700 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">All Categories</option>

                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="mb-10 flex flex-wrap gap-3">
          <button
            onClick={() => setCategory("")}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
              category === ""
                ? "border-red-950 bg-red-950 text-white"
                : "border-[#eadcc8] bg-[#fffdf8] text-red-950 hover:bg-red-950 hover:text-white"
            }`}
          >
            All
          </button>

          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setCategory(cat._id)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                category === cat._id
                  ? "border-red-950 bg-red-950 text-white"
                  : "border-[#eadcc8] bg-[#fffdf8] text-red-950 hover:bg-red-950 hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Saree Grid */}
        {sarees.length === 0 ? (
          <div className="rounded-[32px] border border-[#eadcc8] bg-[#fffdf8] p-12 text-center shadow-[0_20px_50px_rgba(80,35,10,0.08)]">
            <p className="font-handwritten text-4xl text-amber-700">
              No Sarees Found
            </p>

            <p className="mt-4 text-gray-500">
              Try selecting another category.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sarees.map((saree) => (
              <SareeCard key={saree._id} saree={saree} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Sarees;