// src/components/IssueMap.js
import React, { useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import { useAuth } from "../context/AuthContext";
import "../styles/IssueMap.css";

// Utility: hash string → fraction for fake coords
function hashToFraction(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
        h = (h << 5) - h + str.charCodeAt(i);
        h |= 0;
    }
    return Math.abs(h) / 0xffffffff;
}

// ✅ District bounds (add more districts as needed)
const DISTRICT_BOUNDS = {
    Chennai: { latMin: 13.0, latMax: 13.14, lngMin: 80.2, lngMax: 80.34 },
    Coimbatore: { latMin: 10.95, latMax: 11.15, lngMin: 76.85, lngMax: 77.05 },
    Madurai: { latMin: 9.85, latMax: 9.98, lngMin: 78.05, lngMax: 78.15 },
    // fallback if district not found
    Default: { latMin: 12.8, latMax: 13.2, lngMin: 79.9, lngMax: 80.5 }
};

// Get lat/lng for an issue (deterministic fake coords)
function getCoords(issue, bounds) {
    if (issue.lat && issue.lng) return [issue.lat, issue.lng];
    const key = `${issue.id || ""}-${issue.community || ""}-${issue.title || issue.description || ""}`;
    const f1 = hashToFraction(key + "a");
    const f2 = hashToFraction(key + "b");
    const lat = bounds.latMin + f1 * (bounds.latMax - bounds.latMin);
    const lng = bounds.lngMin + f2 * (bounds.lngMax - bounds.lngMin);
    return [parseFloat(lat.toFixed(6)), parseFloat(lng.toFixed(6))];
}

// Status → color
function statusColor(s) {
    if (!s) return "#9ca3af";
    const st = s.toLowerCase();
    if (st.includes("pending")) return "#fbbf24";
    if (st.includes("in progress")) return "#3b82f6";
    if (st.includes("resolved")) return "#22c55e";
    return "#ef4444";
}

// Auto zoom to fit all issue markers
function AutoZoom({ issues, bounds }) {
    const map = useMap();
    useEffect(() => {
        if (!issues.length) return;
        const coords = issues.map(i => getCoords(i, bounds));
        map.fitBounds(coords, { padding: [40, 40] });
    }, [issues, map, bounds]);
    return null;
}

export default function IssueMap({ issues = [], onSelect }) {
    const { user } = useAuth();

    // pick bounds for user’s district
    const bounds = DISTRICT_BOUNDS[user?.district] || DISTRICT_BOUNDS.Default;

    // center map on middle of bounds
    const center = [
        (bounds.latMin + bounds.latMax) / 2,
        (bounds.lngMin + bounds.lngMax) / 2,
    ];

    return (
        <div className="issue-map">
            <MapContainer center={center} zoom={12} style={{ height: "420px", width: "100%", borderRadius: 8 }}>
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <AutoZoom issues={issues} bounds={bounds} />

                {issues.map((issue) => {
                    const [lat, lng] = getCoords(issue, bounds);
                    const color = statusColor(issue.status);
                    return (
                        <CircleMarker
                            key={issue.id || `${lat}-${lng}`}
                            center={[lat, lng]}
                            radius={8}
                            pathOptions={{ color, fillColor: color, fillOpacity: 0.8 }}
                        >
                            <Popup className="marker-popup">
                                <div>
                                    <div style={{ fontWeight: 700, marginBottom: 6 }}>
                                        {issue.title || issue.description}
                                    </div>
                                    <div className="small">{issue.community || "Unknown"} • {issue.department || "-"}</div>
                                    <div className="small" style={{ marginTop: 6 }}>
                                        {issue.status} • Priority: {issue.priority || "N/A"}
                                    </div>
                                    <div style={{ marginTop: 8 }}>
                                        <button className="btn btn-ghost" onClick={() => onSelect(issue)}>Open</button>
                                    </div>
                                </div>
                            </Popup>
                        </CircleMarker>
                    );
                })}
            </MapContainer>
        </div>
    );
}
