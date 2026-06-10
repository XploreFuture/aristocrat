import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import logo from "../assets/Aristocrat.png";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Sarees", path: "/sarees" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const customerCare = [
    { name: "Shipping Policy", path: "/shipping" },
    { name: "Return Policy", path: "/returns" },
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms", path: "/terms-and-conditions" },
  ];

  const socials = [
    { icon: FaInstagram, url: "https://instagram.com" },
    { icon: FaFacebookF, url: "https://facebook.com" },
    { icon: FaWhatsapp, url: "https://wa.me/91XXXXXXXXXX" },
  ];

  return (
    <footer className="relative mt-24 overflow-hidden bg-[#faf7f2] px-5 pb-8 pt-20">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:20px_20px]" />

      <div className="relative z-10 mx-auto max-w-7xl overflow-hidden rounded-[34px] border border-[#e7d9c5] bg-[#fffdf8] shadow-[0_24px_70px_rgba(80,35,10,0.10)]">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#f2e4cf] blur-3xl opacity-70" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#ead6bd] blur-3xl opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-8 h-28 w-60 -translate-x-1/2 rounded-full bg-white/70 blur-2xl" />

        <div className="relative grid gap-12 px-6 py-14 md:px-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4">
              <img
                src={logo}
                alt="Aristocrat Handloom"
                className="h-16 w-auto object-contain"
              />

              <div>
                <p className="font-handwritten text-2xl leading-none text-amber-700">
                  Since 1972
                </p>

                <h2 className="mt-1 font-serif text-3xl font-semibold leading-none text-red-950 md:text-4xl">
                  Aristocrat Handloom
                </h2>
              </div>
            </div>

            <p className="mt-6 max-w-md text-[15px] leading-8 text-gray-600">
              Elegant sarees woven with tradition, grace, and timeless Indian
              craftsmanship. Every drape carries a story of heritage.
            </p>

            <div className="mt-7 flex gap-4">
              {socials.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#eadcc8] bg-[#f7efe3] text-lg text-red-950 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-red-950 hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-serif text-2xl font-semibold text-red-950">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">
              {quickLinks.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="group flex items-center gap-3 text-sm font-medium text-gray-600 transition-all duration-300 hover:translate-x-1 hover:text-red-900"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-900/70 transition-all group-hover:w-4" />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-6 font-serif text-2xl font-semibold text-red-950">
              Customer Care
            </h3>

            <div className="flex flex-col gap-4">
              {customerCare.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="group flex items-center gap-3 text-sm font-medium text-gray-600 transition-all duration-300 hover:translate-x-1 hover:text-red-900"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-900/70 transition-all group-hover:w-4" />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Heritage Banner */}
        <div className="relative mx-6 mb-8 rounded-[28px] border border-[#eadcc8] bg-gradient-to-r from-[#f8efe2] to-[#fffdf8] px-8 py-6 md:mx-12">
          <div className="grid gap-6 text-center md:grid-cols-3">
            <div>
              <h3 className="font-serif text-3xl text-red-950">50+</h3>
              <p className="text-sm text-gray-600">Years of Heritage</p>
            </div>

            <div>
              <h3 className="font-serif text-3xl text-red-950">500+</h3>
              <p className="text-sm text-gray-600">Exclusive Designs</p>
            </div>

            <div>
              <h3 className="font-serif text-3xl text-red-950">10K+</h3>
              <p className="text-sm text-gray-600">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="relative mx-6 mb-8 rounded-3xl border border-[#eadcc8] bg-[#f8efe2]/80 px-6 py-5 md:mx-12">
          <div className="grid gap-4 text-sm text-gray-600 md:grid-cols-3">
            <p>
              <span className="font-semibold text-red-950">Email:</span>{" "}
              hello@aristocrathandloom.com
            </p>

            <p>
              <span className="font-semibold text-red-950">WhatsApp:</span>{" "}
              +91 XXXXX XXXXX
            </p>

            <p>
              <span className="font-semibold text-red-950">Location:</span>{" "}
              India
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative border-t border-[#eadcc8] px-8 py-7 text-center md:px-12">
          <div className="mx-auto mb-6 h-px w-40 bg-gradient-to-r from-transparent via-amber-600 to-transparent" />

          <p className="font-handwritten text-2xl text-amber-700">
            Crafted With Heritage
          </p>

          <p className="mt-2 text-sm text-gray-500">
            © {new Date().getFullYear()} Aristocrat Handloom. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;