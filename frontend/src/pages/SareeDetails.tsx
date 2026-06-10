import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/api";
import type { Saree } from "../type";
import { useCart } from "../context/CartContext";

const SareeDetails = () => {
  const { slug } = useParams();
  const [saree, setSaree] = useState<Saree | null>(null);
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchSaree = async () => {
      const res = await API.get(`/sarees/${slug}`);
      setSaree(res.data.saree);
    };

    fetchSaree();
  }, [slug]);

  if (!saree) {
    return (
      <div className="pt-32 min-h-[60vh] bg-[#faf7f2] px-5 py-20">
        <p className="mx-auto max-w-7xl text-red-950">Loading...</p>
      </div>
    );
  }

  const hasDiscount =
    saree.discountPrice && saree.discountPrice < saree.price;

  return (
    <main className="pt-32 relative overflow-hidden bg-[#faf7f2] px-5 py-14">
      {/* soft paper texture */}
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      {/* floral decorations */}
      <div className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-rose-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-red-100/70 blur-3xl" />

      <section className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image paper frame */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[38px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[38px] border border-[#eadcc8] bg-[#fffdf8] p-4 shadow-[0_25px_70px_rgba(80,35,10,0.14)]">
              <div>
  {/* Main Image */}
  <img
    src={saree.images?.[selectedImage]}
    className="w-full h--162.5 object-cover rounded-4xl"
    alt={saree.name}
  />

  {/* Thumbnails */}
  <div className="grid grid-cols-4 gap-3 mt-4">
    {saree.images?.map((img, index) => (
      <button
        key={index}
        onClick={() => setSelectedImage(index)}
        className={`overflow-hidden rounded-2xl border-2 ${
          selectedImage === index
            ? "border-red-900"
            : "border-transparent"
        }`}
      >
        <img
          src={img}
          alt={`${saree.name}-${index}`}
          className="h-24 w-full object-cover"
        />
      </button>
    ))}
  </div>
</div>
            </div>
          </div>

          {/* Details */}
          <div className="relative flex items-center">
            <div className="relative w-full overflow-hidden rounded-[38px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_25px_70px_rgba(80,35,10,0.10)] md:p-10">
              {/* floral corner pattern */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border-[28px] border-rose-100/80" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full border-[32px] border-[#f0dfc8]" />

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-red-900/70">
                Handloom Collection
              </p>

              <h1 className="font-serif text-5xl font-semibold leading-tight text-red-950 md:text-6xl">
                {saree.name}
              </h1>

              <div className="mt-5 flex flex-wrap gap-3">
                {saree.fabric && (
                  <span className="rounded-full border border-[#eadcc8] bg-[#f7efe3] px-4 py-2 text-sm font-medium text-red-950">
                    {saree.fabric}
                  </span>
                )}

                {saree.color && (
                  <span className="rounded-full border border-[#eadcc8] bg-white px-4 py-2 text-sm font-medium text-gray-600">
                    {saree.color}
                  </span>
                )}

                <span className="rounded-full border border-[#eadcc8] bg-white px-4 py-2 text-sm font-medium text-gray-600">
                  {saree.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="mt-8">
                {hasDiscount ? (
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-red-950">
                      ₹{saree.discountPrice}
                    </span>

                    <span className="pb-1 text-xl text-gray-400 line-through">
                      ₹{saree.price}
                    </span>
                  </div>
                ) : (
                  <span className="text-4xl font-bold text-red-950">
                    ₹{saree.price}
                  </span>
                )}

                <p className="mt-2 text-sm text-gray-400">
                  Inclusive of all taxes
                </p>
              </div>

              {saree.description && (
                <p className="mt-8 text-[15px] leading-8 text-gray-600">
                  {saree.description}
                </p>
              )}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => addToCart(saree)}
                  disabled={saree.stock <= 0}
                  className="rounded-full bg-red-950 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white shadow-[0_14px_30px_rgba(69,10,10,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-red-900 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none"
                >
                  {saree.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                </button>

                <Link
                  to="/checkout"
                  onClick={() => addToCart(saree)}
                  className={`rounded-full border px-8 py-4 text-center text-sm font-semibold uppercase tracking-wide transition-all duration-300 ${
                    saree.stock <= 0
                      ? "pointer-events-none border-gray-300 text-gray-400"
                      : "border-red-950 text-red-950 hover:-translate-y-1 hover:bg-red-950 hover:text-white"
                  }`}
                >
                  Buy Now
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-[#f8efe2] p-5">
                  <p className="text-xs uppercase tracking-widest text-red-900/60">
                    Craft
                  </p>
                  <p className="mt-2 font-serif text-xl text-red-950">
                    Handloom
                  </p>
                </div>

                <div className="rounded-3xl bg-[#f8efe2] p-5">
                  <p className="text-xs uppercase tracking-widest text-red-900/60">
                    Delivery
                  </p>
                  <p className="mt-2 font-serif text-xl text-red-950">
                    With Care
                  </p>
                </div>

                <div className="rounded-3xl bg-[#f8efe2] p-5">
                  <p className="text-xs uppercase tracking-widest text-red-900/60">
                    Quality
                  </p>
                  <p className="mt-2 font-serif text-xl text-red-950">
                    Premium
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SareeDetails;