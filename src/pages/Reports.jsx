import React, { useEffect, useState } from "react";
import API from "../services/api";

import {
  FaUsers,
  FaTasks,
  FaClipboardList,
  FaCalendarCheck,
} from "react-icons/fa";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

function Reports() {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [attendance, setAttendance] =
    useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const emp =
        await API.get("/employees");

      const task =
        await API.get("/tasks");

      const leave =
        await API.get("/leave");

      const attend =
        await API.get("/attendence");

      setEmployees(emp.data.data);
      setTasks(task.data.task);
      setLeaves(leave.data.data);
      setAttendance(attend.data.message);

    } catch (err) {
      console.log(err);
    }
  };

  const taskAnalytics = [
    {
      name: "Completed",
      value: tasks.filter(
        (t) =>
          t.status === "Completed"
      ).length,
    },
    {
      name: "Pending",
      value: tasks.filter(
        (t) =>
          t.status === "Pending"
      ).length,
    },
    {
      name: "In Progress",
      value: tasks.filter(
        (t) =>
          t.status === "In Progress"
      ).length,
    },
  ];

  const leaveAnalytics = [
    {
      name: "Approved",
      value: leaves.filter(
        (l) =>
          l.status === "Approved"
      ).length,
    },
    {
      name: "Rejected",
      value: leaves.filter(
        (l) =>
          l.status === "Rejected"
      ).length,
    },
    {
      name: "Pending",
      value: leaves.filter(
        (l) =>
          l.status === "Pending"
      ).length,
    },
  ];

  const attendanceAnalytics = [
    {
      name: "Present",
      value: attendance.filter(
        (a) =>
          a.status === "Present"
      ).length,
    },
    {
      name: "Absent",
      value: attendance.filter(
        (a) =>
          a.status === "Absent"
      ).length,
    },
    {
      name: "Half Day",
      value: attendance.filter(
        (a) =>
          a.status === "Half Day"
      ).length,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Reports & Analytics
      </h1>

      {/* KPI Cards */}

      <div className="grid grid-cols-4 gap-6 mb-10">

        <div className="bg-white p-6 rounded-xl shadow">

          <FaUsers
            size={35}
            className="mb-3"
          />

          <h3 className="text-gray-500">
            Employees
          </h3>

          <h1 className="text-4xl font-bold">
            {employees.length}
          </h1>

        </div>

        <div className="bg-white p-6 rounded-xl shadow">

          <FaTasks
            size={35}
            className="mb-3"
          />

          <h3 className="text-gray-500">
            Tasks
          </h3>

          <h1 className="text-4xl font-bold">
            {tasks.length}
          </h1>

        </div>

        <div className="bg-white p-6 rounded-xl shadow">

          <FaClipboardList
            size={35}
            className="mb-3"
          />

          <h3 className="text-gray-500">
            Leaves
          </h3>

          <h1 className="text-4xl font-bold">
            {leaves.length}
          </h1>

        </div>

        <div className="bg-white p-6 rounded-xl shadow">

          <FaCalendarCheck
            size={35}
            className="mb-3"
          />

          <h3 className="text-gray-500">
            Attendance
          </h3>

          <h1 className="text-4xl font-bold">
            {attendance.length}
          </h1>

        </div>

      </div>

      {/* Charts */}

      <div className="grid grid-cols-3 gap-6">

        {/* Task Chart */}

        <div className="bg-white rounded-xl p-5 shadow">

          <h2 className="font-bold mb-4">
            Task Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>

              <Pie
                data={taskAnalytics}
                dataKey="value"
                outerRadius={100}
              >
                <Cell fill="#22c55e" />
                <Cell fill="#eab308" />
                <Cell fill="#3b82f6" />
              </Pie>

              <Tooltip />

            </PieChart>
          </ResponsiveContainer>

        </div>

        {/* Leave Chart */}

        <div className="bg-white rounded-xl p-5 shadow">

          <h2 className="font-bold mb-4">
            Leave Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>

              <Pie
                data={leaveAnalytics}
                dataKey="value"
                outerRadius={100}
              >
                <Cell fill="#22c55e" />
                <Cell fill="#ef4444" />
                <Cell fill="#eab308" />
              </Pie>

              <Tooltip />

            </PieChart>
          </ResponsiveContainer>

        </div>

        {/* Attendance Chart */}

        <div className="bg-white rounded-xl p-5 shadow">

          <h2 className="font-bold mb-4">
            Attendance Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart
              data={attendanceAnalytics}
            >
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" />
            </BarChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* Recent Activities */}

      <div className="bg-white mt-10 rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-5">
          Recent Tasks
        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-3">
                Title
              </th>

              <th>
                Assigned To
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {tasks
              .slice(0, 5)
              .map((task) => (

                <tr
                  key={task._id}
                  className="border-b"
                >

                  <td className="p-3">
                    {task.title}
                  </td>

                  <td>
                    {task.assignedTo}
                  </td>

                  <td>
                    {task.status}
                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Reports;