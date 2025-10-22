// src/components/Topbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Topbar.css";

export default function Topbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <header className="topbar" aria-label="Main Navigation">
            {/* Logo / Brand */}
            <div className="brand">CivicGov</div>

            {/* Navigation Links */}
            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/issues">Issues</Link>
                <Link to="/notifications">Notifications</Link>
               
            </nav>

            {/* User Info & Logout */}
            <div className="user-section">
                {user ? (
                    <>
                        <span className="user-role">
                            {user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}
                        </span>
                        <button onClick={handleLogout} className="logout-btn">
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="login-link">
                        Login
                    </Link>
                )}
            </div>
        </header>
    );
}
