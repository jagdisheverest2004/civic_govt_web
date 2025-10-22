// src/api.js
import { INITIAL_ISSUES, USERS } from "./data/dummyData";

/**
 * Simulates async API calls using in-memory dummy data.
 * Replace with axios/fetch when backend is ready.
 */

/** Fetch all issues */
export async function fetchIssues() {
    await new Promise(r => setTimeout(r, 120)); // simulate latency
    return [...INITIAL_ISSUES];
}

/** Fetch all users */
export async function fetchUsers() {
    await new Promise(r => setTimeout(r, 80));
    return [...USERS];
}

/** Update a specific issue */
export async function updateIssue(id, patch) {
    const idx = INITIAL_ISSUES.findIndex(i => i.id === id);
    if (idx === -1) throw new Error("Issue not found");

    const issue = INITIAL_ISSUES[idx];
    const updated = { ...issue, ...patch };

    if (patch.status === "Resolved" && !issue.resolvedAt) {
        updated.resolvedAt = new Date().toISOString();
    }

    INITIAL_ISSUES[idx] = updated;
    return updated;
}
