import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { registerUser } from "../../api";
import { FaUserGraduate, FaEnvelope, FaLock, FaPhone, FaSchool, FaArrowRight } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import { BiLoaderAlt } from "react-icons/bi";
import FormInput from "../FormInput";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const [button, setbutton] = useState(false);
  const [apiError, setApiError] = useState(null);
  const {
    reset,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      classname: "",
      phonenumber: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (formData) => {
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setbutton(true);
    try {
      const { data } = await registerUser(formData);
      toast.success(data.message || "Registration successful!");
      const token = data?.token || data?.accessToken || data?.message?.accessToken;
      if (token) {
        localStorage.setItem("token", token);
      }
      const userEmail = data?.user?.email || formData.email;
      if (userEmail) {
        localStorage.setItem("userEmail", userEmail);
      }
      navigate("/onboarding");
      reset();
      setApiError(null);
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Registration failed. Please try again.";
      setApiError(errorMsg);
      toast.error(errorMsg);
      setbutton(false);
    }
  };

  const errorClass = "text-red-500 text-xs mt-1 pl-1";

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-dark-bg dark:via-dark-card dark:to-dark-bg">
      {/* Left Side - Visual Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-theme/90 to-emerald-700">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="relative z-10 text-center px-12">
          <div className="w-24 h-24 mx-auto mb-8 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-lg">
            <FaUserGraduate className="text-white text-5xl" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Join GreenIQ</h2>
          <p className="text-emerald-100 text-lg max-w-md mx-auto leading-relaxed">
            Create your account and unlock a world of interactive learning, expert mentorship, and smart assessments.
          </p>
          <div className="mt-12 space-y-4 text-left max-w-xs mx-auto">
            {[
              { icon: "🎓", text: "Access interactive courses" },
              { icon: "🤝", text: "Connect with expert mentors" },
              { icon: "📊", text: "Track your progress" },
              { icon: "🏆", text: "Compete on leaderboards" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90">
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Registration Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="lg:hidden w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-theme to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
              <FaUserGraduate className="text-white text-3xl" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Account</h1>
            <p className="text-gray-500 dark:text-dark-muted mt-2">
              Join the GreenIQ learning community
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-black/20 border border-gray-100 dark:border-dark-border p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <FormInput
                id="name"
                label="Full Name"
                type="text"
                icon={() => <FaUserGraduate className="text-sm" />}
                placeholder="Enter your full name"
                register={register("name", { required: "Name is required" })}
              />
              {errors.name && <p className={errorClass}>{errors.name.message}</p>}

              <FormInput
                id="classname"
                label="Class / Grade"
                type="text"
                icon={() => <FaSchool className="text-sm" />}
                placeholder="e.g., Class 10, Grade A"
                register={register("classname", { required: "Class is required" })}
              />
              {errors.classname && <p className={errorClass}>{errors.classname.message}</p>}

              <FormInput
                id="phonenumber"
                label="Phone Number"
                type="tel"
                icon={() => <FaPhone className="text-sm" />}
                placeholder="Enter 10-digit phone number"
                register={register("phonenumber", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Please enter a valid 10-digit phone number",
                  },
                })}
              />
              {errors.phonenumber && <p className={errorClass}>{errors.phonenumber.message}</p>}

              <FormInput
                id="email"
                label="Email Address"
                type="email"
                icon={() => <FaEnvelope className="text-sm" />}
                placeholder="you@example.com"
                register={register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email",
                  },
                })}
              />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}

              <FormInput
                id="password"
                label="Password"
                type="password"
                icon={() => <FaLock className="text-sm" />}
                placeholder="Create a password (min. 6 characters)"
                register={register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />
              {errors.password && <p className={errorClass}>{errors.password.message}</p>}

              <FormInput
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                icon={() => <FaLock className="text-sm" />}
                placeholder="Re-enter your password"
                register={register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) => value === password || "Passwords do not match",
                })}
                showPassword={showConfirmPassword}
                onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
              />
              {errors.confirmPassword && <p className={errorClass}>{errors.confirmPassword.message}</p>}

              {/* API Error */}
              {apiError && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                  <p className="text-red-600 dark:text-red-400 text-sm text-center">{apiError}</p>
                </div>
              )}

              {/* Submit Button */}
              {!button ? (
                <button
                  type="submit"
                  className="w-full py-3 px-6 bg-gradient-to-r from-theme to-emerald-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-theme focus:outline-none focus:ring-2 focus:ring-theme/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-theme/25 flex items-center justify-center gap-2 group"
                >
                  <span>Create Account</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <div className="flex justify-center py-2">
                  <BiLoaderAlt className="animate-spin text-2xl text-theme" />
                </div>
              )}
            </form>
          </div>

          {/* Sign In Link */}
          <div className="text-center mt-6">
            <p className="text-gray-500 dark:text-dark-muted">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-theme hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>

          {/* Footer Links */}
          <div className="flex justify-center gap-6 mt-8 text-xs text-gray-400 dark:text-dark-muted">
            <Link to="/" className="hover:text-theme transition-colors">Home</Link>
            <Link to="/about" className="hover:text-theme transition-colors">About</Link>
            <Link to="/contact" className="hover:text-theme transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
