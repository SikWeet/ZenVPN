import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Index from "./pages/Index.jsx";
import NotFound from "./pages/NotFound.jsx";
import Profile from "./pages/Profile.jsx";
import './App.css'
import AdminAuth from "./pages/AdminAuth.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import { checkTokenAdmin } from "./api/admin.js";
import { useEffect, useState } from "react";
import { checkTokenUser } from "./api/user.js";
import Subscription from "./pages/Subscription.jsx";

function ProtectedRoute({ children }) {
    const [authenticated, setAuthenticated] = useState(null);

    useEffect(() => {
        (async () => {
            const res = await checkTokenUser();
            setAuthenticated(res);
        })();
    }, []);
    if (authenticated === null) {
        return null;
    }

    if (!authenticated) {
        return <Navigate to="/login" replace />;
    }
    return children
}

function ProtectedRouteAdmin({ children }) {
    const [authenticated, setAuthenticated] = useState(null);

    useEffect(() => {
        (async () => {
            const res = await checkTokenAdmin();
            setAuthenticated(res);
        })();
    }, []);
    if (authenticated === null) {
        return null;
    }

    if (!authenticated) {
        return <Navigate to="/admin" replace />;
    }
    return children
}

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Index/>} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin"
                element={<AdminAuth />}
            />
            <Route
                path="/admin/dashboard"
                element={
                    <ProtectedRouteAdmin>
                        <AdminDashboard />
                    </ProtectedRouteAdmin>
                }
            />

            <Route path="/subscription/:uuid" element={<Subscription />} />


            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
