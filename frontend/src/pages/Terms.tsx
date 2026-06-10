// src/pages/Terms.tsx
const Terms = () => {
  return (
    <main className="relative min-h-screen bg-[#faf7f2] px-5 py-20">
      <section className="mx-auto max-w-4xl rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.10)] md:p-12">
        <p className="font-handwritten text-4xl text-amber-700">
          Store Guidelines
        </p>

        <h1 className="mt-2 font-serif text-6xl text-red-950">
          Terms & Conditions
        </h1>

        <div className="mt-8 space-y-6 text-gray-600 leading-8">
          <p>
            By using Aristocrat Handloom, you agree to our website terms and
            shopping policies.
          </p>

          <p>
            Product colors may slightly vary due to lighting, photography, and
            screen settings.
          </p>

          <p>
            Orders placed through the website or WhatsApp are confirmed manually
            by our team.
          </p>

          <p>
            Prices, availability, offers, and policies may change without prior
            notice.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Terms;