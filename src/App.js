// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import IssuesPage from "./pages/IssuesPage";
import NotificationsPage from "./pages/NotificationsPage";

import Layout from "./components/Layout";
import { AuthProvider, useAuth } from "./context/AuthContext";
import "./styles/Global.css";


/**
 * RoleRoute: render children only if user is logged in and role allowed.
 * If not logged in -> redirect to /login
 * If logged in but role not allowed -> redirect to /
 */
function RoleRoute({ allowedRoles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

/**
 * ProtectedLayout: returns the Layout which contains an Outlet.
 * It checks auth first; unauthenticated users are redirected to /login.
 * This route element is used as the parent for all protected pages.
 */
function ProtectedLayout() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Layout />; // Layout MUST render an <Outlet />
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected routes wrapped by ProtectedLayout */}
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<HomePage />} />

            <Route
              path="/dashboard"
              element={
                <RoleRoute allowedRoles={["admin", "manager", "analyst"]}>
                  <DashboardPage />
                </RoleRoute>
              }
            />

            <Route
              path="/issues"
              element={
                <RoleRoute allowedRoles={["admin", "manager"]}>
                  <IssuesPage />
                </RoleRoute>
              }
            />

            <Route
              path="/notifications"
              element={
                <RoleRoute allowedRoles={["admin", "manager", "worker"]}>
                  <NotificationsPage />
                </RoleRoute>
              }
            />
          </Route>

          {/* fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
