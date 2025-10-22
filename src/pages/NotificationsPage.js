// src/pages/NotificationsPage.js
import React, { useEffect, useState } from "react";
import { fetchIssues } from "../api";
import { useAuth } from "../context/AuthContext";
import "../styles/Global.css"; // ensure styles are applied

export default function NotificationsPage() {
    const { user } = useAuth();
    const [list, setList] = useState([]);

    useEffect(() => {
        (async () => {
            const issues = await fetchIssues();
            const filtered = issues.filter((i) => {
                if (user.role === "admin") return true;
                if (user.role === "manager" || user.role === "worker")
                    return i.department === user.department;
                return false;
            });
            setList(filtered);
        })();
    }, [user]);

    return (
        <div className="container">
            <h2 style={{ marginBottom: "10px" }}>📢 Notifications</h2>
            <p className="small" style={{ marginBottom: "20px" }}>
                Stay updated with the latest issues and progress reports.
            </p>

            <div className="notifications-grid">
                {list.length === 0 ? (
                    <p>No notifications available.</p>
                ) : (
                    list.map((n) => (
                        <div key={n.id} className="card notification-card">
                            {/* Header */}
                            <div className="notification-header">
                                <h3 className="notification-title">{n.title}</h3>
                                <span
                                    className={`status-badge ${n.status
                                        .replace(" ", "-")
                                        .toLowerCase()}`}
                                >
                                    {n.status}
                                </span>
                            </div>

                            {/* Meta info */}
                            <div className="notification-meta">
                                <span>🏘 {n.community}</span>
                                <span>🏢 {n.department}</span>
                                <span>⚡ Priority: {n.priority}</span>
                            </div>

                            {/* Description */}
                            <p className="notification-description">{n.description}</p>

                            {/* Footer */}
                            <div className="notification-footer">
                                <span className="small">
                                    🕒 {new Date(n.createdAt).toLocaleString()}
                                </span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
