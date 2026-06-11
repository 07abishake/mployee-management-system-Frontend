import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [inputData, setInputData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    let isValid = true;
    const newErrors = { email: "", password: "" };

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!inputData.email) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(inputData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Password validation
    if (!inputData.password) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (inputData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    setInputData({
      ...inputData,
      [e.target.name]: e.target.value,
    });
    // Clear error for this field when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        inputData
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Login Successful");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Invalid Credentials");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-auto">

      {/* Left Hero Section - Hidden on mobile, visible from lg up */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#16135F] text-white items-center justify-center p-8">
        <div className="max-w-md px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Employee
            <br />
            Management System
          </h1>

          <p className="mt-6 md:mt-8 text-base md:text-lg text-gray-300 leading-relaxed">
            Streamline your workforce operations, track attendance,
            manage payroll and empower your team securely.
          </p>

          {/* Feature badges */}
          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-gray-300">Secure role-based access</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-gray-300">Real-time attendance tracking</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-gray-300">Automated payroll management</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Section - Full width on mobile, half on desktop */}
      <div className="w-full lg:w-1/2 bg-[#F7F8FA] flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md sm:max-w-lg lg:max-w-md xl:max-w-lg">

          {/* Mobile Header - Only visible on mobile/tablet */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-block p-3 bg-[#16135F]/10 rounded-full mb-4">
              <svg className="w-8 h-8 text-[#16135F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-[#16135F]">
              Employee Management
            </h1>
            <p className="text-gray-500 mt-1">Manage your team smarter</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-10">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Welcome Back
              </h2>
              <p className="mt-2 text-gray-500">
                Login to continue to your account
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
              {/* Email Field */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-medium text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  {errors.email && (
                    <span className="text-xs text-red-500">{errors.email}</span>
                  )}
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="john@company.com"
                  value={inputData.email}
                  onChange={handleChange}
                  className={`w-full h-12 sm:h-14 px-4 border rounded-xl bg-white outline-none transition-all focus:ring-2 focus:ring-[#16135F]/20 focus:border-[#16135F] ${
                    errors.email ? "border-red-500" : "border-gray-200"
                  }`}
                />
              </div>

              {/* Password Field */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-medium text-gray-700">
                    Password <span className="text-red-500">*</span>
                  </label>
                  {errors.password && (
                    <span className="text-xs text-red-500">{errors.password}</span>
                  )}
                </div>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={inputData.password}
                  onChange={handleChange}
                  className={`w-full h-12 sm:h-14 px-4 border rounded-xl bg-white outline-none transition-all focus:ring-2 focus:ring-[#16135F]/20 focus:border-[#16135F] ${
                    errors.password ? "border-red-500" : "border-gray-200"
                  }`}
                />
                <div className="flex justify-end mt-1">
                  <Link
                    to="/forgot-password"
                    className="text-xs text-[#16135F] hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full h-12 sm:h-14 rounded-xl bg-[#16135F] text-white font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg ${
                  isLoading 
                    ? "opacity-70 cursor-not-allowed" 
                    : "hover:bg-[#221f7f]"
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Logging in...
                  </div>
                ) : (
                  "Login"
                )}
              </button>
            </form>

            {/* Sign Up Link */}
            <p className="mt-6 text-center text-sm sm:text-base">
              Don't have an account?
              <Link
                to="/signup"
                className="ml-2 text-[#16135F] font-semibold hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Login;