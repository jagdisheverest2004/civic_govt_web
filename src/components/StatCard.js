// src/components/StatCard.js
import React from "react";
import "../styles/StatCard.css";

export default function StatCard({ title, value, icon }) {
    return (
        <div className="stat-card">
            <div className="icon">{icon}</div>
            <div className="info">
                <h4>{title}</h4>
                <p>{value}</p>
            </div>
        </div>
    );
}
