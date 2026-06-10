import { useState } from "react";
import API from "../api/api";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { cartItems, totalAmount, clearCart } = useCart();

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createWhatsAppMessage = () => {
    const itemsText = cartItems
      .map(
        (item, index) =>
          `${index + 1}. ${item.name} | Qty: ${item.quantity} | Price: ₹${
            item.discountPrice || item.price
          }`
      )
      .join("\n");

    return encodeURIComponent(`
New Order - Aristocrat Handloom

Name: ${form.customerName}
Phone: ${form.phone}
Address: ${form.address}

Items:
${itemsText}

Total Amount: ₹${totalAmount}

Payment: Manual confirmation
`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const orderPayload = {
        ...form,
        items: cartItems.map((item) => ({
          saree: item._id,
          name: item.name,
          price: item.discountPrice || item.price,
          quantity: item.quantity,
        })),
        totalAmount,
      };

      const res = await API.post("/orders", orderPayload);

      const whatsappNumber = res.data.whatsappNumber;
      const message = createWhatsAppMessage();

      clearCart();

      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
    } catch (error) {
      alert("Order failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf7f2] px-5 py-16">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      <div className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

      <section className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            Almost Yours
          </p>

          <h1 className="mt-2 font-serif text-6xl text-red-950">
            Checkout
          </h1>

          <p className="mt-4 text-gray-500">
            Complete your details and place your order through WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"
        >
          {/* Delivery Details */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border-[24px] border-rose-100/70" />

              <h2 className="font-serif text-4xl text-red-950">
                Delivery Details
              </h2>

              <p className="mt-3 text-gray-500">
                We will confirm payment and delivery manually on WhatsApp.
              </p>

              <div className="relative z-10 mt-8 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-red-950">
                    Full Name
                  </label>

                  <input
                    name="customerName"
                    placeholder="Enter your full name"
                    value={form.customerName}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-red-950">
                    WhatsApp Number
                  </label>

                  <input
                    name="phone"
                    placeholder="Enter your WhatsApp number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-red-950">
                    Full Delivery Address
                  </label>

                  <textarea
                    name="address"
                    placeholder="House no, street, city, state, pincode"
                    value={form.address}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full resize-none rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
              <div className="pointer-events-none absolute -left-16 -bottom-16 h-52 w-52 rounded-full border-[28px] border-[#f0dfc8]/80" />

              <h2 className="font-serif text-4xl text-red-950">
                Order Summary
              </h2>

              <div className="relative z-10 mt-7 space-y-4">
                {cartItems.length === 0 ? (
                  <p className="text-gray-500">Your cart is empty.</p>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="flex gap-4 rounded-3xl border border-[#eadcc8] bg-[#f8efe2]/70 p-4"
                    >
                      <img
                        src={item.images?.[0] || "https://placehold.co/600x800"}
                        alt={item.name}
                        className="h-20 w-20 rounded-2xl object-cover"
                      />

                      <div className="flex-1">
                        <p className="font-serif text-xl font-semibold text-red-950">
                          {item.name}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Qty: {item.quantity}
                        </p>

                        <p className="mt-2 text-sm font-semibold text-red-950">
                          ₹{(item.discountPrice || item.price) * item.quantity}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="relative z-10 mt-6 border-t border-[#eadcc8] pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm uppercase tracking-[0.25em] text-red-900/60">
                    Total
                  </span>

                  <span className="font-serif text-4xl font-semibold text-red-950">
                    ₹{totalAmount}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading || cartItems.length === 0}
                  className="mt-7 w-full rounded-full bg-green-700 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(21,128,61,0.25)] transition-all hover:-translate-y-1 hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none"
                >
                  {loading ? "Placing Order..." : "Place Order on WhatsApp"}
                </button>

                <p className="mt-4 text-center text-xs leading-6 text-gray-500">
                  After placing the order, WhatsApp will open with your order
                  details for manual confirmation.
                </p>
              </div>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Checkout;