import React from "react";
import { useAuth } from "../context/AuthContext";

export default function SettingsPage() {
    const { user } = useAuth();
    return (
        <div>
            <h2>Settings</h2>
            <div style={{ marginTop: 12 }} className="card">
                <div><b>Name:</b> {user?.name}</div>
                <div className="small"><b>Role:</b> {user?.role}</div>
                <div className="small"><b>Department:</b> {user?.department}</div>
            </div>
        </div>
    );
}
