import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import User from "./pages/User";
import Index from "./pages/Index.jsx";
import './App.css'

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Index/>} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/user" element={<User />} />

            {/* 404 */}
            <Route path="*" element={<h1 className="text-white">Not Found</h1>} />
        </Routes>
    );
}
