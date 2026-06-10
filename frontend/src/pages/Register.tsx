import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await API.post("/auth/register", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/");
    } catch (error) {
      alert("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-32 relative min-h-screen overflow-hidden bg-[#faf7f2] px-5 py-20">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

      <div className="relative z-10 mx-auto max-w-md">
        <div className="mb-10 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            Join Our Heritage
          </p>

          <h1 className="mt-2 font-serif text-6xl text-red-950">
            Create Account
          </h1>

          <p className="mt-4 text-gray-500">
            Start your handloom journey with Aristocrat Handloom.
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-[#d8c2a3]" />

          <div className="relative overflow-hidden rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[24px] border-rose-100/70" />
            <div className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full border-[26px] border-[#f0dfc8]/80" />

            <form onSubmit={register} className="relative z-10 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-red-950">
                  Full Name
                </label>

                <input
                  name="fullName"
                  placeholder="Enter your full name"
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-red-950">
                  Email Address
                </label>

                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-red-950">
                  Phone Number
                </label>

                <input
                  name="phone"
                  placeholder="Enter your phone number"
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-red-950">
                  Password
                </label>

                <input
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-[#eadcc8] bg-[#fdfaf6] px-5 py-4 outline-none transition focus:border-red-900 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <button
                disabled={loading}
                className="w-full rounded-full bg-red-950 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_15px_30px_rgba(69,10,10,0.25)] transition-all hover:-translate-y-1 hover:bg-red-900 disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none"
              >
                {loading ? "Creating Account..." : "Register"}
              </button>
            </form>

            <div className="relative z-10 mt-8 text-center">
              <p className="text-gray-500">Already have an account?</p>

              <Link
                to="/login"
                className="mt-2 inline-block font-semibold text-red-950 transition hover:text-red-700"
              >
                Login Here
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="font-handwritten text-3xl text-amber-700">
            Woven With Elegance
          </p>
        </div>
      </div>
    </main>
  );
};

export default Register;