import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Slidebar";
import {
  FaTrash,
  FaCheck,
  FaTimes,
  FaClipboardList,
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaUser,
  FaComment,
  FaPlus,
} from "react-icons/fa";

function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Get user from localStorage
  const user = React.useMemo(() => {
    try {
      const userData = localStorage.getItem("user");
      return userData ? JSON.parse(userData) : null;
    } catch (err) {
      console.error("Error parsing user data:", err);
      return null;
    }
  }, []);

  const isAdmin = user?.role === "Admin";
  const isEmployee = user?.role === "Employee";

  const [formData, setFormData] = useState({
    employeeId: user?.id || user?.name || "",
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  useEffect(() => {
    if (user) {
      fetchLeaves();
    } else {
      setError("Please login to view leaves");
    }
  }, [user]);

  const fetchLeaves = async () => {
    setLoading(true);
    setError("");
    try {
      console.log("Fetching leaves with token...");
      const res = await API.get("/leave");
      console.log("API Response:", res.data);
      
      // Handle different response structures
      const leavesData = res.data.data || res.data.leaves || res.data || [];
      setLeaves(Array.isArray(leavesData) ? leavesData : []);
    } catch (err) {
      console.error("Error fetching leaves:", err);
      console.error("Error response:", err.response);
      console.error("Error message:", err.message);
      
      let errorMessage = "Failed to fetch leaves";
      if (err.response?.status === 401) {
        errorMessage = "Unauthorized. Please login again.";
        // Optionally redirect to login
        // window.location.href = "/login";
      } else if (err.response?.status === 400) {
        errorMessage = err.response?.data?.message || "Bad request. Please check your data.";
      } else if (err.response?.status === 500) {
        errorMessage = "Server error. Please try again later.";
      }
      
      setError(errorMessage);
      setLeaves([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitLeave = async (e) => {
    e.preventDefault();
    setError("");

    // Validate dates
    if (!formData.startDate || !formData.endDate) {
      setError("Please select both start and end dates");
      return;
    }

    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      setError("End date must be after start date");
      return;
    }

    try {
      const leaveData = {
        employeeId: isAdmin ? formData.employeeId : (user?.id || user?.name),
        leaveType: formData.leaveType,
        startDate: formData.startDate,
        endDate: formData.endDate,
        reason: formData.reason,
        status: "Pending",
      };

      console.log("Submitting leave data:", leaveData);
      const response = await API.post("/leave", leaveData);
      console.log("Submit response:", response.data);

      alert("Leave Applied Successfully");

      setFormData({
        employeeId: user?.id || user?.name || "",
        leaveType: "",
        startDate: "",
        endDate: "",
        reason: "",
      });
      setShowForm(false);
      fetchLeaves();
    } catch (err) {
      console.error("Error submitting leave:", err);
      console.error("Error response:", err.response);
      
      const errorMsg = err.response?.data?.message || err.message || "Failed to apply for leave";
      setError(errorMsg);
      alert(`Failed to apply for leave: ${errorMsg}`);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/leave/${id}`, { status });
      fetchLeaves();
      alert(`Leave ${status} successfully`);
    } catch (err) {
      console.error("Error updating status:", err);
      setError(err.response?.data?.message || "Failed to update status");
      alert("Failed to update status");
    }
  };

  const deleteLeave = async (id) => {
    const confirmDelete = window.confirm("Delete Leave Request? This action cannot be undone.");
    if (!confirmDelete) return;

    try {
      await API.delete(`/leave/${id}`);
      fetchLeaves();
      alert("Leave request deleted successfully");
    } catch (err) {
      console.error("Error deleting leave:", err);
      setError(err.response?.data?.message || "Failed to delete leave");
      alert("Failed to delete leave");
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Approved") return "bg-green-500";
    if (status === "Rejected") return "bg-red-500";
    return "bg-yellow-500";
  };

  const roleFilteredLeaves = isAdmin
    ? leaves
    : leaves.filter((leave) => {
        const employeeId = leave.employeeId?.toLowerCase() || "";
        const userId = (user?.id || user?.name || "").toLowerCase();
        return employeeId === userId;
      });

  const filteredLeaves = roleFilteredLeaves.filter((leave) => {
    const matchesSearch = leave.employeeId?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === "all" || leave.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: roleFilteredLeaves.length,
    pending: roleFilteredLeaves.filter(l => l.status === "Pending").length,
    approved: roleFilteredLeaves.filter(l => l.status === "Approved").length,
    rejected: roleFilteredLeaves.filter(l => l.status === "Rejected").length,
  };

  if (!user) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <p className="text-red-600">Please login to view leaves</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden">
        <div className="p-5 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-3">
                  <div className="p-2 bg-indigo-600 rounded-xl">
                    <FaClipboardList className="text-white text-xl" />
                  </div>
                  Leave Management
                </h1>
                <p className="text-gray-500 text-sm mt-1">Manage and track employee leave requests</p>
              </div>
              <button
                onClick={() => {
                  setShowForm(!showForm);
                  setError("");
                }}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
              >
                <FaPlus className="text-sm" />
                <span>{showForm ? "Cancel" : "Apply Leave"}</span>
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600">
                <p className="font-medium">Error:</p>
                <p className="text-sm">{error}</p>
                <button 
                  onClick={fetchLeaves}
                  className="mt-2 text-sm text-red-700 underline"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <p className="text-gray-500 text-sm">Total Requests</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-yellow-500">
                <p className="text-gray-500 text-sm">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-green-500">
                <p className="text-gray-500 text-sm">Approved</p>
                <p className="text-3xl font-bold text-green-600">{stats.approved}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-red-500">
                <p className="text-gray-500 text-sm">Rejected</p>
                <p className="text-3xl font-bold text-red-600">{stats.rejected}</p>
              </div>
            </div>

            {/* Leave Application Form */}
            {showForm && (
              <div className="bg-white rounded-xl shadow-sm mb-6 border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800">Apply for Leave</h2>
                </div>
                <form onSubmit={submitLeave} className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Employee ID *</label>
                      <div className="relative">
                        <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="employeeId"
                          value={isAdmin ? formData.employeeId : (user?.id || user?.name || "")}
                          onChange={handleChange}
                          readOnly={!isAdmin}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-gray-50"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Leave Type *</label>
                      <select
                        name="leaveType"
                        value={formData.leaveType}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
                        required
                      >
                        <option value="">Select Leave Type</option>
                        <option value="Casual">Casual Leave</option>
                        <option value="Sick">Sick Leave</option>
                        <option value="Emergency">Emergency Leave</option>
                        <option value="Annual">Annual Leave</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Start Date *</label>
                      <div className="relative">
                        <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="date"
                          name="startDate"
                          value={formData.startDate}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">End Date *</label>
                      <div className="relative">
                        <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="date"
                          name="endDate"
                          value={formData.endDate}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2 lg:col-span-1">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Reason *</label>
                      <div className="relative">
                        <FaComment className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="reason"
                          placeholder="Enter reason for leave"
                          value={formData.reason}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                      >
                        Submit Request
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="relative flex-1">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="Search by Employee ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
                />
              </div>
              <div className="relative sm:w-56">
                <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white appearance-none cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              {loading ? (
                <div className="text-center py-16">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                  <p className="text-gray-500 mt-3">Loading...</p>
                </div>
              ) : filteredLeaves.length === 0 ? (
                <div className="text-center py-16">
                  <FaClipboardList className="text-gray-300 text-5xl mx-auto mb-4" />
                  <p className="text-gray-500">No leave requests found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Employee ID</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Leave Type</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Start Date</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">End Date</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700 hidden md:table-cell">Reason</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                        {isAdmin && (
                          <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredLeaves.map((leave) => (
                        <tr key={leave._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                <FaUser className="text-gray-500 text-xs" />
                              </div>
                              <span className="font-medium text-gray-800">{leave.employeeId}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                              {leave.leaveType}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">
                            {new Date(leave.startDate).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">
                            {new Date(leave.endDate).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-500 max-w-[200px] truncate hidden md:table-cell">
                            {leave.reason}
                          </td>
                          <td className="px-5 py-4">
                            <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full text-white ${getStatusStyle(leave.status)}`}>
                              {leave.status}
                            </span>
                          </td>
                          {isAdmin && (
                            <td className="px-5 py-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => updateStatus(leave._id, "Approved")}
                                  className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                                  title="Approve"
                                >
                                  <FaCheck className="text-sm" />
                                </button>
                                <button
                                  onClick={() => updateStatus(leave._id, "Rejected")}
                                  className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                  title="Reject"
                                >
                                  <FaTimes className="text-sm" />
                                </button>
                                <button
                                  onClick={() => deleteLeave(leave._id)}
                                  className="p-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                                  title="Delete"
                                >
                                  <FaTrash className="text-sm" />
                                </button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leaves;