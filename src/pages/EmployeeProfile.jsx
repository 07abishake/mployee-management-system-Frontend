import React, { useState } from "react";
import Sidebar from "../components/Slidebar";
import {
  FaUser,
  FaEnvelope,
  FaUserTie,
  FaBuilding,
  FaCamera,
  FaChartLine,
  FaCheckCircle,
  FaCalendarCheck,
} from "react-icons/fa";

function EmployeeProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "",
    department: user?.department || "IT",
    designation: user?.designation || "Software Developer",
    profilePic: user?.profilePic || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden">
        <div className="p-5 md:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">

            {/* Header Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                {/* Profile Image */}
                <div className="relative">
                  <img
                    src={profile.profilePic}
                    alt="profile"
                    className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-blue-500 object-cover"
                  />
                  <button className="absolute bottom-2 right-2 bg-blue-600 text-white p-2 md:p-3 rounded-full hover:bg-blue-700 transition-colors shadow-md">
                    <FaCamera className="text-sm" />
                  </button>
                </div>

                {/* User Details */}
                <div className="text-center md:text-left">
                  <h1 className="text-2xl md:text-4xl font-bold text-gray-800">{profile.name}</h1>
                  <p className="text-gray-500 mt-1 text-sm md:text-base">{profile.designation}</p>
                  <span className="inline-block mt-3 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium">
                    {profile.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Personal Information */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-5 pb-2 border-b border-gray-100">
                  Personal Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <FaUser className="text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Full Name</p>
                      <h3 className="font-semibold text-gray-800">{profile.name}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <FaEnvelope className="text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Email</p>
                      <h3 className="font-semibold text-gray-800">{profile.email}</h3>
                    </div>
                  </div>
                </div>
              </div>

              {/* Work Information */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-5 pb-2 border-b border-gray-100">
                  Work Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-50 rounded-lg">
                      <FaBuilding className="text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Department</p>
                      <h3 className="font-semibold text-gray-800">{profile.department}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-50 rounded-lg">
                      <FaUserTie className="text-purple-600" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Designation</p>
                      <h3 className="font-semibold text-gray-800">{profile.designation}</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-sm p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm">Tasks Completed</p>
                    <p className="text-3xl font-bold mt-1">25</p>
                  </div>
                  <div className="p-2 bg-white/20 rounded-full">
                    <FaCheckCircle className="text-xl" />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-sm p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">Attendance Rate</p>
                    <p className="text-3xl font-bold mt-1">95%</p>
                  </div>
                  <div className="p-2 bg-white/20 rounded-full">
                    <FaCalendarCheck className="text-xl" />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-sm p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm">Leave Taken</p>
                    <p className="text-3xl font-bold mt-1">4</p>
                  </div>
                  <div className="p-2 bg-white/20 rounded-full">
                    <FaChartLine className="text-xl" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeProfile;