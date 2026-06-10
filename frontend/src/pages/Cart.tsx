import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalAmount,
  } = useCart();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf7f2] px-5 py-16">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      <div className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            Selected With Love
          </p>

          <h1 className="mt-2 font-serif text-6xl text-red-950">
            Your Cart
          </h1>

          <p className="mt-4 text-gray-500">
            Review your handpicked sarees before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="relative mx-auto max-w-xl">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-[#d8c2a3]" />

            <div className="relative rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-12 text-center shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
              <p className="font-handwritten text-4xl text-amber-700">
                Your cart is empty
              </p>

              <p className="mt-4 text-gray-500">
                Add your favourite sarees to begin your handloom journey.
              </p>

              <Link
                to="/sarees"
                className="mt-8 inline-block rounded-full bg-red-950 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(69,10,10,0.25)] transition-all hover:-translate-y-1 hover:bg-red-900"
              >
                Explore Sarees
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item._id} className="relative">
                  <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[30px] bg-[#d8c2a3]" />

                  <div className="relative overflow-hidden rounded-[30px] border border-[#eadcc8] bg-[#fffdf8] p-5 shadow-[0_20px_50px_rgba(80,35,10,0.10)]">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center">
                      <Link to={`/sarees/${item.slug}`}>
                        <img
                          src={item.images?.[0] || "https://placehold.co/600x800"}
                          alt={item.name}
                          className="h-44 w-full rounded-3xl object-cover md:h-36 md:w-32"
                        />
                      </Link>

                      <div className="flex-1">
                        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-red-900/60">
                          Handloom Saree
                        </p>

                        <Link to={`/sarees/${item.slug}`}>
                          <h3 className="font-serif text-3xl font-semibold text-red-950 hover:text-red-800">
                            {item.name}
                          </h3>
                        </Link>

                        <p className="mt-2 text-gray-500">
                          {item.fabric} {item.color && `• ${item.color}`}
                        </p>

                        <p className="mt-3 text-xl font-bold text-red-950">
                          ₹{item.discountPrice || item.price}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 rounded-full border border-[#eadcc8] bg-[#f8efe2] px-4 py-3">
                        <button
                          onClick={() => decreaseQty(item._id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg font-bold text-red-950 shadow-sm transition hover:bg-red-950 hover:text-white"
                        >
                          -
                        </button>

                        <span className="min-w-6 text-center font-semibold text-red-950">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQty(item._id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg font-bold text-red-950 shadow-sm transition hover:bg-red-950 hover:text-white"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="rounded-full border border-red-200 px-5 py-3 text-sm font-semibold text-red-800 transition hover:bg-red-950 hover:text-white"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative mt-10">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[32px] bg-[#d8c2a3]" />

              <div className="relative flex flex-col gap-6 rounded-[32px] border border-[#eadcc8] bg-[#fffdf8] p-7 shadow-[0_24px_70px_rgba(80,35,10,0.12)] md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-red-900/60">
                    Cart Total
                  </p>

                  <h2 className="mt-2 font-serif text-4xl text-red-950">
                    ₹{totalAmount}
                  </h2>
                </div>

                <Link
                  to="/checkout"
                  className="rounded-full bg-red-950 px-10 py-4 text-center text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(69,10,10,0.25)] transition-all hover:-translate-y-1 hover:bg-red-900"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default Cart;