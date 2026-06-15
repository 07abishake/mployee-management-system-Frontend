import { useState, useEffect } from "react";
import Sidebar from "../components/Slidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";
import {
  FaUsers,
  FaCalendarCheck,
  FaClipboardList,
  FaTasks,
  FaUserPlus,
  FaCheckCircle,
  FaClock,
  FaArrowUp,
  FaArrowDown,
  FaBuilding,
  FaChartLine,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";
import API from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState({
    employees: 0,
    attendance: 0,
    leaves: 0,
    tasks: 0,
  });

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "Admin";

  const [selectedPeriod, setSelectedPeriod] = useState("monthly");

  const employeeData = [
    { department: "Finance", count: 30, color: "#3B82F6", percentage: 25 },
    { department: "HR", count: 15, color: "#10B981", percentage: 12.5 },
    { department: "IT", count: 12, color: "#F59E0B", percentage: 10 },
    { department: "Marketing", count: 8, color: "#EF4444", percentage: 6.7 },
    { department: "Sales", count: 10, color: "#8B5CF6", percentage: 8.3 },
  ];

  const taskData = [
    { status: "Completed", value: 80, color: "#10B981" },
    { status: "Pending", value: 60, color: "#F59E0B" },
    { status: "In Progress", value: 40, color: "#3B82F6" },
    { status: "Not Started", value: 20, color: "#EF4444" },
  ];

  const attendanceTrend = [
    { month: "Jan", attendance: 92, target: 90 },
    { month: "Feb", attendance: 94, target: 92 },
    { month: "Mar", attendance: 96, target: 94 },
    { month: "Apr", attendance: 95, target: 95 },
    { month: "May", attendance: 97, target: 96 },
    { month: "Jun", attendance: 98, target: 97 },
  ];

  const recentActivities = [
    { id: 1, user: "", action: "Completed task: Client Meeting", time: "2 minutes ago", icon: FaCheckCircle, color: "text-green-500", bg: "bg-green-50" },
    { id: 2, user: "", action: "Submitted leave request (Annual Leave)", time: "15 minutes ago", icon: FaClipboardList, color: "text-blue-500", bg: "bg-blue-50" },
    { id: 3, user: "", action: "Marked attendance - Present", time: "1 hour ago", icon: FaCalendarCheck, color: "text-purple-500", bg: "bg-purple-50" },
    { id: 4, user: "", action: "New employee joined: Marketing Team", time: "2 hours ago", icon: FaUserPlus, color: "text-orange-500", bg: "bg-orange-50" },
    { id: 5, user: "", action: "Submitted weekly report", time: "3 hours ago", icon: FaTasks, color: "text-indigo-500", bg: "bg-indigo-50" },
  ];

  const departmentProgress = [
    { name: "Finance", progress: 85, color: "#3B82F6" },
    { name: "HR", progress: 92, color: "#10B981" },
    { name: "IT", progress: 78, color: "#F59E0B" },
    { name: "Marketing", progress: 88, color: "#EF4444" },
    { name: "Sales", progress: 95, color: "#8B5CF6" },
  ];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [employeesRes, leaveRes, taskRes, attendanceRes] = await Promise.all([
        API.get("/employees"),
        API.get("/leave"),
        API.get("/tasks"),
        API.get("/attendence"),
      ]);

      const employees = employeesRes.data.data || [];
      const leaves = leaveRes.data.data || [];
      const tasks = taskRes.data.task || [];
      const attendance = attendanceRes.data.data || attendanceRes.data.message || [];

      if (isAdmin) {
        setStats({
          employees: employees.length,
          attendance: attendance.length,
          leaves: leaves.filter((l) => l.status === "Pending").length,
          tasks: tasks.length,
        });
      } else {
        setStats({
          employees: 0,
          attendance: attendance.filter(
            (a) => a.employeeId === user.id || a.employeeId === user.name
          ).length,
          leaves: leaves.filter(
            (l) => l.employeeId === user.id || l.employeeId === user.name
          ).length,
          tasks: tasks.filter(
            (t) => t.assignedTo === user.name || t.assignedTo === user.id
          ).length,
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row bg-gray-50 dark:bg-gray-900 min-h-screen">
      <Sidebar />
      <div className="flex-1 min-h-screen overflow-x-hidden">
        <Navbar />
        
        <main className="p-4 sm:p-6 lg:p-8">
          {/* Welcome Section with Stats Overview */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white"
                >
                  Welcome back, {user?.name}!
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base"
                >
                  Here's what's happening with your organization today.
                </motion.p>
              </div>
              
              {/* Period Selector */}
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedPeriod("weekly")}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPeriod === "weekly"
                      ? "bg-[#16135F] text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Weekly
                </button>
                <button
                  onClick={() => setSelectedPeriod("monthly")}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPeriod === "monthly"
                      ? "bg-[#16135F] text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setSelectedPeriod("yearly")}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPeriod === "yearly"
                      ? "bg-[#16135F] text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>
          </div>

          {/* Stats Grid - Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {isAdmin && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 sm:p-3 bg-blue-100 rounded-xl">
                    <FaUsers className="text-blue-600 text-lg sm:text-xl" />
                  </div>
                  <span className="flex items-center gap-1 text-green-600 text-xs sm:text-sm font-medium">
                    <FaArrowUp className="text-xs" /> +12%
                  </span>
                </div>
                <h3 className="text-gray-500 text-xs sm:text-sm mb-1">Total Employees</h3>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800">{stats.employees}</p>
                <p className="text-gray-400 text-xs mt-2">vs last month</p>
              </div>
            )}

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 sm:p-3 bg-green-100 rounded-xl">
                  <FaCalendarCheck className="text-green-600 text-lg sm:text-xl" />
                </div>
                <span className="flex items-center gap-1 text-green-600 text-xs sm:text-sm font-medium">
                  <FaArrowUp className="text-xs" /> +5%
                </span>
              </div>
              <h3 className="text-gray-500 text-xs sm:text-sm mb-1">Attendance Rate</h3>
              <p className="text-2xl sm:text-3xl font-bold text-gray-800">{stats.attendance}%</p>
              <p className="text-gray-400 text-xs mt-2">vs last month</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 sm:p-3 bg-yellow-100 rounded-xl">
                  <FaClipboardList className="text-yellow-600 text-lg sm:text-xl" />
                </div>
                <span className="flex items-center gap-1 text-red-600 text-xs sm:text-sm font-medium">
                  <FaArrowDown className="text-xs" /> -3%
                </span>
              </div>
              <h3 className="text-gray-500 text-xs sm:text-sm mb-1">Pending Leaves</h3>
              <p className="text-2xl sm:text-3xl font-bold text-gray-800">{stats.leaves}</p>
              <p className="text-gray-400 text-xs mt-2">vs last month</p>
            </div>

            {/* Employee Specific Task Card */}
            {!isAdmin && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <FaTasks className="text-purple-600 text-2xl" />
                </div>
                <h3 className="text-gray-500 text-sm mt-3">My Tasks</h3>
                <p className="text-3xl font-bold">{stats.tasks}</p>
              </div>
            )}

            {isAdmin && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 sm:p-3 bg-purple-100 rounded-xl">
                    <FaTasks className="text-purple-600 text-lg sm:text-xl" />
                  </div>
                  <span className="flex items-center gap-1 text-green-600 text-xs sm:text-sm font-medium">
                    <FaArrowUp className="text-xs" /> +18%
                  </span>
                </div>
                <h3 className="text-gray-500 text-xs sm:text-sm mb-1">Active Tasks</h3>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800">{stats.tasks}</p>
                <p className="text-gray-400 text-xs mt-2">vs last month</p>
              </div>
            )}
          </div>

          {/* Charts Section - Only for Admin */}
          {isAdmin && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                {/* Department Distribution */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">Department Distribution</h3>
                    <FaBuilding className="text-gray-400" />
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={employeeData}
                        dataKey="count"
                        nameKey="department"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        labelLine={false}
                      >
                        {employeeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </motion.div>

                {/* Task Overview */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">Task Overview</h3>
                    <FaTasks className="text-gray-400" />
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={taskData} layout="vertical" margin={{ left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" />
                      <YAxis type="category" dataKey="status" width={80} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[0, 10, 10, 0]}>
                        {taskData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              </div>

              {/* Additional Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                {/* Attendance Trend */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">Attendance Trend</h3>
                    <FaChartLine className="text-gray-400" />
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <AreaChart data={attendanceTrend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[80, 100]} />
                      <Tooltip />
                      <Area type="monotone" dataKey="attendance" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                      <Line type="monotone" dataKey="target" stroke="#F59E0B" strokeDasharray="5 5" />
                      <Legend />
                    </AreaChart>
                  </ResponsiveContainer>
                </motion.div>

                {/* Department Performance */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">Department Performance</h3>
                    <FaChartLine className="text-gray-400" />
                  </div>
                  <div className="space-y-4">
                    {departmentProgress.map((dept, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-gray-700">{dept.name}</span>
                          <span className="text-gray-500">{dept.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full transition-all duration-500"
                            style={{ width: `${dept.progress}%`, backgroundColor: dept.color }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </>
          )}

          {/* Recent Activities Section - Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 sm:p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">Recent Activities</h3>
              <FaBell className="text-gray-400" />
            </div>
            <div className="grid grid-cols-1 gap-3">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200">
                    <div className={`p-2 rounded-full ${activity.bg} ${activity.color} shrink-0`}>
                      <Icon className="text-base sm:text-lg" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 dark:text-white text-sm sm:text-base truncate">
                        {activity.user}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                        {activity.action}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400 shrink-0 ml-2">{activity.time}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;