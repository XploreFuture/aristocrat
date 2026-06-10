import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const login = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/");
    } catch (error) {
      alert("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-32 relative min-h-screen overflow-hidden bg-[#faf7f2] px-5 py-20">
      {/* Paper Texture */}
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(120,60,20,0.08)_1px,transparent_1px)] bg-[length:22px_22px]" />

      {/* Floral Blobs */}
      <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-rose-100 blur-3xl opacity-60" />
      <div className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-red-100 blur-3xl opacity-60" />

      <div className="relative z-10 mx-auto max-w-md">
        {/* Welcome Text */}
        <div className="mb-10 text-center">
          <p className="font-handwritten text-4xl text-amber-700">
            Welcome Back
          </p>

          <h1 className="mt-2 font-serif text-6xl text-red-950">
            Sign In
          </h1>

          <p className="mt-4 text-gray-500">
            Access your account and continue your handloom journey.
          </p>
        </div>

        {/* Paper Cut Card */}
        <div className="relative">
          {/* 3D Layer */}
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-[#d8c2a3]" />

          <div className="relative overflow-hidden rounded-[36px] border border-[#eadcc8] bg-[#fffdf8] p-8 shadow-[0_24px_70px_rgba(80,35,10,0.12)]">
            {/* Decorative Circle */}
            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[24px] border-rose-100/70" />

            <form onSubmit={login} className="relative z-10 space-y-6">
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
                  className="
                    w-full rounded-2xl
                    border border-[#eadcc8]
                    bg-[#fdfaf6]
                    px-5 py-4
                    outline-none
                    transition
                    focus:border-red-900
                    focus:ring-2
                    focus:ring-red-100
                  "
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-red-950">
                  Password
                </label>

                <input
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  onChange={handleChange}
                  required
                  className="
                    w-full rounded-2xl
                    border border-[#eadcc8]
                    bg-[#fdfaf6]
                    px-5 py-4
                    outline-none
                    transition
                    focus:border-red-900
                    focus:ring-2
                    focus:ring-red-100
                  "
                />
              </div>

              <button
                disabled={loading}
                className="
                  w-full rounded-full
                  bg-red-950
                  py-4
                  text-sm font-semibold
                  uppercase tracking-widest
                  text-white
                  shadow-[0_15px_30px_rgba(69,10,10,0.25)]
                  transition-all
                  hover:-translate-y-1
                  hover:bg-red-900
                "
              >
                {loading ? "Signing In..." : "Login"}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-500">
                Don't have an account?
              </p>

              <Link
                to="/register"
                className="
                  mt-2 inline-block
                  font-semibold
                  text-red-950
                  transition
                  hover:text-red-700
                "
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="mt-10 text-center">
          <p className="font-handwritten text-3xl text-amber-700">
            Crafted with Heritage
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;