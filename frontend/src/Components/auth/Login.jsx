import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api";
import toast from "react-hot-toast";
import { IoMdSchool } from "react-icons/io";
import { FaUserGraduate, FaEnvelope, FaLock } from "react-icons/fa";
import { RiAdminFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import FormInput from "../FormInput";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginRole, setLoginRole] = useState("student"); // "student" or "admin"
  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      const response = await loginUser({ email, password });
      const { data } = response;
      if (response.status === 200) {
        const token = data.message.accessToken;
        const user = data.message.user;
        localStorage.setItem("token", token);
        toast.success(`Welcome back, ${user.name}!`);

        if (user?.role === "admin") {
          navigate("/admin/dashboard", { replace: true });
        } else if (user?.role === "mentor") {
          navigate("/mentor/classroom", { replace: true });
        } else {
          navigate("/user/courses", { replace: true });
        }
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid email or password";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-dark-bg dark:via-gray-900 dark:to-dark-bg p-4 transition-colors duration-200">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="w-full max-w-[420px] relative z-10">
        {/* Logo Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg mb-4">
            <IoMdSchool className="text-white text-3xl" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-dark-text">
            Green<span className="text-green-600">IQ</span>
          </h1>
          <p className="text-gray-500 dark:text-dark-muted mt-1">Sign in to your account</p>
        </div>

        {/* Role Toggle */}
        <div className="flex bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-100 dark:border-dark-border p-1 mb-6">
          <button
            onClick={() => setLoginRole("student")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              loginRole === "student"
                ? "bg-green-600 text-white shadow-md"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <FaUserGraduate className="text-base" />
            Student
          </button>
          <button
            onClick={() => setLoginRole("admin")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              loginRole === "admin"
                ? "bg-green-600 text-white shadow-md"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <RiAdminFill className="text-base" />
            Admin/Staff
          </button>
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-xl border border-gray-100 dark:border-dark-border p-8 transition-colors duration-200">
          <form onSubmit={onSubmit} className="space-y-5">
            <FormInput
              id="email"
              label="Email Address"
              type="email"
              icon={() => <FaEnvelope className="text-sm" />}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />

            <FormInput
              id="password"
              label="Password"
              type="password"
              icon={() => <FaLock className="text-sm" />}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed text-base"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {loginRole === "admin" && (
            <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-xs text-amber-700 text-center">
                <strong>Admin:</strong> admin@greeniq.edu / password123
              </p>
            </div>
          )}

          {loginRole === "student" && (
            <div className="mt-4 space-y-1">
              <p className="text-xs text-gray-400 text-center">
                <strong>Student:</strong> alice@example.com / student123
              </p>
              <p className="text-xs text-gray-400 text-center">
                <strong>Mentor:</strong> sarah@greeniq.edu / mentor123
              </p>
            </div>
          )}
        </div>

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-gray-500 dark:text-dark-muted text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-green-600 font-semibold hover:text-green-700 transition-colors">
              Create one
            </Link>
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex justify-center gap-6 mt-4">
          <Link to="/" className="text-xs text-gray-400 hover:text-green-600 transition-colors">
            Home
          </Link>
          <Link to="/about" className="text-xs text-gray-400 hover:text-green-600 transition-colors">
            About
          </Link>
          <Link to="/contact" className="text-xs text-gray-400 hover:text-green-600 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
