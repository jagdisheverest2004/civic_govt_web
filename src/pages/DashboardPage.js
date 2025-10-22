// src/pages/DashboardPage.js
import React from "react";
import { useAuth } from "../context/AuthContext";
import StatCard from "../components/StatCard";
import IssueTable from "../components/IssueTable";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Legend,
    CartesianGrid,
} from "recharts";
import "../styles/Dashboard.css";

function DashboardPage() {
    const { user } = useAuth();

    // 🔹 Fallback dummy user (useful for testing when no login yet)
    const currentUser = user || { role: "guest", district: "All", department: "All" };

    // 🔹 Sample data
    const issueStatusData = [
        { name: "Pending", value: 45, district: "Chennai", department: "Roads" },
        { name: "Resolved", value: 70, district: "Madurai", department: "Sanitation" },
        { name: "In Progress", value: 5, district: "Coimbatore", department: "Sanitation" },
    ];

    const departmentPerformance = [
        { dept: "Sanitation", resolved: 25, district: "Madurai" },
        { dept: "Roads & Transport", resolved: 22, district: "Chennai" },
        { dept: "Electricity", resolved: 15, district: "Madurai" },
    ];

    const areaWiseData = [
        { area: "T. Nagar", issues: 20 },
        { area: "Velachery", issues: 15 },
        { area: "Anna Nagar", issues: 18 },
        { area: "Adyar", issues: 12 },
        { area: "Mylapore", issues: 10 },
    ];

    const issuesOverTime = [
        { date: "Day 1", issues: 5 },
        { date: "Day 2", issues: 12 },
        { date: "Day 3", issues: 8 },
        { date: "Day 4", issues: 15 },
        { date: "Day 5", issues: 20 },
    ];

    const categoryWiseData = [
        { category: "Roads", value: 25 },
        { category: "Water", value: 20 },
        { category: "Electricity", value: 15 },
        { category: "Sanitation", value: 30 },
        { category: "Other", value: 10 },
    ];

    const trendingIssues = [
        { id: 1, title: "Pothole near bus stop", community: "T. Nagar", votes: 34 },
        { id: 2, title: "Broken streetlight", community: "Velachery", votes: 22 },
    ];

    const priorityIssues = [
        { id: 3, title: "Overflowing garbage bin", community: "Anna Nagar", votes: 45, priority: "High" },
        { id: 4, title: "Water leakage", community: "Adyar", votes: 30, priority: "High" },
    ];

    // 🔹 Filtering logic
    const filteredStatusData =
        currentUser.role === "admin"
            ? issueStatusData
            : issueStatusData.filter(
                (d) =>
                    (currentUser.district === "All" || d.district === currentUser.district) &&
                    (currentUser.department === "All" || d.department === currentUser.department)
            );

    const filteredPerformance =
        currentUser.role === "admin"
            ? departmentPerformance
            : departmentPerformance.filter(
                (d) =>
                    (currentUser.district === "All" || d.district === currentUser.district) &&
                    (currentUser.department === "All" || d.dept.includes(currentUser.department))
            );

    const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

    return (
        <div className="dashboard-container">
            <main className="main-content">
                {/* 🔹 Stat cards */}
                <div className="stats-grid">
                    <StatCard title="Total Issues" value={filteredStatusData.length * 10} icon="📊" />
                    <StatCard
                        title="Pending"
                        value={filteredStatusData.filter((s) => s.name === "Pending").length}
                        icon="⏳"
                    />
                    <StatCard
                        title="Resolved"
                        value={filteredStatusData.filter((s) => s.name === "Resolved").length}
                        icon="✅"
                    />
                    <StatCard
                        title="In Progress"
                        value={filteredStatusData.filter((s) => s.name === "In Progress").length}
                        icon="🔧"
                    />
                </div>

                {/* 🔹 Charts Section */}
                <div className="charts-grid">
                    {/* Issue Status Pie */}
                    <div className="chart-card">
                        <h3>📌 Issue Status Overview</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={issueStatusData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={90}
                                    label
                                >
                                    {issueStatusData.map((entry, index) => {
                                        const isVisible = filteredStatusData.includes(entry);
                                        return (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={COLORS[index % COLORS.length]}
                                                fillOpacity={isVisible ? 1 : 0.2}
                                            />
                                        );
                                    })}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Area-wise Bar */}
                    <div className="chart-card">
                        <h3>📊 Issues by Area (Chennai)</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={areaWiseData}>
                                <XAxis dataKey="area" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="issues" fill="#8884d8" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Line Chart */}
                    <div className="chart-card">
                        <h3>📈 Issues Over Time</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={issuesOverTime}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="issues" stroke="#82ca9d" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Donut Chart */}
                    <div className="chart-card">
                        <h3>🗂️ Issues by Category</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={categoryWiseData}
                                    dataKey="value"
                                    nameKey="category"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={90}
                                    label
                                >
                                    {categoryWiseData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Dept Performance Horizontal Bar */}
                    <div className="chart-card">
                        <h3>🏢 Department Performance (Resolved)</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart layout="vertical" data={departmentPerformance}>
                                <XAxis type="number" />
                                <YAxis dataKey="dept" type="category" />
                                <Tooltip />
                                <Bar dataKey="resolved" fill="#8b5cf6">
                                    {departmentPerformance.map((entry, index) => {
                                        const isVisible = filteredPerformance.includes(entry);
                                        return (
                                            <Cell
                                                key={`bar-${index}`}
                                                fill="#8b5cf6"
                                                fillOpacity={isVisible ? 1 : 0.2}
                                            />
                                        );
                                    })}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 🔹 Issues Table */}
                <div className="issues-section">
                    <div className="issues-card">
                        <h3>🔥 Trending Issues</h3>
                        <IssueTable issues={trendingIssues} users={[]} currentUser={currentUser} />
                    </div>
                    <div className="issues-card">
                        <h3>⚡ Priority Issues</h3>
                        <IssueTable issues={priorityIssues} users={[]} currentUser={currentUser} />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default DashboardPage;
