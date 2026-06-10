// src/pages/ShippingPolicy.tsx
const ShippingPolicy = () => {
  return (
    <main className="relative min-h-screen bg-[#faf7f2] px-5 py-20">
      <section className="mx-auto max-w-4xl rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.10)] md:p-12">
        <p className="font-handwritten text-4xl text-amber-700">
          Delivery With Care
        </p>

        <h1 className="mt-2 font-serif text-6xl text-red-950">
          Shipping Policy
        </h1>

        <div className="mt-8 space-y-6 text-gray-600 leading-8">
          <p>
            We deliver Aristocrat Handloom sarees across India with safe and
            careful packaging.
          </p>

          <p>
            Orders are usually processed within 1–3 business days after order
            confirmation.
          </p>

          <p>
            Delivery time may vary depending on your location, courier partner,
            and availability of the product.
          </p>

          <p>
            Once your order is confirmed, our team may contact you through
            WhatsApp or phone for delivery updates.
          </p>
        </div>
      </section>
    </main>
  );
};

export default ShippingPolicy;