import React, { createContext, useContext, useEffect, useState } from "react";
import { USERS } from "../data/dummyData";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("civic_user")) || null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        if (user) localStorage.setItem("civic_user", JSON.stringify(user));
        else localStorage.removeItem("civic_user");
    }, [user]);

    function login(username, password) {
        const found = USERS.find(u => u.username === username && u.password === password);
        if (!found) return { ok: false, message: "Invalid credentials" };

        const safe = {
            id: found.id,
            username: found.username,
            role: found.role,
            department: found.department,
            district: found.district,
            name: found.name,
        };
        setUser(safe);
        return { ok: true, user: safe };
    }

    function logout() {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
