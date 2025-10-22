// src/components/IssueModal.js
import React, { useEffect, useState } from "react";
import "../styles/IssueModal.css";

export default function IssueModal({ issue, users, currentUser, onClose, onSave }) {
    const [status, setStatus] = useState(issue.status);
    const [assignee, setAssignee] = useState(issue.assignedTo || "");

    // Permission rules
    const canEdit =
        currentUser.role === "manager" &&
        currentUser.district === issue.community &&
        currentUser.department === issue.department;

    useEffect(() => {
        setStatus(issue.status);
        setAssignee(issue.assignedTo || "");
    }, [issue]);

    function handleSave() {
        onSave(issue.id, { status, assignedTo: assignee || null });
        onClose();
    }

    return (
        <div className="modal-overlay">
            <div className="modal-box">
                <div className="modal-header">
                    <div>
                        <h3>{issue.title}</h3>
                        <p className="meta">
                            {issue.community} • {issue.department}
                        </p>
                    </div>
                    <button onClick={onClose} className="btn ghost">✕</button>
                </div>

                <div className="modal-body">
                    <div className="left">
                        <p className="description">{issue.description}</p>

                        {canEdit && (
                            <>
                                <label>Status</label>
                                <select value={status} onChange={e => setStatus(e.target.value)}>
                                    <option>Pending</option>
                                    <option>In Progress</option>
                                    <option>Resolved</option>
                                </select>

                                <label>Assign To</label>
                                <select value={assignee} onChange={e => setAssignee(e.target.value)}>
                                    <option value="">Unassigned</option>
                                    {users
                                        .filter(
                                            u =>
                                                u.district === issue.community &&
                                                u.department === issue.department
                                        )
                                        .map(u => (
                                            <option key={u.id} value={u.id}>
                                                {u.name} ({u.role})
                                            </option>
                                        ))}
                                </select>
                            </>
                        )}
                    </div>

                    <div className="right">
                        <p><strong>Reported:</strong> {new Date(issue.createdAt).toLocaleString()}</p>
                        <p><strong>Votes:</strong> {issue.votes}</p>
                    </div>
                </div>

                <div className="modal-footer">
                    <button onClick={onClose} className="btn ghost">Close</button>
                    {canEdit && <button onClick={handleSave} className="btn primary">Save</button>}
                </div>
            </div>
        </div>
    );
}
