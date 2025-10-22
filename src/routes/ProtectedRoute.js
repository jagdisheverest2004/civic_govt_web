import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * ProtectedRoute wraps a route's element:
 * <Route path="/issues" element={<ProtectedRoute roles={['admin','manager']}><IssuesPage/></ProtectedRoute>} />
 */
export default function ProtectedRoute({ children, roles = [] }) {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    if (roles.length && !roles.includes(user.role)) {
        return <div style={{ padding: 20 }}>You don't have permission to view this page.</div>;
    }
    return children;
}
