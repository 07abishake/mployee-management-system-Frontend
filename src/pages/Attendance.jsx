import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Slidebar";
import { FaTrash, FaCalendarCheck, FaSearch, FaFilter, FaUser, FaClock, FaCalendarAlt, FaPlus, FaChartBar, FaChevronDown, FaCheckCircle, FaUserCircle } from "react-icons/fa";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [showEmployeeDropdown, setShowEmployeeDropdown] = useState(false);
  const [employeeSearch, setEmployeeSearch] = useState("");
  const [fetchingEmployees, setFetchingEmployees] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const userInfo = user?.user || user;
  const isAdmin = userInfo?.role === "Admin";
  const isEmployee = userInfo?.role === "Employee";

  const [formData, setFormData] = useState({
    employeeId: "",
    checkIn: "",
    checkOut: "",
    status: "",
    date: "",
  });

  useEffect(() => {
    fetchAttendance();
    fetchEmployees();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const res = await API.get("/attendence");
      console.log("Attendance response:", res.data);
      setAttendance(res.data.message || res.data.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    setFetchingEmployees(true);
    try {
      const res = await API.get("/tasks/getUser");
      console.log("Employees data from getUser:", res.data);
      
      const employeesData = res.data.message || res.data.data || res.data || [];
      setEmployees(Array.isArray(employeesData) ? employeesData : []);
    } catch (err) {
      console.error("Error fetching employees:", err);
      setEmployees([]);
    } finally {
      setFetchingEmployees(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEmployeeSelect = (employee) => {
    setFormData({
      ...formData,
      employeeId: employee.name,
    });
    setShowEmployeeDropdown(false);
    setEmployeeSearch("");
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name?.toLowerCase().includes(employeeSearch.toLowerCase()) ||
    emp._id?.toLowerCase().includes(employeeSearch.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.employeeId) {
      alert("Please select an employee");
      return;
    }

    try {
      const attendanceData = {
        ...formData,
        employeeId: formData.employeeId
      };

      await API.post("/attendence", attendanceData);
      alert("Attendance Added Successfully");

      setFormData({
        employeeId: "",
        checkIn: "",
        checkOut: "",
        status: "",
        date: "",
      });
      setShowForm(false);
      setEmployeeSearch("");
      fetchAttendance();
    } catch (err) {
      console.log(err);
      alert("Failed to add attendance");
    }
  };

  const deleteAttendance = async (id) => {
    const confirmDelete = window.confirm("Delete Attendance Record?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/attendence/${id}`);
      fetchAttendance();
      alert("Attendance Record Deleted Successfully");
    } catch (err) {
      console.log(err);
      alert("Failed to delete attendance");
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Present") return "bg-green-500";
    if (status === "Absent") return "bg-red-500";
    return "bg-yellow-500";
  };

  const roleFilteredAttendance = isAdmin
    ? attendance
    : attendance.filter(
        (item) =>
          item.employeeId?.toLowerCase() === (userInfo?.name || userInfo?.id)?.toLowerCase()
      );

  const filteredAttendance = roleFilteredAttendance.filter((item) => {
    const matchesSearch = item.employeeId?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === "all" || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: roleFilteredAttendance.length,
    present: roleFilteredAttendance.filter(a => a.status === "Present").length,
    absent: roleFilteredAttendance.filter(a => a.status === "Absent").length,
    halfDay: roleFilteredAttendance.filter(a => a.status === "Half Day").length,
  };

  const attendanceRate = stats.total > 0 ? ((stats.present / stats.total) * 100).toFixed(1) : 0;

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
                  <div className="p-2 bg-green-600 rounded-xl">
                    <FaCalendarCheck className="text-white text-xl" />
                  </div>
                  Attendance Management
                </h1>
                <p className="text-gray-500 text-sm mt-1">Track and manage employee attendance records</p>
              </div>
              {isAdmin && (
                <button
                  onClick={() => {
                    setShowForm(!showForm);
                    setShowEmployeeDropdown(false);
                    setEmployeeSearch("");
                  }}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors shadow-sm"
                >
                  <FaPlus className="text-sm" />
                  <span>{showForm ? "Cancel" : "Mark Attendance"}</span>
                </button>
              )}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <p className="text-gray-500 text-sm">Total Records</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-green-500">
                <p className="text-gray-500 text-sm">Present</p>
                <p className="text-3xl font-bold text-green-600">{stats.present}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-red-500">
                <p className="text-gray-500 text-sm">Absent</p>
                <p className="text-3xl font-bold text-red-600">{stats.absent}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-yellow-500">
                <p className="text-gray-500 text-sm">Half Day</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.halfDay}</p>
              </div>
            </div>

            {/* Attendance Rate Card */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-sm p-6 mb-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Overall Attendance Rate</p>
                  <p className="text-3xl font-bold">{attendanceRate}%</p>
                </div>
                <div className="p-3 bg-white/20 rounded-full">
                  <FaChartBar className="text-white text-xl" />
                </div>
              </div>
            </div>

            {/* Attendance Form - Only for Admin */}
            {isAdmin && showForm && (
              <div className="bg-white rounded-xl shadow-sm mb-6 border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-800">Mark Attendance</h2>
                </div>
                <form onSubmit={handleSubmit} className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Employee *</label>
                      <div className="relative">
                        <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm z-10" />
                        <input
                          type="text"
                          placeholder="Search employee by name..."
                          value={employeeSearch}
                          onChange={(e) => {
                            setEmployeeSearch(e.target.value);
                            setShowEmployeeDropdown(true);
                          }}
                          onFocus={() => setShowEmployeeDropdown(true)}
                          className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowEmployeeDropdown(!showEmployeeDropdown)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          <FaChevronDown className="text-sm" />
                        </button>
                        
                        <input
                          type="hidden"
                          name="employeeId"
                          value={formData.employeeId}
                          onChange={handleChange}
                        />
                        
                        {showEmployeeDropdown && (
                          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                            {fetchingEmployees ? (
                              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                                Loading employees...
                              </div>
                            ) : filteredEmployees.length > 0 ? (
                              filteredEmployees.map((employee) => (
                                <button
                                  key={employee._id}
                                  type="button"
                                  onClick={() => handleEmployeeSelect(employee)}
                                  className="w-full px-4 py-2 text-left hover:bg-green-50 transition-colors flex items-center gap-2 border-b border-gray-100 last:border-0"
                                >
                                  <FaUserCircle className="text-gray-400" />
                                  <div>
                                    <p className="text-sm font-medium text-gray-800">{employee.name}</p>
                                  </div>
                                </button>
                              ))
                            ) : (
                              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                                No employees found
                              </div>
                            )}
                          </div>
                        )}
                        
                        {formData.employeeId && (
                          <div className="mt-2 text-sm text-green-600 flex items-center gap-1">
                            <FaCheckCircle className="text-xs" />
                            Selected: {formData.employeeId}
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Check In *</label>
                      <div className="relative">
                        <FaClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="datetime-local"
                          name="checkIn"
                          value={formData.checkIn}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Check Out *</label>
                      <div className="relative">
                        <FaClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="datetime-local"
                          name="checkOut"
                          value={formData.checkOut}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                      <div className="relative">
                        <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white"
                        required
                      >
                        <option value="">Select Status</option>
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Half Day">Half Day</option>
                      </select>
                    </div>
                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-2.5 rounded-xl font-medium hover:bg-green-700 transition-colors"
                      >
                        Save Attendance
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
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white"
                />
              </div>
              <div className="relative sm:w-56">
                <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white appearance-none cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Half Day">Half Day</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              {loading ? (
                <div className="text-center py-16">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                  <p className="text-gray-500 mt-3">Loading...</p>
                </div>
              ) : filteredAttendance.length === 0 ? (
                <div className="text-center py-16">
                  <FaCalendarCheck className="text-gray-300 text-5xl mx-auto mb-4" />
                  <p className="text-gray-500">No attendance records found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Employee ID</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Check In</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Check Out</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                        {isAdmin && (
                          <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Action</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredAttendance.map((item) => (
                        <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                <FaUser className="text-gray-500 text-xs" />
                              </div>
                              <span className="font-medium text-gray-800">{item.employeeId}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">
                            {new Date(item.checkIn).toLocaleString()}
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">
                            {new Date(item.checkOut).toLocaleString()}
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">
                            {new Date(item.date).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4">
                            <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full text-white ${getStatusStyle(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          {isAdmin && (
                            <td className="px-5 py-4 text-center">
                              <button
                                onClick={() => deleteAttendance(item._id)}
                                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                title="Delete"
                              >
                                <FaTrash className="text-sm" />
                              </button>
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

export default Attendance;