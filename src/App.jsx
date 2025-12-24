import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./components/middlewares/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import GuestRoute from "./components/middlewares/GuestRoute";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import Roles from "./pages/admin/Roles";
import Permissions from "./pages/admin/Permissions";
import Users from "./pages/admin/Users";
import Profile from "./pages/admin/Profile";
import ProtectedRole from "./components/middlewares/ProtectedRole";
import Forbiden from "./components/errors/Forbiden";
import VerifyOtp from "./pages/OtpForgotPassword";
import VerifyOtpCode from "./pages/VerifyOtpCode";
import NewPassword from "./pages/NewPassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <ProtectedRole allowedRoles={"user"}>
                <Dashboard />
              </ProtectedRole>
            </ProtectedRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />
        <Route
          path="/validate-email"
          element={
            <GuestRoute>
              <VerifyEmail />
            </GuestRoute>
          }
        />
        <Route
          path="/dashboard-superadmin"
          element={
            <ProtectedRoute>
              <ProtectedRole allowedRoles={"super admin"} />
              <DashboardAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/role"
          element={
            <ProtectedRoute>
              <ProtectedRole allowedRoles={"super admin"} />
              <Roles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/permissions"
          element={
            <ProtectedRoute>
              <ProtectedRole allowedRoles={"super admin"} />
              <Permissions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <ProtectedRole allowedRoles={"super admin"} />
              <Users />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profiles"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/forbidden" element={<Forbiden />} />
        <Route path="/forget-password" element={<VerifyOtp />} />
        <Route path="/validate-otp-forgot-password" element={<VerifyOtpCode />} />
        <Route path="/new-password" element={<NewPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
