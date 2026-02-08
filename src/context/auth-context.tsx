"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User } from "@/lib/types";
import { useRouter } from "next/navigation";

interface AuthContextType {
    user: User | null;
    login: (email: string, role: "user" | "faculty") => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        // Check local storage for persisted session on mount
        const storedUser = localStorage.getItem("orchids_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (email: string, role: "user" | "faculty") => {
        const mockUser: User = {
            id: role === "faculty" ? "faculty-1" : "user-1",
            email,
            name: role === "faculty" ? "Faculty Member" : "Student User",
            role,
            createdAt: new Date(),
            streak: role === "faculty" ? 0 : 5,
            totalSolved: role === "faculty" ? 0 : 42,
            easySolved: 20,
            mediumSolved: 15,
            hardSolved: 7,
        };

        setUser(mockUser);
        localStorage.setItem("orchids_user", JSON.stringify(mockUser));

        if (role === "faculty") {
            router.push("/faculty/dashboard");
        } else {
            router.push("/dashboard");
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("orchids_user");
        router.push("/login");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
