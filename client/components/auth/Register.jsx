import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  LockKeyhole,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  UserRound,
  Store,
  CheckCircle2,
} from "lucide-react";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    accountType: "customer",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!formData.terms) {
      setError("Please accept the Terms & Conditions.");
      return;
    }

    setSuccess(
      `Registration form completed successfully as ${formData.accountType}!`
    );
  };

  const selectAccountType = (type) => {
    setFormData((prev) => ({
      ...prev,
      accountType: type,
    }));

    setError("");
    setSuccess("");
  };

  return (
    <div className="min-h-screen bg-[#FFF9F3] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto grid min-h-[calc(100vh-56px)] max-w-[1450px] overflow-hidden rounded-[28px] bg-white shadow-2xl lg:grid-cols-2">

        {/* LEFT IMAGE SECTION */}
        <div className="relative hidden min-h-[850px] overflow-hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=90"
            alt="Elegant wedding celebration"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#260510]/95 via-[#260510]/35 to-[#260510]/20" />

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
                Begin Your Journey
              </span>
            </div>

            <h1 className="mb-5 font-serif text-5xl leading-tight">
              Your Story.
              <br />
              Your Dreams.
              <br />

              <span className="italic text-[#E5C47F]">
                Your Perfect Day.
              </span>
            </h1>

            <p className="max-w-md text-sm leading-7 text-white/80">
              Create your account and discover a world of beautiful
              possibilities. Let us help turn your wedding dreams
              into unforgettable memories.
            </p>

            <div className="mt-9 flex items-center gap-3">
              <div className="h-px w-12 bg-[#D6AD62]" />

              <Heart
                size={16}
                className="fill-[#D6AD62] text-[#D6AD62]"
              />

              <div className="h-px w-12 bg-[#D6AD62]" />
            </div>

            <p className="mt-4 font-serif text-lg italic text-[#E5C47F]">
              Every detail begins with a dream.
            </p>
          </div>
        </div>

        {/* RIGHT REGISTER SECTION */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">
          <div className="w-full max-w-md">

            {/* BRAND */}
            <Link to="/" className="mb-9 inline-flex items-center gap-3">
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
            <div className="mb-7">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#A77B3D]">
                Start Something Beautiful
              </p>

              <h1 className="font-serif text-4xl text-[#35272A] sm:text-5xl">
                Create Account
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#817477]">
                Join our community and take the first step
                towards your dream celebration.
              </p>
            </div>

            {/* REGISTRATION FORM */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#35272A]">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                  />

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#EADFD9] bg-[#FFFCF9] py-3.5 pl-12 pr-4 text-sm outline-none transition placeholder:text-[#B5A9A6] focus:border-[#A77B3D] focus:ring-2 focus:ring-[#D6AD62]/15"
                  />
                </div>
              </div>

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
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-[#EADFD9] bg-[#FFFCF9] py-3.5 pl-12 pr-4 text-sm outline-none transition placeholder:text-[#B5A9A6] focus:border-[#A77B3D] focus:ring-2 focus:ring-[#D6AD62]/15"
                  />
                </div>
              </div>

              {/* PHONE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#35272A]">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10-digit phone number"
                    maxLength={10}
                    className="w-full rounded-xl border border-[#EADFD9] bg-[#FFFCF9] py-3.5 pl-12 pr-4 text-sm outline-none transition placeholder:text-[#B5A9A6] focus:border-[#A77B3D] focus:ring-2 focus:ring-[#D6AD62]/15"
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
                    placeholder="Create a password"
                    className="w-full rounded-xl border border-[#EADFD9] bg-[#FFFCF9] py-3.5 pl-12 pr-12 text-sm outline-none transition placeholder:text-[#B5A9A6] focus:border-[#A77B3D] focus:ring-2 focus:ring-[#D6AD62]/15"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A8987]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#35272A]">
                  Confirm Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full rounded-xl border border-[#EADFD9] bg-[#FFFCF9] py-3.5 pl-12 pr-12 text-sm outline-none transition placeholder:text-[#B5A9A6] focus:border-[#A77B3D] focus:ring-2 focus:ring-[#D6AD62]/15"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A8987]"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* ACCOUNT TYPE */}
              <div>
                <label className="mb-3 block text-sm font-medium text-[#35272A]">
                  I want to join as
                </label>

                <div className="grid grid-cols-2 gap-3">

                  {/* CUSTOMER */}
                  <button
                    type="button"
                    onClick={() => selectAccountType("customer")}
                    className={`rounded-xl border p-4 text-left transition ${
                      formData.accountType === "customer"
                        ? "border-[#3B0718] bg-[#3B0718]/5"
                        : "border-[#EADFD9] bg-[#FFFCF9]"
                    }`}
                  >
                    <UserRound
                      size={21}
                      className={
                        formData.accountType === "customer"
                          ? "text-[#3B0718]"
                          : "text-[#A77B3D]"
                      }
                    />

                    <p className="mt-2 text-sm font-semibold text-[#35272A]">
                      Customer
                    </p>

                    <p className="mt-1 text-[10px] text-[#817477]">
                      Plan your wedding
                    </p>

                    {formData.accountType === "customer" && (
                      <CheckCircle2
                        size={17}
                        className="mt-2 text-[#3B0718]"
                      />
                    )}
                  </button>

                  {/* VENDOR */}
                  <button
                    type="button"
                    onClick={() => selectAccountType("vendor")}
                    className={`rounded-xl border p-4 text-left transition ${
                      formData.accountType === "vendor"
                        ? "border-[#3B0718] bg-[#3B0718]/5"
                        : "border-[#EADFD9] bg-[#FFFCF9]"
                    }`}
                  >
                    <Store
                      size={21}
                      className={
                        formData.accountType === "vendor"
                          ? "text-[#3B0718]"
                          : "text-[#A77B3D]"
                      }
                    />

                    <p className="mt-2 text-sm font-semibold text-[#35272A]">
                      Vendor
                    </p>

                    <p className="mt-1 text-[10px] text-[#817477]">
                      Offer your services
                    </p>

                    {formData.accountType === "vendor" && (
                      <CheckCircle2
                        size={17}
                        className="mt-2 text-[#3B0718]"
                      />
                    )}
                  </button>

                </div>
              </div>

              {/* TERMS */}
              <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-[#817477]">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#3B0718]"
                />

                <span>
                  I agree to the{" "}
                  <a href="#terms" className="font-semibold text-[#8B5260]">
                    Terms & Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#privacy" className="font-semibold text-[#8B5260]">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              {/* ERROR MESSAGE */}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-3 text-xs text-red-700"
                >
                  {error}
                </p>
              )}

              {/* SUCCESS MESSAGE */}
              {success && (
                <p
                  role="status"
                  className="rounded-lg bg-green-50 px-4 py-3 text-xs text-green-700"
                >
                  {success}
                </p>
              )}

              {/* REGISTER BUTTON */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#3B0718] py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#3B0718]/15 transition hover:bg-[#260510]"
              >
                Create My Account

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

            </form>

            {/* LOGIN LINK */}
            <div className="mt-7 border-t border-[#EFE6E1] pt-6 text-center">
              <p className="text-sm text-[#817477]">
                Already have an account?
              </p>

              <Link
                to="/login"
                className="mt-2 inline-flex items-center gap-2 font-semibold text-[#8B5260] transition hover:text-[#3B0718]"
              >
                Sign In
                <ArrowRight size={16} />
              </Link>
            </div>

            <p className="mt-8 text-center text-[10px] tracking-wide text-[#B5A9A6]">
              © {new Date().getFullYear()} Eternal Knot. Made with love.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;