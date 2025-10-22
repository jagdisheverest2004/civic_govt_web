// src/pages/LoginPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");
    const { login } = useAuth();
    const nav = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        const res = login(username.trim(), password);
        if (!res.ok) return setErr(res.message);
        nav("/"); // redirect to home after login
    }

    return (
        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                alignItems: "center",
                justifyContent: "center",
                background: "#f4f6f8",
                padding: "16px",
            }}
        >
            <div
                style={{
                    width: 420,
                    background: "#fff",
                    padding: 28,
                    borderRadius: 12,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                }}
            >
                <h2 style={{ marginTop: 0, marginBottom: 16, color: "#1d3557" }}>
                    Government Dashboard Login
                </h2>

                {err && (
                    <div
                        style={{
                            background: "#fee2e2",
                            color: "#b91c1c",
                            padding: "8px 12px",
                            borderRadius: 6,
                            marginBottom: 16,
                        }}
                    >
                        {err}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 16 }}>
                        <label className="small" style={{ fontWeight: 500, display: "block", marginBottom: 4 }}>
                            Username
                        </label>
                        <input
                            className="input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            style={{
                                width: "100%",
                                padding: "10px 12px",
                                borderRadius: 6,
                                border: "1px solid #cbd5e1",
                                fontSize: 14,
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: 16 }}>
                        <label className="small" style={{ fontWeight: 500, display: "block", marginBottom: 4 }}>
                            Password
                        </label>
                        <input
                            type="password"
                            className="input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            style={{
                                width: "100%",
                                padding: "10px 12px",
                                borderRadius: 6,
                                border: "1px solid #cbd5e1",
                                fontSize: 14,
                            }}
                        />
                    </div>

                    <div
                        className="login-actions"
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginTop: 24,
                        }}
                    >
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{
                                padding: "10px 20px",
                                borderRadius: 6,
                                fontWeight: 600,
                                cursor: "pointer",
                            }}
                        >
                            Login
                        </button>
                        <a
                            href="/demo"
                            className="demo-link"
                            style={{
                                color: "#2563eb",
                                fontWeight: 500,
                                textDecoration: "none",
                                fontSize: 14,
                            }}
                        >
                            Demo: admin/admin123
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
}
