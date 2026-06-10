import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf7f2] px-5 py-16">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

      <section className="relative z-10 mx-auto max-w-7xl">
        {/* Hero */}
        <div className="mb-20 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            Our Heritage
          </p>

          <h1 className="mt-2 font-serif text-6xl text-red-950 md:text-7xl">
            About Aristocrat Handloom
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Preserving the timeless beauty of Indian handloom traditions through
            carefully crafted sarees that celebrate heritage, elegance, and
            artistry.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[40px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[40px] border border-[#eadcc8] bg-white p-4 shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200"
                alt="Handloom Heritage"
                className="h-[650px] w-full rounded-[32px] object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-900/60">
              Our Story
            </p>

            <h2 className="mt-4 font-serif text-5xl text-red-950">
              A Legacy Woven Through Generations
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-gray-600">
              Aristocrat Handloom was founded with a simple mission — to
              preserve India's rich textile heritage while bringing timeless
              craftsmanship to modern wardrobes.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-gray-600">
              Every saree we offer reflects the dedication of skilled artisans
              who spend countless hours weaving intricate patterns, luxurious
              textures, and elegant designs inspired by Indian culture.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-gray-600">
              Our collections blend traditional weaving techniques with
              contemporary aesthetics, creating sarees that remain timeless for
              generations.
            </p>
          </div>
        </div>

        {/* Values */}
        <section className="mt-24">
          <div className="text-center">
            <p className="font-handwritten text-4xl text-amber-700">
              What We Believe
            </p>

            <h2 className="mt-2 font-serif text-5xl text-red-950">
              Our Values
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-[32px] border border-[#eadcc8] bg-white p-8 shadow-lg">
              <div className="text-5xl">🧵</div>

              <h3 className="mt-5 font-serif text-3xl text-red-950">
                Craftsmanship
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                Every saree is crafted with attention to detail, ensuring
                exceptional quality and elegance.
              </p>
            </div>

            <div className="rounded-[32px] border border-[#eadcc8] bg-white p-8 shadow-lg">
              <div className="text-5xl">🏛️</div>

              <h3 className="mt-5 font-serif text-3xl text-red-950">
                Heritage
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                We celebrate India's rich weaving traditions and preserve them
                for future generations.
              </p>
            </div>

            <div className="rounded-[32px] border border-[#eadcc8] bg-white p-8 shadow-lg">
              <div className="text-5xl">✨</div>

              <h3 className="mt-5 font-serif text-3xl text-red-950">
                Elegance
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                Our sarees are designed to make every woman feel confident,
                graceful, and timeless.
              </p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="mt-24">
          <div className="rounded-[40px] border border-[#eadcc8] bg-white p-10 shadow-lg">
            <div className="grid gap-8 text-center md:grid-cols-4">
              <div>
                <h3 className="font-serif text-6xl text-red-950">50+</h3>
                <p className="mt-2 text-gray-600">Years Heritage</p>
              </div>

              <div>
                <h3 className="font-serif text-6xl text-red-950">500+</h3>
                <p className="mt-2 text-gray-600">Designs</p>
              </div>

              <div>
                <h3 className="font-serif text-6xl text-red-950">100+</h3>
                <p className="mt-2 text-gray-600">Artisans</p>
              </div>

              <div>
                <h3 className="font-serif text-6xl text-red-950">10K+</h3>
                <p className="mt-2 text-gray-600">Happy Customers</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            Discover Elegance
          </p>

          <h2 className="mt-2 font-serif text-5xl text-red-950">
            Explore Our Collection
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Find the perfect saree crafted with heritage, beauty and timeless
            artistry.
          </p>

          <Link
            to="/sarees"
            className="mt-8 inline-flex rounded-full bg-red-950 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(69,10,10,0.25)] transition-all hover:-translate-y-1 hover:bg-red-900"
          >
            Shop Sarees
          </Link>
        </section>
      </section>
    </main>
  );
};

export default About;