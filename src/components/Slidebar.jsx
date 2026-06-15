import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaUsers,
  FaTasks,
  FaClipboardList,
  FaCalendarCheck,
  FaSignOutAlt,
  FaUser,
  FaHome,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  const menuItems = [
    {
      path: "/dashboard",
      icon: FaHome,
      label: "Dashboard",
      roles: ["Admin", "Employee"],
    },

    {
      path: "/employees",
      icon: FaUsers,
      label: "Employees",
      roles: ["Admin"],
    },

    {
      path: "/tasks",
      icon: FaTasks,
      label: "Tasks",
      roles: ["Admin", "Employee"],
    },

    {
      path: "/leave",
      icon: FaClipboardList,
      label: "Leave",
      roles: ["Admin", "Employee"],
    },

    {
      path: "/attendance",
      icon: FaCalendarCheck,
      label: "Attendance",
      roles: ["Admin", "Employee"],
    },

    {
      path: "/profile",
      icon: FaUser,
      label: "Profile",
      roles: ["Admin", "Employee"],
    },
  ];

  const filteredMenu = menuItems.filter((item) =>
    item.roles.includes(user?.role)
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <div
      className={`${
        isCollapsed ? "w-20" : "w-64"
      } bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 relative flex flex-col min-h-screen shadow-2xl`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between p-6 border-b border-gray-700">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
            </div>

            <div>
              <h2 className="font-bold text-lg">
                EMS
              </h2>

              <p className="text-xs text-gray-400">
                {user?.role}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() =>
            setIsCollapsed(!isCollapsed)
          }
          className="p-2 rounded-lg hover:bg-gray-700"
        >
          {isCollapsed ? (
            <FaChevronRight />
          ) : (
            <FaChevronLeft />
          )}
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {filteredMenu.map((item) => {
          const Icon = item.icon;

          const isActive =
            location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center ${
                isCollapsed
                  ? "justify-center"
                  : "space-x-3"
              } px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg"
                  : "hover:bg-gray-700"
              }`}
            >
              <Icon
                className={`text-xl ${
                  isActive
                    ? "text-white"
                    : "text-gray-400 group-hover:text-white"
                }`}
              />

              {!isCollapsed && (
                <span
                  className={`font-medium ${
                    isActive
                      ? "text-white"
                      : "text-gray-300"
                  }`}
                >
                  {item.label}
                </span>
              )}

              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 rounded text-sm opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      {!isCollapsed && (
        <div className="px-4 py-3 border-t border-gray-700">
          <div className="bg-gray-700 rounded-xl p-3">
            <p className="font-medium">
              {user?.name}
            </p>

            <p className="text-xs text-gray-300 truncate">
              {user?.email}
            </p>
          </div>
        </div>
      )}

      {/* Logout */}
      <div className="p-4">
        <button
          onClick={logout}
          className={`flex items-center ${
            isCollapsed
              ? "justify-center"
              : "space-x-3"
          } w-full px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700 transition-all`}
        >
          <FaSignOutAlt />

          {!isCollapsed && (
            <span>Logout</span>
          )}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;