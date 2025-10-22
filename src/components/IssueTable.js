// src/components/IssueTable.js
import React from "react";
import "../styles/IssueTable.css";

export default function IssueTable({ issues = [], users = [], currentUser = null, onRowClick }) {
    if (!issues || issues.length === 0) {
        return <div className="table-wrapper"><div>No issues found.</div></div>;
    }

    // workers + viewers → read-only
    const canOpenModal = currentUser.role === "manager" || currentUser.role === "admin";

    return (
        <div className="table-wrapper">
            <table className="table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Community</th>
                        <th>Department</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Votes</th>
                        {users.length > 0 && <th>Assigned To</th>}
                    </tr>
                </thead>
                <tbody>
                    {issues.map(issue => (
                        <tr
                            key={issue.id}
                            onClick={() => canOpenModal && onRowClick && onRowClick(issue)}
                            style={{ cursor: canOpenModal ? "pointer" : "default" }}
                        >
                            <td>{issue.title || issue.description}</td>
                            <td>{issue.community}</td>
                            <td>{issue.department}</td>
                            <td>{issue.status}</td>
                            <td>{issue.priority}</td>
                            <td>{issue.votes}</td>
                            {users.length > 0 && (
                                <td>{users.find(u => u.id === issue.assignedTo)?.name || "-"}</td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
