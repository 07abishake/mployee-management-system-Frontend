import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaUsers,
  FaTasks,
  FaClipboardList,
  FaCalendarCheck,
  FaSignOutAlt,
  FaUser,
  FaChartBar,
  FaCog,
  FaHome,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: "/dashboard", icon: FaHome, label: "Dashboard", roles: ["Admin", "HR", "Manager", "Employee"] },
    { path: "/employees", icon: FaUsers, label: "Employees", roles: ["Admin", "HR"] },
    { path: "/tasks", icon: FaTasks, label: "Tasks", roles: ["Admin", "Manager"] },
    { path: "/leave", icon: FaClipboardList, label: "Leave", roles: ["Admin", "HR", "Employee"] },
    { path: "/attendance", icon: FaCalendarCheck, label: "Attendance", roles: ["Admin", "HR", "Manager"] },
    { path: "/profile", icon: FaUser, label: "Profile", roles: ["Admin", "HR", "Manager", "Employee"] },
  ];

  const user = JSON.parse(localStorage.getItem("user"));
  const filteredMenu = menuItems.filter(item => item.roles.includes(user?.role));

  return (
    <div className={`${isCollapsed ? "w-20" : "w-64"} bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 relative flex flex-col min-h-screen shadow-2xl`}>
      {/* Logo Section */}
      <div className="flex items-center justify-between p-6 border-b border-gray-700">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="text-xl font-bold">EMS</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {filteredMenu.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center ${isCollapsed ? "justify-center" : "space-x-3"} px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg"
                  : "hover:bg-gray-700"
              }`}
            >
              <Icon className={`text-xl ${isActive ? "text-white" : "text-gray-400 group-hover:text-white"}`} />
              {!isCollapsed && <span className={`${isActive ? "text-white" : "text-gray-300"}`}>{item.label}</span>}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/login";
          }}
          className={`flex items-center ${isCollapsed ? "justify-center" : "space-x-3"} w-full px-4 py-3 rounded-lg hover:bg-red-600 transition-colors group`}
        >
          <FaSignOutAlt className="text-xl text-gray-400 group-hover:text-white" />
          {!isCollapsed && <span className="text-gray-300 group-hover:text-white">Logout</span>}
          {isCollapsed && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-red-600 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Logout
            </div>
          )}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;