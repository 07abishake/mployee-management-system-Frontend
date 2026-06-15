import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leaves from "./pages/Leaves";
import Tasks from "./pages/TaskManagement";
import EmployeeProfile from "./pages/EmployeeProfile";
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
              allowedRoles={["Admin", "Employee"]}
            >
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Employees - Admin Only */}
        <Route
          path="/employees"
          element={
            <ProtectedRoute
              allowedRoles={["Admin"]}
            >
              <Employees />
            </ProtectedRoute>
          }
        />

        {/* Attendance */}
        <Route
          path="/attendance"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "Employee",
              ]}
            >
              <Attendance />
            </ProtectedRoute>
          }
        />

        {/* Leave */}
        <Route
          path="/leave"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "Employee",
              ]}
            >
              <Leaves />
            </ProtectedRoute>
          }
        />

        {/* Tasks */}
        <Route
          path="/tasks"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "Employee",
              ]}
            >
              <Tasks />
            </ProtectedRoute>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Admin",
                "Employee",
              ]}
            >
              <EmployeeProfile />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;