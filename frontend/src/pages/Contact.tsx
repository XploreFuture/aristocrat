import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

const Contact = () => {
  const whatsappNumber = "919999999999";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf7f2] px-5 py-16">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

      <section className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            We Are Here
          </p>

          <h1 className="mt-2 font-serif text-6xl text-red-950">
            Contact Us
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Reach out for saree inquiries, orders, collaborations, or customer
            support.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)] md:p-10">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border-[24px] border-rose-100/70" />

              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-900/60">
                Get In Touch
              </p>

              <h2 className="mt-4 font-serif text-5xl text-red-950">
                Let's Connect
              </h2>

              <p className="mt-5 max-w-lg text-[15px] leading-8 text-gray-600">
                Have questions about our sarees or need assistance with your
                order? Our team is ready to help you with care.
              </p>

              <div className="mt-8 grid gap-5">
                <div className="rounded-3xl border border-[#eadcc8] bg-[#f8efe2] p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-red-900/60">
                    Phone
                  </p>
                  <p className="mt-2 font-semibold text-red-950">
                    +91 99999 99999
                  </p>
                </div>

                <div className="rounded-3xl border border-[#eadcc8] bg-[#f8efe2] p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-red-900/60">
                    Email
                  </p>
                  <p className="mt-2 font-semibold text-red-950">
                    info@aristocrathandloom.com
                  </p>
                </div>

                <div className="rounded-3xl border border-[#eadcc8] bg-[#f8efe2] p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-red-900/60">
                    Address
                  </p>
                  <p className="mt-2 font-semibold text-red-950">
                    Aristocrat Handloom, Balasore, Odisha, India
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#eadcc8] bg-[#f7efe3] text-xl text-red-950 transition-all hover:-translate-y-1 hover:bg-red-950 hover:text-white"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#eadcc8] bg-[#f7efe3] text-xl text-red-950 transition-all hover:-translate-y-1 hover:bg-red-950 hover:text-white"
                >
                  <FaFacebook />
                </a>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-green-200 bg-green-50 text-xl text-green-700 transition-all hover:-translate-y-1 hover:bg-green-700 hover:text-white"
                >
                  <FaWhatsapp />
                </a>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-green-700 px-7 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(21,128,61,0.25)] transition-all hover:-translate-y-1 hover:bg-green-800"
                >
                  <FaWhatsapp />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-[#d8c2a3]" />

            <div className="relative overflow-hidden rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)] md:p-10">
              <div className="pointer-events-none absolute -left-16 -bottom-16 h-52 w-52 rounded-full border-[28px] border-[#f0dfc8]/80" />

              <h3 className="font-serif text-5xl text-red-950">
                Send Message
              </h3>

              <p className="mt-3 text-gray-500">
                Fill out the form and we will get back to you soon.
              </p>

              <form className="relative z-10 mt-8 space-y-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                />

                <textarea
                  rows={5}
                  placeholder="Your Message"
                  className="w-full resize-none rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                />

                <button
                  type="submit"
                  className="w-full rounded-full bg-red-950 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(69,10,10,0.25)] transition-all hover:-translate-y-1 hover:bg-red-900"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="relative mt-14">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-[#d8c2a3]" />

          <div className="relative overflow-hidden rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-4 shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
            <iframe
              title="location"
              src="https://www.google.com/maps?q=Balasore,Odisha&output=embed"
              width="100%"
              height="450"
              loading="lazy"
              className="rounded-[28px]"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;