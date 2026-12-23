import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";



export default function Dashboard() {
    const { logout, user } = useContext(AuthContext);

    if (!user) {
        return <Navigate to="/login" replace />;
    }


    return (
        <>
            <div className="flex items-center gap-4">
                <h1>Welcome to Dashboard</h1>
                <button onClick={logout}>
                    Logout
                </button>
            </div>
        </>
    )
}