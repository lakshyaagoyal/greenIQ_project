import { TextField } from "@mui/material";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { registerUser } from "../../api";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useNavigate } from "react-router";
import Loading from "../Loading";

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
    setValue,
    formState: { errors, isSubmitting },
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
      navigate("/login");
      reset();
      setApiError(null);
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Registration failed. Please try again.";
      setApiError(errorMsg);
      toast.error(errorMsg);
      setbutton(false);
    }
  };

  return (
    <div className="flex">
      <div className="hidden lg:block w-1/2 h-screen bg-blue-400">
        <img
          className="object-cover h-full w-full"
          src="https://newlookschool.com/wp-content/uploads/2021/08/Knolage-and-Learning.jpg"
          alt="Learning"
        />
      </div>
      <div className="flex lg:w-1/2 sm:w-full h-screen justify-center p-20">
        <div className="flex flex-col">
          <p className="text-gray-500">New User? </p>
          <h1 className="font-bold text-3xl font-mono">Register</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-5 my-10">
              <div>
                <TextField
                  label="Name"
                  variant="outlined"
                  className="w-full rounded-lg"
                  required
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm italic">{errors.name.message}</p>
                )}
              </div>
              <div>
                <TextField
                  label="Class"
                  variant="outlined"
                  className="w-full rounded-lg"
                  required
                  {...register("classname", { required: "Class is required" })}
                />
                {errors.classname && (
                  <p className="text-red-500 text-sm italic">{errors.classname.message}</p>
                )}
              </div>
              <div>
                <TextField
                  label="Phone Number"
                  variant="outlined"
                  className="w-full rounded-lg"
                  required
                  {...register("phonenumber", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Please enter a valid 10-digit phone number",
                    },
                  })}
                />
                {errors.phonenumber && (
                  <p className="text-red-500 text-sm italic">{errors.phonenumber.message}</p>
                )}
              </div>
              <div>
                <TextField
                  label="Email"
                  variant="outlined"
                  className="w-full rounded-lg"
                  required
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm italic">{errors.email.message}</p>
                )}
              </div>
              <div className="relative">
                <TextField
                  label="Password"
                  variant="outlined"
                  className="w-full rounded-lg"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter a password"
                  required
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-8 right-1 translate-x-[-50%] translate-y-[-50%] hover:cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <AiFillEye size={20} />
                  ) : (
                    <AiFillEyeInvisible size={20} />
                  )}
                </button>
                {errors.password && (
                  <p className="text-red-500 text-sm italic">{errors.password.message}</p>
                )}
              </div>
              <div className="relative">
                <TextField
                  label="Confirm Password"
                  variant="outlined"
                  className="w-full rounded-lg"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  required
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) => value === password || "Passwords do not match",
                  })}
                />
                <button
                  type="button"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  className="absolute top-8 right-1 translate-x-[-50%] translate-y-[-50%] hover:cursor-pointer"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <AiFillEye size={20} />
                  ) : (
                    <AiFillEyeInvisible size={20} />
                  )}
                </button>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm italic">{errors.confirmPassword.message}</p>
                )}
              </div>
            </div>
            {apiError && (
              <p className="text-red-500 text-sm text-center mb-2">{apiError}</p>
            )}
            <div className="flex mx-10 p-5">
              <p className="text-gray-500">Already have an account?</p>
              <p
                className="text-blue-500 hover:cursor-pointer"
                onClick={() => navigate("/login")}
              >
                Sign In
              </p>
            </div>
            {!button ? (
              <button
                disabled={isSubmitting}
                className="py-2 px-10 mx-24 my-4 bg-blue-400 text-white rounded-xl hover:bg-blue-500 hover:text-white hover:scale-110 duration-300"
              >
                Register
              </button>
            ) : (
              <Loading />
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
