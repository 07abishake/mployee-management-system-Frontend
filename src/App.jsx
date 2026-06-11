import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leaves from "./pages/Leaves";
import Tasks from "./pages/TaskManagement";
import EmployeeProfile from "./pages/EmployeeProfile";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Dashboard from "./pages/AdminDashboard";

import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

          {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "HR",
                "Manager",
                "Employee",
              ]}
            >
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Employee Management */}
        <Route
          path="/employees"
          element={
            <ProtectedRoute allowedRoles={["Admin", "HR"]}>
              <Employees />
            </ProtectedRoute>
          }
        />

        {/* Attendance */}
        <Route
          path="/attendance"
          element={
            <ProtectedRoute
              allowedRoles={["Admin", "HR", "Manager"]}
            >
              <Attendance />
            </ProtectedRoute>
          }
        />

        {/* Leave Management */}
        <Route
          path="/leave"
          element={
            <ProtectedRoute
              allowedRoles={["Admin", "HR", "Employee"]}
            >
              <Leaves />
            </ProtectedRoute>
          }
        />

        {/* Task Management */}
        <Route
          path="/tasks"
          element={
            <ProtectedRoute
              allowedRoles={["Admin", "Manager"]}
            >
              <Tasks />
            </ProtectedRoute>
          }
        />

        {/* Employee Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "HR",
                "Manager",
                "Employee",
              ]}
            >
              <EmployeeProfile />
            </ProtectedRoute>
          }
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "HR",
                "Manager",
              ]}
            >
              <Reports />
            </ProtectedRoute>
          }
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "HR",
                "Manager",
                "Employee",
              ]}
            >
              <Settings />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;