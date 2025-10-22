// src/components/Layout.js
import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Topbar from "./Topbar";
import "../styles/Global.css"; // ensure global styles loaded (optional here)

export default function Layout() {
    const location = useLocation();

    // Example: hide Topbar on login (we already put login outside ProtectedLayout,
    // but this is defensive if you reuse Layout elsewhere)
    const hideTopbar = location.pathname === "/login";

    return (
        <div className="app-layout" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            {!hideTopbar && <Topbar />}
            <main style={{ flex: 1, padding: 20 }}>
                {/* Outlet is REQUIRED so child routes render here */}
                <Outlet />
            </main>
        </div>
    );
}
