// src/pages/ReturnPolicy.tsx
const ReturnPolicy = () => {
  return (
    <main className="relative min-h-screen bg-[#faf7f2] px-5 py-20">
      <section className="mx-auto max-w-4xl rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.10)] md:p-12">
        <p className="font-handwritten text-4xl text-amber-700">
          Customer Care
        </p>

        <h1 className="mt-2 font-serif text-6xl text-red-950">
          Return Policy
        </h1>

        <div className="mt-8 space-y-6 text-gray-600 leading-8">
          <p>
            Returns are accepted only for damaged, defective, or incorrect
            products received by the customer.
          </p>

          <p>
            Please contact us within 24–48 hours of delivery with clear photos
            or videos of the product and packaging.
          </p>

          <p>
            Products must be unused, unwashed, and returned in their original
            packaging.
          </p>

          <p>
            Sarees damaged due to misuse, washing, or improper handling will not
            be eligible for return.
          </p>
        </div>
      </section>
    </main>
  );
};

export default ReturnPolicy;