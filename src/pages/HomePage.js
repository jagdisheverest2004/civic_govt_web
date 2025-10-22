import React, { useState } from "react";
import "../styles/HomePage.css";
import { INITIAL_ISSUES } from "../data/dummyData";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
    const { user } = useAuth();
    const [issues] = useState([...INITIAL_ISSUES]);

    // filter based on user district + department
    const visibleIssues =
        user?.role === "admin"
            ? issues
            : issues.filter(
                (i) =>
                    (user.district === "All" || i.district === user.district) &&
                    (user.department === "All" || i.department === user.department)
            );

    const trending = [...visibleIssues].sort((a, b) => b.votes - a.votes).slice(0, 3);
    const priority = visibleIssues.filter((i) => i.priority === "High");
    const stats = {
        total: visibleIssues.length,
        pending: visibleIssues.filter((i) => i.status === "Pending").length,
        inProgress: visibleIssues.filter((i) => i.status === "In Progress").length,
        resolved: visibleIssues.filter((i) => i.status === "Resolved").length,
    };

    return (
        <div className="home-container">
            {/* Main feed */}
            <div className="feed-container">
                <h2 className="feed-title">Civic Feed</h2>
                {visibleIssues.map((issue) => (
                    <div key={issue.id} className="feed-card">
                        <div className="feed-header">
                            <div>
                                <strong>{issue.title}</strong>
                                <p className="meta">
                                    {issue.community} • {issue.department} •{" "}
                                    {new Date(issue.createdAt).toLocaleString()}
                                </p>
                            </div>
                            <span
                                className={`status ${issue.status.replace(" ", "").toLowerCase()}`}
                            >
                                {issue.status}
                            </span>
                        </div>

                        <p className="feed-body">{issue.description}</p>

                        <div className="feed-footer">
                            <button className="btn-action">⬆️ {issue.votes}</button>
                            <button className="btn-action">
                                💬 {issue.comments?.length || 0}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Sidebar */}
            <div className="sidebar">
                <div className="card">
                    <h3>Quick Stats</h3>
                    <p>Total Issues: {stats.total}</p>
                    <p>Pending: {stats.pending}</p>
                    <p>In Progress: {stats.inProgress}</p>
                    <p>Resolved: {stats.resolved}</p>
                </div>

                <div className="card">
                    <h3>Trending Issues</h3>
                    {trending.map((issue) => (
                        <div key={issue.id} className="sidebar-item">
                            <strong>{issue.title}</strong>
                            <p>
                                {issue.community} • {issue.votes} votes
                            </p>
                        </div>
                    ))}
                </div>

                <div className="card">
                    <h3>Priority Issues</h3>
                    {priority.map((issue) => (
                        <div key={issue.id} className="sidebar-item">
                            <strong>{issue.title}</strong>
                            <p>
                                {issue.community} • Priority: {issue.priority}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
