// src/pages/PrivacyPolicy.tsx
const PrivacyPolicy = () => {
  return (
    <main className="relative min-h-screen bg-[#faf7f2] px-5 py-20">
      <section className="mx-auto max-w-4xl rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.10)] md:p-12">
        <p className="font-handwritten text-4xl text-amber-700">
          Your Trust Matters
        </p>

        <h1 className="mt-2 font-serif text-6xl text-red-950">
          Privacy Policy
        </h1>

        <div className="mt-8 space-y-6 text-gray-600 leading-8">
          <p>
            Aristocrat Handloom respects your privacy and protects your personal
            information.
          </p>

          <p>
            We may collect your name, phone number, email, address, and order
            details only for order processing and customer support.
          </p>

          <p>
            We do not sell or share your personal information with third parties
            for marketing purposes.
          </p>

          <p>
            Your information may be used to contact you regarding your orders,
            delivery updates, or customer service requests.
          </p>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;