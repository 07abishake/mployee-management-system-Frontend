import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Slidebar";
import { 
  FaEdit, FaTrash, FaPlus, FaSearch, FaUser, 
  FaEnvelope, FaBuilding, FaBriefcase, FaMoneyBill, 
  FaCalendarAlt, FaTimes, FaUsers, FaFilter, FaChevronDown,
  FaCheckCircle, FaUserCircle
} from "react-icons/fa";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [userSearch, setUserSearch] = useState("");
  const [fetchingUsers, setFetchingUsers] = useState(false);
  const [availableUsers, setAvailableUsers] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "Admin";

  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEmployees();
    fetchAvailableUsers();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await API.get("/employees");
      setEmployees(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableUsers = async () => {
    setFetchingUsers(true);
    try {
      const res = await API.get("/employees/getUserInfo");
      console.log("Available users data:", res.data);
      const usersData = res.data.UserInfo || res.data.data || res.data || [];
      setAvailableUsers(Array.isArray(usersData) ? usersData : []);
    } catch (err) {
      console.error("Error fetching users:", err);
      setAvailableUsers([]);
    } finally {
      setFetchingUsers(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUserSelect = (selectedUser) => {
    setFormData({
      ...formData,
      employeeId: selectedUser._id,
      name: selectedUser.name,
      email: selectedUser.email,
    });
    setShowUserDropdown(false);
    setUserSearch("");
  };

  const filteredUsers = availableUsers.filter(userData => 
    userData.name?.toLowerCase().includes(userSearch.toLowerCase()) ||
    userData.email?.toLowerCase().includes(userSearch.toLowerCase()) ||
    userData._id?.toLowerCase().includes(userSearch.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Please select a user from the dropdown");
      return;
    }

    try {
      if (editingId) {
        await API.put(`/employees/${editingId}`, formData);
        alert("Employee Updated Successfully");
      } else {
        await API.post("/employees", formData);
        alert("Employee Added Successfully");
      }

      setFormData({
        employeeId: "",
        name: "",
        email: "",
        department: "",
        designation: "",
        salary: "",
        joiningDate: "",
      });

      setEditingId(null);
      setShowForm(false);
      setUserSearch("");
      fetchEmployees();
    } catch (err) {
      console.log(err);
      alert("Operation Failed");
    }
  };

  const handleEdit = (employee) => {
    setEditingId(employee._id);
    setFormData({
      employeeId: employee.employeeId,
      name: employee.name,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
      salary: employee.salary,
      joiningDate: employee.joiningDate?.split("T")[0],
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete Employee? This action cannot be undone.");
    if (!confirmDelete) return;

    try {
      await API.delete(`/employees/${id}`);
      fetchEmployees();
      alert("Employee Deleted Successfully");
    } catch (err) {
      console.log(err);
      alert("Failed to delete employee");
    }
  };

  const cancelForm = () => {
    setEditingId(null);
    setFormData({
      employeeId: "",
      name: "",
      email: "",
      department: "",
      designation: "",
      salary: "",
      joiningDate: "",
    });
    setShowForm(false);
    setShowUserDropdown(false);
    setUserSearch("");
  };

  const getDepartmentColor = (dept) => {
    const colors = {
      "IT": "bg-blue-50 text-blue-700",
      "HR": "bg-green-50 text-green-700",
      "Finance": "bg-purple-50 text-purple-700",
      "Marketing": "bg-orange-50 text-orange-700",
      "Sales": "bg-red-50 text-red-700",
    };
    return colors[dept] || "bg-gray-100 text-gray-700";
  };

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = employee.name?.toLowerCase().includes(search.toLowerCase()) ||
                         employee.employeeId?.toLowerCase().includes(search.toLowerCase()) ||
                         employee.email?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterDepartment === "all" || employee.department === filterDepartment;
    return matchesSearch && matchesFilter;
  });

  const departments = ["all", ...new Set(employees.map(e => e.department))];

  const stats = {
    total: employees.length,
    totalSalary: employees.reduce((sum, e) => sum + (parseFloat(e.salary) || 0), 0),
    departments: new Set(employees.map(e => e.department)).size,
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden">
        <div className="p-5 md:p-6 lg:p-8">
          <div className="max-w-[1400px] mx-auto">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-3">
                  <div className="p-2 bg-blue-600 rounded-xl">
                    <FaUsers className="text-white text-xl" />
                  </div>
                  Employees Management
                </h1>
                <p className="text-gray-500 text-sm mt-1">Manage employee information and records</p>
              </div>
              <button
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    employeeId: "",
                    name: "",
                    email: "",
                    department: "",
                    designation: "",
                    salary: "",
                    joiningDate: "",
                  });
                  setShowForm(!showForm);
                  setShowUserDropdown(false);
                  setUserSearch("");
                }}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
              >
                <FaPlus className="text-sm" />
                <span>{showForm ? "Cancel" : "Add Employee"}</span>
              </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <p className="text-gray-500 text-sm mb-1">Total Employees</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <p className="text-gray-500 text-sm mb-1">Departments</p>
                <p className="text-3xl font-bold text-gray-800">{stats.departments}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <p className="text-gray-500 text-sm mb-1">Total Salary Budget</p>
                <p className="text-3xl font-bold text-gray-800">₹{stats.totalSalary.toLocaleString()}</p>
              </div>
            </div>

            {/* Employee Form */}
            {showForm && (
              <div className="bg-white rounded-xl shadow-sm mb-6 border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {editingId ? "Update Employee" : "Add New Employee"}
                  </h2>
                  <button onClick={cancelForm} className="text-gray-400 hover:text-gray-600">
                    <FaTimes />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {/* User Selection Dropdown */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select User *</label>
                      <div className="relative">
                        <FaUserCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg z-10" />
                        <input
                          type="text"
                          placeholder="Search user by name, email or ID..."
                          value={userSearch}
                          onChange={(e) => {
                            setUserSearch(e.target.value);
                            setShowUserDropdown(true);
                          }}
                          onFocus={() => setShowUserDropdown(true)}
                          className="w-full pl-12 pr-10 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowUserDropdown(!showUserDropdown)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          <FaChevronDown className="text-sm" />
                        </button>
                        
                        {/* User Dropdown */}
                        {showUserDropdown && (
                          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-80 overflow-y-auto">
                            {fetchingUsers ? (
                              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                                Loading users...
                              </div>
                            ) : filteredUsers.length > 0 ? (
                              filteredUsers.map((userData) => (
                                <button
                                  key={userData._id}
                                  type="button"
                                  onClick={() => handleUserSelect(userData)}
                                  className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-start gap-3 border-b border-gray-100 last:border-0"
                                >
                                  <FaUserCircle className="text-gray-400 text-xl mt-0.5" />
                                  <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-800">{userData.name}</p>
                                    <p className="text-xs text-gray-500">{userData.email}</p>
                                    <p className="text-xs text-gray-400">ID: {userData._id}</p>
                                    {userData.role && (
                                      <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full ${userData.role === "Admin" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-700"}`}>
                                        {userData.role}
                                      </span>
                                    )}
                                  </div>
                                </button>
                              ))
                            ) : (
                              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                                No users found
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      {formData.name && (
                        <div className="mt-2 text-sm text-green-600 flex items-center gap-1">
                          <FaCheckCircle className="text-xs" />
                          Selected: {formData.name} ({formData.email})
                        </div>
                      )}
                    </div>

                    {/* Employee ID - Auto-filled from selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Employee ID *</label>
                      <div className="relative">
                        <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="employeeId"
                          placeholder="Auto-filled from user ID"
                          value={formData.employeeId}
                          onChange={handleChange}
                          readOnly
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50"
                          required
                        />
                      </div>
                    </div>

                    {/* Name - Auto-filled from selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <div className="relative">
                        <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="name"
                          placeholder="Auto-filled from user"
                          value={formData.name}
                          onChange={handleChange}
                          readOnly
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50"
                          required
                        />
                      </div>
                    </div>

                    {/* Email - Auto-filled from selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <div className="relative">
                        <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="email"
                          name="email"
                          placeholder="Auto-filled from user"
                          value={formData.email}
                          onChange={handleChange}
                          readOnly
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Department *</label>
                      <div className="relative">
                        <FaBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <select
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white appearance-none"
                          required
                        >
                          <option value="">Select Department</option>
                          <option value="IT">IT</option>
                          <option value="HR">HR</option>
                          <option value="Finance">Finance</option>
                          <option value="Marketing">Marketing</option>
                          <option value="Sales">Sales</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Designation *</label>
                      <div className="relative">
                        <FaBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="designation"
                          placeholder="Software Engineer"
                          value={formData.designation}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Salary (₹) *</label>
                      <div className="relative">
                        <FaMoneyBill className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="number"
                          name="salary"
                          placeholder="50000"
                          value={formData.salary}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Joining Date *</label>
                      <div className="relative">
                        <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="date"
                          name="joiningDate"
                          value={formData.joiningDate}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors"
                      >
                        {editingId ? "Update Employee" : "Add Employee"}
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
                  placeholder="Search by Name, Email or Employee ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                />
              </div>
              <div className="relative sm:w-56">
                <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white appearance-none cursor-pointer"
                >
                  <option value="all">All Departments</option>
                  {departments.filter(d => d !== "all").map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              {loading ? (
                <div className="text-center py-16">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <p className="text-gray-500 mt-3">Loading employees...</p>
                </div>
              ) : filteredEmployees.length === 0 ? (
                <div className="text-center py-16">
                  <FaUsers className="text-gray-300 text-5xl mx-auto mb-4" />
                  <p className="text-gray-500">No employees found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Employee ID</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Email</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Department</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700 hidden lg:table-cell">Designation</th>
                        <th className="px-5 py-4 text-right text-sm font-semibold text-gray-700">Salary</th>
                        <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredEmployees.map((employee) => (
                        <tr key={employee._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center">
                                <FaUser className="text-blue-600 text-xs" />
                              </div>
                              <span className="font-medium text-gray-800">{employee.employeeId}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="font-medium text-gray-800">{employee.name}</span>
                          </td>
                          <td className="px-5 py-4">
                            <span className="text-sm text-gray-600">{employee.email}</span>
                          </td>
                          <td className="px-5 py-4">
                            <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${getDepartmentColor(employee.department)}`}>
                              {employee.department}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600 hidden lg:table-cell">
                            {employee.designation}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <span className="font-semibold text-gray-800">₹{parseFloat(employee.salary).toLocaleString()}</span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleEdit(employee)}
                                className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                title="Edit"
                              >
                                <FaEdit className="text-sm" />
                              </button>
                              <button
                                onClick={() => handleDelete(employee._id)}
                                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                title="Delete"
                              >
                                <FaTrash className="text-sm" />
                              </button>
                            </div>
                          </td>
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

export default Employees;