import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();

  const [inputData, setInputData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: "", email: "", password: "", role: "" };

    // Name validation
    if (!inputData.name.trim()) {
      newErrors.name = "Full name is required";
      isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!inputData.email) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(inputData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Password validation (min 8 characters)
    if (!inputData.password) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (inputData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
      isValid = false;
    }

    // Role validation
    if (!inputData.role) {
      newErrors.role = "Please select a role";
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

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        inputData
      );

      alert("Registration Successful");
      navigate("/login");
    } catch (err) {
      console.log(err);
      alert("Registration Failed");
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
            Create your account and start managing employees,
            payroll, attendance and tasks efficiently.
          </p>

          {/* Feature badges for larger screens */}
          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-gray-300">Track attendance & leaves</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-gray-300">Assign tasks & monitor performance</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-gray-300">Role-based access control</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Section - Full width on mobile, half on desktop */}
      <div className="w-full lg:w-1/2 bg-[#F7F8FA] flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md sm:max-w-lg lg:max-w-md xl:max-w-lg">

          {/* Mobile Header - Only visible on mobile/tablet */}
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-bold text-[#16135F]">
              Employee Management
            </h1>
            <p className="text-gray-500 mt-2">Manage your team smarter</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-10">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Create Account
              </h2>
              <p className="mt-2 text-gray-500">
                Register to access the system
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-6 sm:mt-8 space-y-4 sm:space-y-5"
            >
              {/* Full Name Field */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-medium text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  {errors.name && (
                    <span className="text-xs text-red-500">{errors.name}</span>
                  )}
                </div>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={inputData.name}
                  onChange={handleChange}
                  className={`w-full h-12 sm:h-14 px-4 border rounded-xl bg-white outline-none transition-all focus:ring-2 focus:ring-[#16135F]/20 focus:border-[#16135F] ${
                    errors.name ? "border-red-500" : "border-gray-200"
                  }`}
                />
              </div>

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
                  placeholder="Min 8 characters"
                  value={inputData.password}
                  onChange={handleChange}
                  className={`w-full h-12 sm:h-14 px-4 border rounded-xl bg-white outline-none transition-all focus:ring-2 focus:ring-[#16135F]/20 focus:border-[#16135F] ${
                    errors.password ? "border-red-500" : "border-gray-200"
                  }`}
                />
                <p className="text-xs text-gray-400 mt-1">
                  Password must be at least 8 characters
                </p>
              </div>

              {/* Role Selection */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-medium text-gray-700">
                    Role <span className="text-red-500">*</span>
                  </label>
                  {errors.role && (
                    <span className="text-xs text-red-500">{errors.role}</span>
                  )}
                </div>
                <select
                  name="role"
                  value={inputData.role}
                  onChange={handleChange}
                  className={`w-full h-12 sm:h-14 px-4 border rounded-xl bg-white outline-none transition-all focus:ring-2 focus:ring-[#16135F]/20 focus:border-[#16135F] appearance-none cursor-pointer ${
                    errors.role ? "border-red-500" : "border-gray-200"
                  }`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke-width='1.5' stroke='%236B7280' class='w-6 h-6'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' /%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 1rem center",
                    backgroundSize: "1.25rem",
                  }}
                >
                  <option value="">Select Role</option>
                  <option value="Admin">Admin — Full system access</option>
                  <option value="HR">HR — Employees, leaves, attendance</option>
                  <option value="Manager">Manager — Tasks, attendance, reports</option>
                  <option value="Employee">Employee — Leave requests & profile</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-12 sm:h-14 rounded-xl bg-[#16135F] text-white font-semibold hover:bg-[#221f7f] transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
              >
                Create Account
              </button>
            </form>

            {/* Login Link */}
            <p className="mt-6 text-center text-sm sm:text-base">
              Already have an account?
              <Link
                to="/login"
                className="ml-2 text-[#16135F] font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default SignUp;