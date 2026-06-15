import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Slidebar";
import {
  FaTasks,
  FaTrash,
  FaEdit,
  FaCheckCircle,
  FaPlus,
  FaSearch,
  FaFilter,
  FaUser,
  FaUserCircle,
  FaClipboardList,
  FaChartLine,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [showEmployeeDropdown, setShowEmployeeDropdown] = useState(false);
  const [employeeSearch, setEmployeeSearch] = useState("");
  const [fetchingEmployees, setFetchingEmployees] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const userInfo = user?.user || user;
  const isAdmin = userInfo?.role === "Admin";
  const isEmployee = userInfo?.role === "Employee";

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    assignedBy: "",
    priority: "Medium",
    status: "Pending",
  });

  useEffect(() => {
    fetchTasks();
    fetchEmployees();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await API.get("/tasks");
      console.log("Tasks response:", res.data);
      setTasks(res.data.task || []);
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
      assignedTo: employee.name,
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

    if (!formData.assignedTo) {
      alert("Please select an employee to assign the task");
      return;
    }

    try {
      const taskData = {
        ...formData,
        assignedBy: userInfo?.name,
      };

      if (editingId) {
        await API.put(`/tasks/${editingId}`, taskData);
        alert("Task Updated Successfully");
      } else {
        await API.post("/tasks", taskData);
        alert("Task Created Successfully");
      }

      setFormData({
        title: "",
        description: "",
        assignedTo: "",
        assignedBy: "",
        priority: "Medium",
        status: "Pending",
      });

      setEditingId(null);
      setShowForm(false);
      setEmployeeSearch("");
      fetchTasks();
    } catch (err) {
      console.log(err);
      alert("Operation Failed");
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setFormData({
      title: task.title,
      description: task.description,
      assignedTo: task.assignedTo,
      assignedBy: task.assignedBy,
      priority: task.priority,
      status: task.status,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete Task? This action cannot be undone.");
    if (!confirmDelete) return;

    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
      alert("Task Deleted Successfully");
    } catch (err) {
      console.log(err);
      alert("Failed to delete task");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      // Employees can only update status, not other fields
      await API.put(`/tasks/${id}`, { status });
      fetchTasks();
      alert(`Task marked as ${status}`);
    } catch (err) {
      console.log(err);
      alert("Failed to update status");
    }
  };

  const cancelForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      description: "",
      assignedTo: "",
      assignedBy: "",
      priority: "Medium",
      status: "Pending",
    });
    setShowForm(false);
    setShowEmployeeDropdown(false);
    setEmployeeSearch("");
  };

  const getPriorityStyle = (priority) => {
    if (priority === "High") return "bg-red-100 text-red-700";
    if (priority === "Medium") return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  const getStatusStyle = (status) => {
    if (status === "Completed") return "bg-green-100 text-green-700";
    if (status === "In Progress") return "bg-blue-100 text-blue-700";
    return "bg-yellow-100 text-yellow-700";
  };

  const roleBasedTasks = isAdmin
    ? tasks
    : tasks.filter((task) => {
        const assignedTo = task.assignedTo?.toLowerCase() || "";
        const userName = (userInfo?.name || userInfo?.email || "").toLowerCase();
        return assignedTo === userName;
      });

  const filteredTasks = roleBasedTasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesPriority = filterPriority === "all" || task.priority === filterPriority;
    const matchesStatus = filterStatus === "all" || task.status === filterStatus;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  const stats = {
    total: roleBasedTasks.length,
    completed: roleBasedTasks.filter((t) => t.status === "Completed").length,
    inProgress: roleBasedTasks.filter((t) => t.status === "In Progress").length,
    pending: roleBasedTasks.filter((t) => t.status === "Pending").length,
    high: roleBasedTasks.filter((t) => t.priority === "High").length,
  };

  const completionRate = stats.total > 0 ? ((stats.completed / stats.total) * 100).toFixed(1) : 0;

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
                  <div className="p-2 bg-purple-600 rounded-xl">
                    <FaTasks className="text-white text-xl" />
                  </div>
                  Task Management
                </h1>
                <p className="text-gray-500 text-sm mt-1">Create, assign and track team tasks</p>
              </div>
              {isAdmin && (
                <button
                  onClick={() => {
                    setEditingId(null);
                    setFormData({
                      title: "",
                      description: "",
                      assignedTo: "",
                      assignedBy: "",
                      priority: "Medium",
                      status: "Pending",
                    });
                    setShowForm(!showForm);
                    setShowEmployeeDropdown(false);
                  }}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors shadow-sm"
                >
                  <FaPlus className="text-sm" />
                  <span>{showForm ? "Cancel" : "Create Task"}</span>
                </button>
              )}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <p className="text-gray-500 text-sm">Total Tasks</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-green-500">
                <p className="text-gray-500 text-sm">Completed</p>
                <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-blue-500">
                <p className="text-gray-500 text-sm">In Progress</p>
                <p className="text-3xl font-bold text-blue-600">{stats.inProgress}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-yellow-500">
                <p className="text-gray-500 text-sm">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-red-500">
                <p className="text-gray-500 text-sm">High Priority</p>
                <p className="text-3xl font-bold text-red-600">{stats.high}</p>
              </div>
            </div>

            {/* Completion Rate Bar */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl shadow-sm p-5 mb-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Task Completion Rate</p>
                  <p className="text-3xl font-bold">{completionRate}%</p>
                </div>
                <div className="p-3 bg-white/20 rounded-full">
                  <FaChartLine className="text-2xl" />
                </div>
              </div>
              <div className="mt-3 w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white rounded-full h-2 transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                ></div>
              </div>
            </div>

            {/* Task Form - Only for Admin */}
            {isAdmin && showForm && (
              <div className="bg-white rounded-xl shadow-sm mb-6 border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {editingId ? "Update Task" : "Create New Task"}
                  </h2>
                  <button onClick={cancelForm} className="text-gray-400 hover:text-gray-600">
                    <FaTimes />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Task Title *</label>
                      <input
                        type="text"
                        name="title"
                        placeholder="Enter task title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <textarea
                        name="description"
                        placeholder="Enter task description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                      />
                    </div>
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To *</label>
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
                          className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowEmployeeDropdown(!showEmployeeDropdown)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          <FaChevronDown className="text-sm" />
                        </button>
                      </div>
                      
                      <input
                        type="hidden"
                        name="assignedTo"
                        value={formData.assignedTo}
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
                                className="w-full px-4 py-2 text-left hover:bg-purple-50 transition-colors flex items-center gap-2 border-b border-gray-100 last:border-0"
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
                      
                      {formData.assignedTo && (
                        <div className="mt-2 text-sm text-green-600 flex items-center gap-1">
                          <FaCheckCircle className="text-xs" />
                          Selected: {formData.assignedTo}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Priority *</label>
                      <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full bg-purple-600 text-white py-2.5 rounded-xl font-medium hover:bg-purple-700 transition-colors"
                      >
                        {editingId ? "Update Task" : "Create Task"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="relative flex-1">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="Search by task title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white"
                />
              </div>
              <div className="relative sm:w-48">
                <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white appearance-none cursor-pointer"
                >
                  <option value="all">All Priority</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div className="relative sm:w-48">
                <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none bg-white appearance-none cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              {loading ? (
                <div className="text-center py-16">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                  <p className="text-gray-500 mt-3">Loading tasks...</p>
                </div>
              ) : filteredTasks.length === 0 ? (
                <div className="text-center py-16">
                  <FaTasks className="text-gray-300 text-5xl mx-auto mb-4" />
                  <p className="text-gray-500">No tasks found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Title</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700 hidden lg:table-cell">Description</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Assigned To</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Priority</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                        <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredTasks.map((task) => (
                        <tr key={task._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                                <FaTasks className="text-purple-600 text-xs" />
                              </div>
                              <span className="font-medium text-gray-800">{task.title}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-500 max-w-[200px] truncate hidden lg:table-cell">
                            {task.description || "—"}
                          </td>
                          <td className="px-5 py-4">
                            <span className="text-sm text-gray-700">{task.assignedTo}</span>
                            <p className="text-xs text-gray-400">by {task.assignedBy}</p>
                          </td>
                          <td className="px-5 py-4">
                            <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${getPriorityStyle(task.priority)}`}>
                              {task.priority}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={task.status}
                              onChange={(e) => updateStatus(task._id, e.target.value)}
                              className={`px-3 py-1 text-xs font-medium rounded-full border-0 focus:ring-2 focus:ring-purple-500 ${getStatusStyle(task.status)}`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </td>
                          <td className="px-5 py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              {isAdmin && (
                                <>
                                  <button
                                    onClick={() => handleEdit(task)}
                                    className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                    title="Edit"
                                  >
                                    <FaEdit className="text-sm" />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(task._id)}
                                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                    title="Delete"
                                  >
                                    <FaTrash className="text-sm" />
                                  </button>
                                </>
                              )}
                              {!isAdmin && task.status !== "Completed" && (
                                <button
                                  onClick={() => updateStatus(task._id, "Completed")}
                                  className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                                  title="Mark Complete"
                                >
                                  <FaCheckCircle className="text-sm" />
                                </button>
                              )}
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

export default Tasks;