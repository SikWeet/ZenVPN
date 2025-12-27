import React, { useEffect, useState } from "react";
import PhoneInput from "./PhoneInput";
import {loginUser} from "../api/auth.js";
import {Link, useNavigate} from "react-router-dom";
import {MdCheckCircleOutline, MdErrorOutline} from "react-icons/md";

/* Icons */
const ArrowRight = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
);

export default function LoginForm() {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [visible, setVisible] = useState(false);
    const [particles, setParticles] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        setTimeout(() => setParticles(true), 100);
        setTimeout(() => setVisible(true), 300);
    }, []);

    const submit = async (e) => {
        e.preventDefault();
        console.log({ phone, password });
        try {
            const res = await loginUser({tel: phone, password: password});
            console.log(res);
            console.log(res.access_token)
            localStorage.setItem("token", res.access_token);
            setError(null);
            setSuccess("Вы успешно вошли в аккаунт.");
            // setTimeout(() => {
            //     navigate("/profile")
            // }, 1000);
        } catch (err) {
            if (err.response.status === 401) {
                setError("Вы указали неверные данные");
            } else {
                setError(err.response?.data?.detail || "Ошибка авторизации");
            }
        }
    };

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-6 overflow-hidden">

            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full transition-all duration-[2000ms] ${particles ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} />
                <div className={`absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full transition-all duration-[2000ms] delay-300 ${particles ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
            </div>

            {/* Card */}
            <div className={`relative w-full max-w-md transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                <div className="relative backdrop-blur-xl bg-slate-900/40 border border-slate-800/50 rounded-3xl shadow-2xl shadow-blue-500/10 p-8 space-y-8">

                    {/* Header */}
                    <div className="text-center space-y-3">
                        <div className="inline-flex w-16 h-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/40">
                            <img src="/src/assets/logo.png" className="w-10 h-10 brightness-0 invert" alt="logo" />
                        </div>

                        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Авторизация
                        </h2>

                        <p className="text-sm text-slate-400">
                            Войдите в аккаунт ZenVPN
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-5">
                        <PhoneInput
                            mask="+{7} (000) 000-00-00"
                            value={phone}
                            onAccept={(v, m) => setPhone(m.unmaskedValue)}
                        />

                        <div>
                            <input
                                type="password"
                                className="w-full rounded-xl bg-slate-800/40 border border-slate-700/50 px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                placeholder="Пароль"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        {error && (
                        <div className="flex justify-center space-x-2">
                            {<p className="text-red-500"><MdErrorOutline className="inline-block" /> {error}</p>}
                        </div>
                        )}
                        {success && (
                            <div className="flex justify-center space-x-2">
                                {<p className="text-green-500"><MdCheckCircleOutline className="inline-block" /> {success}</p>}
                            </div>
                        )}
                        <button
                            type="submit"
                            className="group relative w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-3.5 text-sm font-semibold text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all"
                        >
                            Войти в аккаунт
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="text-center text-sm text-slate-400">
                        Впервые у нас?{" "}
                        <Link to="/register" className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300">
                            Регистрация
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </p>
                </div>

                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-blue-500/20 blur-2xl rounded-full" />
            </div>
        </div>
    );
}
