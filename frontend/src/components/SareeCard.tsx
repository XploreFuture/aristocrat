import { Link } from "react-router-dom";
import type { Saree } from "../type";
import { useCart } from "../context/CartContext";

const SareeCard = ({ saree }: { saree: Saree }) => {
  const { addToCart } = useCart();

  const hasDiscount =
    saree.discountPrice && saree.discountPrice < saree.price;

  return (
    <div className="group relative">
      {/* 3D paper shadow layer */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] bg-[#d8c2a3] transition-all duration-300 group-hover:translate-x-4 group-hover:translate-y-4" />

      {/* main card */}
      <div
        className="
          relative overflow-hidden rounded-[28px]
          border border-[#eadcc8]
          bg-[#fffdf8]
          shadow-[0_18px_45px_rgba(80,35,10,0.12)]
          transition-all duration-300
          group-hover:-translate-y-2
        "
      >
        {/* paper texture */}
        <div className="pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(rgba(120,60,20,0.09)_1px,transparent_1px)] bg-[length:18px_18px]" />

        {/* image */}
        <Link to={`/sarees/${saree.slug}`} className="relative block p-3">
          <div className="relative overflow-hidden rounded-[22px] bg-[#f4eadc]">
            <img
              src={saree.images?.[0] || "https://placehold.co/600x800"}
              alt={saree.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* soft overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />

            {/* discount badge */}
            {hasDiscount && (
              <div className="absolute left-4 top-4 rounded-full bg-red-950 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white shadow-lg">
                Offer
              </div>
            )}

            {/* fabric badge */}
            {saree.fabric && (
              <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-red-950 backdrop-blur-md">
                {saree.fabric}
              </div>
            )}
          </div>
        </Link>

        {/* content */}
        <div className="relative px-5 pb-5 pt-2">
          <Link to={`/sarees/${saree.slug}`}>
            <h3 className="font-serif text-2xl font-semibold leading-tight text-red-950 transition-colors hover:text-red-800">
              {saree.name}
            </h3>
          </Link>

          {saree.color && (
            <p className="mt-1 text-sm text-gray-500">{saree.color}</p>
          )}

          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              {hasDiscount ? (
                <div className="flex items-end gap-2">
                  <span className="text-xl font-bold text-red-950">
                    ₹{saree.discountPrice}
                  </span>

                  <span className="pb-0.5 text-sm text-gray-400 line-through">
                    ₹{saree.price}
                  </span>
                </div>
              ) : (
                <span className="text-xl font-bold text-red-950">
                  ₹{saree.price}
                </span>
              )}

              <p className="mt-1 text-xs text-gray-400">
                Inclusive of all taxes
              </p>
            </div>

            {saree.stock <= 0 && (
              <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-900">
                Out of stock
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(saree)}
            disabled={saree.stock <= 0}
            className="
              mt-5 w-full rounded-full
              bg-red-950 px-5 py-3
              text-sm font-semibold uppercase tracking-wide text-white
              shadow-[0_10px_25px_rgba(69,10,10,0.25)]
              transition-all duration-300
              hover:-translate-y-0.5 hover:bg-red-900
              disabled:cursor-not-allowed
              disabled:bg-gray-300
              disabled:text-gray-500
              disabled:shadow-none
            "
          >
            {saree.stock <= 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SareeCard;