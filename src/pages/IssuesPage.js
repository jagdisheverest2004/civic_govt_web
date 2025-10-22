import React, { useEffect, useState } from "react";
import { fetchIssues, fetchUsers, updateIssue } from "../api";
import IssueTable from "../components/IssueTable";
import IssueModal from "../components/IssueModal";
import IssueMap from "../components/IssueMap";
import IssueKanban from "../components/IssueKanban";
import { useAuth } from "../context/AuthContext";
import { DISTRICTS, CATEGORIES } from "../data/dummyData";
import "../styles/IssuesPage.css";

const initialFilters = { district: "", status: "", category: "", priority: "" };

export default function IssuesPage() {
    const { user } = useAuth();
    const [issues, setIssues] = useState([]);
    const [users, setUsers] = useState([]);
    const [filters, setFilters] = useState(initialFilters);
    const [selected, setSelected] = useState(null);
    const [view, setView] = useState("table");

    // Load data
    async function loadIssues() {
        const list = await fetchIssues();
        setIssues(list);
    }
    async function loadUsers() {
        const us = await fetchUsers();
        setUsers(us);
    }
    useEffect(() => {
        loadIssues();
        loadUsers();
    }, []);

    // Auto-apply role restrictions to filters
    useEffect(() => {
        if (!user) return;
        if (["manager", "viewer", "worker"].includes(user.role)) {
            setFilters(f => ({
                ...f,
                district: user.district,
                category: user.department,
            }));
        }
    }, [user]);

    // Disable some filters for restricted roles
    function isFilterDisabled(type) {
        if (!user) return false;
        if (user.role === "admin") return false;
        if (["manager", "viewer", "worker"].includes(user.role)) {
            return type === "district" || type === "category";
        }
        return false;
    }

    // Handlers
    async function handleUpdateStatus(id, status) {
        if (!user) return;
        if (["viewer"].includes(user.role)) return; // viewer cannot update
        // worker can update ONLY their assigned issues
        if (user.role === "worker") {
            const issue = issues.find(i => i.id === id);
            if (!issue || issue.assignedTo !== user.id) return;
        }
        await updateIssue(id, { status });
        loadIssues();
    }

    async function handleModalSave(id, patch) {
        if (!user) return;
        if (["viewer"].includes(user.role)) return; // viewer cannot edit
        if (user.role === "worker") {
            const issue = issues.find(i => i.id === id);
            if (!issue || issue.assignedTo !== user.id) return;
        }
        await updateIssue(id, patch);
        loadIssues();
    }

    // 🔒 Role-based issue visibility
    const visible = issues.filter(i => {
        if (filters.district && i.district !== filters.district) return false;
        if (filters.status && i.status !== filters.status) return false;
        if (filters.category && i.category !== filters.category) return false;
        if (filters.priority && i.priority !== filters.priority) return false;

        if (!user) return false;
        if (user.role === "admin") return true;
        if (user.role === "manager")
            return i.department === user.department && i.district === user.district;
        if (user.role === "worker")
            return i.assignedTo === user.id && i.district === user.district;
        if (user.role === "viewer")
            return i.department === user.department && i.district === user.district;

        return false;
    });

    const views = [
        { key: "table", label: "Table" },
        { key: "kanban", label: "Kanban" },
        { key: "map", label: "Map" },
    ];

    // mark readOnly for restricted roles
    const isReadOnly = user?.role === "viewer";

    return (
        <div className="issues-page-container">
            <div className="main-content">
                <h2>📋 Issues</h2>
                <p className="small">Manage complaints & assignments efficiently</p>

                {/* Quick Stats */}
                <div className="issues-stats">
                    <div className="stat-card"><h3>{visible.length}</h3><p>Total</p></div>
                    <div className="stat-card pending"><h3>{visible.filter(i => i.status === "Pending").length}</h3><p>Pending</p></div>
                    <div className="stat-card progress"><h3>{visible.filter(i => i.status === "In Progress").length}</h3><p>In Progress</p></div>
                    <div className="stat-card resolved"><h3>{visible.filter(i => i.status === "Resolved").length}</h3><p>Resolved</p></div>
                </div>

                {/* Filters */}
                <div className="card filter-bar">
                    <select
                        value={filters.district}
                        onChange={e => setFilters(f => ({ ...f, district: e.target.value }))}
                        disabled={isFilterDisabled("district")}
                        className={isFilterDisabled("district") ? "blurred" : ""}
                    >
                        <option value="">All districts</option>
                        {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>

                    <select
                        value={filters.category}
                        onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}
                        disabled={isFilterDisabled("category")}
                        className={isFilterDisabled("category") ? "blurred" : ""}
                    >
                        <option value="">All categories</option>
                        {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>

                    <select
                        value={filters.status}
                        onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}
                    >
                        <option value="">All statuses</option>
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                    </select>

                    <select
                        value={filters.priority}
                        onChange={e => setFilters(f => ({ ...f, priority: e.target.value }))}
                    >
                        <option value="">All priorities</option>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>

                    <button className="btn ghost" onClick={() => setFilters(initialFilters)}>
                        Clear
                    </button>
                </div>

                {/* View toggle */}
                <div className="issues-view-toggle">
                    {views.map(v => (
                        <button
                            key={v.key}
                            onClick={() => setView(v.key)}
                            className={view === v.key ? "active" : ""}
                        >
                            {v.label}
                        </button>
                    ))}
                </div>

                {/* Conditional views */}
                <div className="card">
                    {view === "table" && (
                        <IssueTable
                            issues={visible}
                            users={users}
                            currentUser={user}
                            onRowClick={setSelected}
                            readOnly={isReadOnly}
                        />
                    )}
                    {view === "map" && <IssueMap issues={visible} onSelect={setSelected} />}
                    {view === "kanban" && (
                        <IssueKanban
                            issues={visible}
                            onUpdateStatus={handleUpdateStatus}
                            onSelect={setSelected}
                        />
                    )}
                </div>

                {/* Modal */}
                {selected && (
                    <IssueModal
                        issue={selected}
                        users={users}
                        currentUser={user}
                        onClose={() => setSelected(null)}
                        onSave={handleModalSave}
                        readOnly={isReadOnly}
                    />
                )}
            </div>
        </div>
    );
}
