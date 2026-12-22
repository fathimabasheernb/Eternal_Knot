import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Backend authentication will be connected here.
    setError("Login authentication is not connected yet.");
  };

  return (
    <div className="min-h-screen bg-[#FFF9F3] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto grid min-h-[calc(100vh-56px)] max-w-[1450px] overflow-hidden rounded-[28px] bg-white shadow-2xl lg:grid-cols-2">

        {/* LEFT IMAGE SECTION */}
        <div className="relative hidden min-h-[750px] overflow-hidden lg:block">

          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=90"
            alt="Beautiful wedding celebration"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#260510]/95 via-[#260510]/30 to-[#260510]/20" />

          <Link
            to="/"
            className="absolute left-10 top-10 z-10 flex items-center gap-2 text-white"
          >
            <ArrowLeft size={19} />
            <span className="text-sm tracking-wide">Back to Home</span>
          </Link>

          <div className="absolute inset-x-0 bottom-0 z-10 p-12 text-white">

            <div className="mb-5 flex items-center gap-2 text-[#E5C47F]">
              <Sparkles size={18} />
              <span className="text-xs uppercase tracking-[4px]">
                Your Forever Begins Here
              </span>
            </div>

            <h1 className="mb-5 font-serif text-5xl leading-tight">
              Every Love Story
              <br />
              Deserves a
              <br />
              <span className="italic text-[#E5C47F]">
                Beautiful Beginning.
              </span>
            </h1>

            <p className="max-w-md text-sm leading-7 text-white/80">
              Welcome back to a place where dreams become plans
              and every little detail brings your perfect day closer.
            </p>

            <div className="mt-9 flex items-center gap-3">
              <div className="h-px w-12 bg-[#D6AD62]" />
              <Heart size={16} className="fill-[#D6AD62] text-[#D6AD62]" />
              <div className="h-px w-12 bg-[#D6AD62]" />
            </div>

            <p className="mt-4 font-serif text-lg italic text-[#E5C47F]">
              Made with love, planned with elegance.
            </p>
          </div>
        </div>

        {/* RIGHT LOGIN SECTION */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-16">

          <div className="w-full max-w-md">

            {/* BRAND */}
            <Link to="/" className="mb-12 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3B0718] text-[#D6AD62]">
                <Heart size={23} />
              </div>

              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-wide text-[#3B0718]">
                  Eternal Knot
                </h2>
                <p className="text-[9px] uppercase tracking-[3px] text-[#A77B3D]">
                  Weddings & Celebrations
                </p>
              </div>
            </Link>

            {/* HEADING */}
            <div className="mb-9">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[#A77B3D]">
                Welcome Back
              </p>

              <h1 className="font-serif text-4xl text-[#35272A] sm:text-5xl">
                Sign In
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#817477]">
                Continue your beautiful journey with us.
                Your dream wedding is waiting.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#35272A]">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    className="w-full rounded-xl border border-[#EADFD9] bg-[#FFFCF9] py-4 pl-12 pr-4 text-sm text-[#35272A] outline-none transition placeholder:text-[#B5A9A6] focus:border-[#A77B3D] focus:ring-2 focus:ring-[#D6AD62]/15"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#35272A]">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-[#EADFD9] bg-[#FFFCF9] py-4 pl-12 pr-12 text-sm text-[#35272A] outline-none transition placeholder:text-[#B5A9A6] focus:border-[#A77B3D] focus:ring-2 focus:ring-[#D6AD62]/15"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A8987] hover:text-[#3B0718]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* REMEMBER + FORGOT */}
              <div className="flex flex-wrap items-center justify-between gap-3">

                <label className="flex cursor-pointer items-center gap-2 text-xs text-[#817477]">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-4 w-4 accent-[#3B0718]"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setError("Password recovery will be available soon.")
                  }
                  className="text-xs font-semibold text-[#8B5260] transition hover:text-[#3B0718]"
                >
                  Forgot Password?
                </button>

              </div>

              {/* ERROR */}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-3 text-xs text-red-700"
                >
                  {error}
                </p>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#3B0718] py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#3B0718]/15 transition hover:bg-[#260510]"
              >
                Sign In to Your Account

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

            </form>

            {/* REGISTER LINK */}
            <div className="mt-9 border-t border-[#EFE6E1] pt-7 text-center">

              <p className="text-sm text-[#817477]">
                Don't have an account yet?
              </p>

              <Link
                to="/register"
                className="mt-2 inline-flex items-center gap-2 font-semibold text-[#8B5260] transition hover:text-[#3B0718]"
              >
                Create Your Account
                <ArrowRight size={16} />
              </Link>

            </div>

            <p className="mt-10 text-center text-[10px] tracking-wide text-[#B5A9A6]">
              © {new Date().getFullYear()} Eternal Knot. Made with love.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;