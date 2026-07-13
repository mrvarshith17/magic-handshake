import { Navigate, Route, Routes } from "react-router-dom";
import { ReactNode } from "react";
import { useAuth } from "./context/AuthContext";
import AppShell from "./components/layout/AppShell";

import RoleSelect from "./pages/auth/RoleSelect";
import Login from "./pages/auth/Login";
import OtpVerify from "./pages/auth/OtpVerify";
import Signup from "./pages/auth/Signup";
import CustomerHome from "./pages/customer/CustomerHome";
import PostJob from "./pages/customer/PostJob";
import WorkerHome from "./pages/worker/WorkerHome";
import JobDetail from "./pages/JobDetail";
import Profile from "./pages/Profile";
import Activity from "./pages/Activity";

function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  return <AppShell>{children}</AppShell>;
}

export default function AppRouter() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      {/* Public auth flow */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to={user?.role === "worker" ? "/worker" : "/customer"} replace />
          ) : (
            <RoleSelect />
          )
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/verify-otp" element={<OtpVerify />} />
      <Route path="/signup" element={<Signup />} />

      {/* Customer flow */}
      <Route
        path="/customer"
        element={
          <RequireAuth>
            <CustomerHome />
          </RequireAuth>
        }
      />
      <Route
        path="/customer/post-job"
        element={
          <RequireAuth>
            <PostJob />
          </RequireAuth>
        }
      />
      <Route
        path="/customer/activity"
        element={
          <RequireAuth>
            <Activity />
          </RequireAuth>
        }
      />

      {/* Worker flow */}
      <Route
        path="/worker"
        element={
          <RequireAuth>
            <WorkerHome />
          </RequireAuth>
        }
      />
      <Route
        path="/worker/activity"
        element={
          <RequireAuth>
            <Activity />
          </RequireAuth>
        }
      />

      {/* Shared */}
      <Route
        path="/job/:id"
        element={
          <RequireAuth>
            <JobDetail />
          </RequireAuth>
        }
      />
      <Route
        path="/profile"
        element={
          <RequireAuth>
            <Profile />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
