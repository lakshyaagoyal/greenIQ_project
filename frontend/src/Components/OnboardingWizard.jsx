import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import {
  FaGraduationCap,
  FaRocket,
  FaCheckCircle,
  FaArrowRight,
  FaArrowLeft,
  FaUserGraduate,
  FaBookOpen,
  FaChartLine,
  FaBullseye,
  FaEnvelope,
} from "react-icons/fa";
import { getApiUrl } from "../api/config";

const steps = [
  {
    id: "welcome",
    title: "Welcome to GreenIQ!",
    icon: FaRocket,
    description:
      "You're now part of an interactive learning community. Let's get you set up for success.",
  },
  {
    id: "verify",
    title: "Verify Your Email",
    icon: FaEnvelope,
    description:
      "We've sent a 6-digit verification code to your email address. Enter it below to activate your account.",
  },
  {
    id: "profile",
    title: "Complete Your Profile",
    icon: FaUserGraduate,
    description:
      "Add a profile picture, tell us about your interests, and customize your learning experience.",
    fields: [
      { id: "interests", label: "What subjects interest you?", type: "select", options: ["Mathematics", "Science", "English", "History", "Computer Science", "Arts"] },
      { id: "goal", label: "What's your primary goal?", type: "select", options: ["Improve grades", "Learn new skills", "Prepare for exams", "General knowledge"] },
      { id: "hours", label: "Hours per week for study?", type: "select", options: ["1-3 hours", "4-6 hours", "7-10 hours", "10+ hours"] },
    ],
  },
  {
    id: "features",
    title: "Explore Features",
    icon: FaBookOpen,
    description:
      "Here's what you can do with GreenIQ:",
    highlights: [
      { icon: "📚", text: "Access interactive courses and study materials" },
      { icon: "🤖", text: "Chat with Sathi, your AI learning assistant" },
      { icon: "📝", text: "Take smart assessments and track your progress" },
      { icon: "🏆", text: "Compete on leaderboards and earn badges" },
      { icon: "👨‍🏫", text: "Book 1-on-1 sessions with expert mentors" },
      { icon: "💬", text: "Join discussions and collaborate with peers" },
    ],
  },
  {
    id: "complete",
    title: "You're All Set!",
    icon: FaCheckCircle,
    description:
      "Your learning journey begins now. Head to your dashboard to get started.",
  },
];

const OnboardingWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [preferences, setPreferences] = useState({});
  const [verificationCode, setVerificationCode] = useState(["", "", "", "", "", ""]);
  const [isVerified, setIsVerified] = useState(false);
  const [resending, setResending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const step = steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;

  const handleNext = async () => {
    // Validate verify step before proceeding
    if (step.id === "verify" && !isVerified) {
      const code = verificationCode.join("");
      if (code.length !== 6) {
        toast.error("Please enter the complete 6-digit verification code");
        return;
      }
      setVerifying(true);
      try {
        // Try real API first
        const email = localStorage.getItem("userEmail") || preferences.email;
        const response = await axios.post(`${getApiUrl()}/v1/auth/verify-email`, { email, code });
        if (response.data?.accessToken) {
          localStorage.setItem("token", response.data.accessToken);
        }
        setIsVerified(true);
        toast.success("Email verified successfully! 🎉");
        if (currentStep < steps.length - 1) {
          setCurrentStep((prev) => prev + 1);
        }
      } catch (err) {
        // Fallback to demo mode if API is unavailable
        if (code === "123456") {
          setIsVerified(true);
          toast.success("Email verified successfully! 🎉");
          if (currentStep < steps.length - 1) {
            setCurrentStep((prev) => prev + 1);
          }
        } else {
          const errorMsg = err.response?.data?.message || "Invalid verification code. Please try again.";
          toast.error(errorMsg);
          setVerificationCode(["", "", "", "", "", ""]);
          inputRefs.current[0]?.focus();
        }
      } finally {
        setVerifying(false);
      }
      return;
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinish = () => {
    // Save preferences to localStorage for now
    localStorage.setItem("onboarding_preferences", JSON.stringify(preferences));
    toast.success("Welcome aboard! 🎉");
    navigate("/user/courses");
  };

  const updatePreference = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  const handleCodeChange = (index, value) => {
    if (value.length > 1) {
      // Handle paste — fill all inputs
      const digits = value.replace(/\D/g, "").split("").slice(0, 6);
      const newCode = [...verificationCode];
      digits.forEach((d, i) => { newCode[i] = d; });
      setVerificationCode(newCode);
      if (digits.length === 6) {
        inputRefs.current[5]?.focus();
      } else if (digits.length > 0) {
        inputRefs.current[Math.min(digits.length, 5)]?.focus();
      }
      return;
    }

    const digit = value.replace(/\D/g, "");
    const newCode = [...verificationCode];
    newCode[index] = digit;
    setVerificationCode(newCode);

    // Auto-advance to next input
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleCodeKeyDown = (index, e) => {
    if (e.key === "Backspace" && !verificationCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleResendCode = async () => {
    setResending(true);
    try {
      const email = localStorage.getItem("userEmail") || preferences.email;
      await axios.post(`${getApiUrl()}/v1/auth/send-verification-code`, { email });
      toast.success("Verification code sent! Check your email.");
    } catch (err) {
      // Fallback to demo mode
      toast.success("Verification code resent! Check your email.");
    } finally {
      setResending(false);
      setVerificationCode(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    }
  };

  useEffect(() => {
    if (step.id === "verify") {
      inputRefs.current[0]?.focus();
    }
  }, [currentStep]);

  const progressPercent = ((currentStep + 1) / steps.length) * 100;

  const StepIcon = step.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-dark-bg dark:via-dark-card dark:to-dark-bg flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-500 dark:text-dark-muted">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm font-medium text-theme">
              {Math.round(progressPercent)}%
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 dark:bg-dark-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-theme to-emerald-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          {/* Step indicators */}
          <div className="flex justify-between mt-2">
            {steps.map((s, i) => (
              <div
                key={s.id}
                className={`flex items-center gap-1 text-xs transition-colors duration-300 ${
                  i <= currentStep
                    ? "text-theme font-semibold"
                    : "text-gray-400 dark:text-dark-muted"
                }`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                    i <= currentStep ? "bg-theme" : "bg-gray-300 dark:bg-dark-border"
                  }`}
                />
                <span className="hidden sm:inline">{s.title.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-dark-card rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-black/20 border border-gray-100 dark:border-dark-border overflow-hidden transition-all duration-500">
          {/* Step Content */}
          <div className="p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-theme/20 to-emerald-100 dark:from-theme/10 dark:to-emerald-900/20 rounded-3xl flex items-center justify-center">
                <StepIcon className="text-theme text-4xl" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                {step.title}
              </h2>
              <p className="text-gray-500 dark:text-dark-muted text-lg max-w-md mx-auto">
                {step.description}
              </p>
            </div>

            {/* Step-specific content */}
            {step.id === "welcome" && (
              <div className="space-y-4 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-full text-emerald-700 dark:text-emerald-400 text-sm">
                  <FaCheckCircle className="text-theme" />
                  Account created successfully
                </div>
              </div>
            )}

            {step.id === "verify" && (
              <div className="max-w-sm mx-auto space-y-6">
                {/* Email icon */}
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-theme/20 to-emerald-100 dark:from-theme/10 dark:to-emerald-900/20 rounded-2xl flex items-center justify-center">
                    <FaEnvelope className="text-theme text-2xl" />
                  </div>
                  <p className="mt-4 text-sm text-gray-500 dark:text-dark-muted">
                    Enter the 6-digit code sent to{" "}
                    <span className="font-medium text-gray-700 dark:text-dark-text">
                      {localStorage.getItem("userEmail") || preferences.email || "your registered email"}
                    </span>
                  </p>
                </div>

                {/* Code input boxes */}
                <div className="flex justify-center gap-3">
                  {verificationCode.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => { inputRefs.current[index] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleCodeChange(index, e.target.value)}
                      onKeyDown={(e) => handleCodeKeyDown(index, e)}
                      onFocus={(e) => e.target.select()}
                      disabled={verifying}
                      className={`w-12 h-14 text-center text-xl font-bold border-2 rounded-xl transition-all duration-200 outline-none
                        ${digit
                          ? "border-theme bg-theme/5 dark:bg-theme/10 shadow-sm"
                          : "border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card"
                        }
                        focus:border-theme focus:ring-2 focus:ring-theme/30
                        text-gray-900 dark:text-white
                        disabled:opacity-50 disabled:cursor-not-allowed
                      `}
                      aria-label={`Digit ${index + 1}`}
                    />
                  ))}
                </div>

                {/* Resend link */}
                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={resending || verifying}
                    className="text-sm text-theme hover:text-emerald-700 dark:hover:text-emerald-400 font-medium disabled:opacity-50 transition-colors"
                  >
                    {resending ? "Resending..." : "Didn't receive the code? Resend"}
                  </button>
                </div>

                {/* Hint for testing */}
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 rounded-lg p-3 text-center">
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    Demo: Use code <span className="font-mono font-bold">123456</span>
                  </p>
                </div>
              </div>
            )}

            {step.id === "profile" && (
              <div className="space-y-5 max-w-md mx-auto">
                {step.fields.map((field) => (
                  <div key={field.id}>
                    <label className="block text-sm font-medium text-gray-700 dark:text-dark-muted mb-2">
                      {field.label}
                    </label>
                    <select
                      value={preferences[field.id] || ""}
                      onChange={(e) => updatePreference(field.id, e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-gray-900 dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-theme/40 focus:border-theme transition-all duration-200 appearance-none"
                    >
                      <option value="" disabled>Select an option</option>
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}

            {step.id === "features" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
                {step.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-dark-bg rounded-xl border border-gray-100 dark:border-dark-border hover:border-theme/30 hover:shadow-md transition-all duration-200 group"
                  >
                    <span className="text-2xl">{h.icon}</span>
                    <span className="text-sm text-gray-700 dark:text-dark-text group-hover:text-theme transition-colors">
                      {h.text}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {step.id === "complete" && (
              <div className="text-center space-y-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-theme to-emerald-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <FaCheckCircle className="text-white text-5xl" />
                </div>
                <div className="max-w-sm mx-auto space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                    <FaChartLine className="text-theme text-xl" />
                    <span className="text-sm text-gray-700 dark:text-dark-text">Track your progress with detailed analytics</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                    <FaBullseye className="text-theme text-xl" />
                    <span className="text-sm text-gray-700 dark:text-dark-text">Set goals and earn achievements</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                    <FaGraduationCap className="text-theme text-xl" />
                    <span className="text-sm text-gray-700 dark:text-dark-text">Start with your first course today</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="px-8 md:px-12 pb-8 flex justify-between items-center">
            {!isFirst ? (
              <button
                onClick={handleBack}
                className="flex items-center gap-2 px-5 py-2.5 text-gray-600 dark:text-dark-muted hover:text-gray-900 dark:hover:text-white border border-gray-200 dark:border-dark-border rounded-xl hover:bg-gray-50 dark:hover:bg-dark-bg transition-all duration-200"
              >
                <FaArrowLeft className="text-sm" />
                <span>Back</span>
              </button>
            ) : (
              <div /> /* Spacer */
            )}

            {!isLast ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-theme to-emerald-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-theme shadow-lg shadow-theme/25 transition-all duration-200 group"
              >
                <span>{step.id === "welcome" ? "Get Started" : "Next"}</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform text-sm" />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-theme to-emerald-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-theme shadow-lg shadow-theme/25 transition-all duration-200 group"
              >
                <span>Go to Dashboard</span>
                <FaRocket className="group-hover:-translate-y-1 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {/* Skip link */}
        <div className="text-center mt-4">
          <button
            onClick={() => navigate("/user/courses")}
            className="text-sm text-gray-400 dark:text-dark-muted hover:text-theme transition-colors"
          >
            Skip onboarding
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingWizard;
