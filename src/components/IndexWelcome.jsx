import React, { useState, useEffect } from 'react';
import {Link} from "react-router-dom";

// Icon Components (replacing react-icons/go)
const GoZap = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const GoShieldCheck = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

const GoServer = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>
);

export default function IndexWelcome() {
    const [isVisible, setIsVisible] = useState(false);
    const [particlesReady, setParticlesReady] = useState(false);
    const [ping, setPing] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchPing = async () => {
        try {
            const res = await fetch("http://127.0.0.1:8000/ping");
            const data = await res.json();
            console.log(data.status);
            if (data.status === "success") setPing(`${data.ping} ms`);
            else setPing("Сервер недоступен");
        } catch {
            setPing("Ошибка запроса");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPing();
        setTimeout(() => setParticlesReady(true), 100);
        setTimeout(() => setIsVisible(true), 300);
        setInterval(() => fetchPing(), 10000);
    }, []);

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-6 overflow-hidden">

            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Gradient Orbs */}
                <div className={`absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl transition-all duration-[2000ms] ${particlesReady ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
                <div className={`absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl transition-all duration-[2000ms] delay-300 ${particlesReady ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

                {/* Floating Particles */}
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${2 + Math.random() * 3}s`
                        }}
                    ></div>
                ))}
            </div>

            {/* Main Content */}
            <div className={`relative w-full max-w-md transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

                {/* Glass Card Container */}
                <div className="relative backdrop-blur-xl bg-slate-900/40 border border-slate-800/50 rounded-3xl shadow-2xl shadow-blue-500/10 p-8 space-y-8">

                    {/* Glowing Border Effect */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                    {/* Brand Section */}
                    <div className="text-center space-y-4 relative">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50 mb-2">
                            <img src="/src/assets/logo.png" alt="" className="w-10 h-10 brightness-0 invert" />
                        </div>

                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
                            ZenVPN
                        </h1>

                        <p className="text-sm text-slate-400">
                            Быстрый и безопасный VPN для вашей свободы
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3 relative">
                        <Link
                            to="/register"
                            className="group block w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-3.5 text-center text-sm font-semibold text-white hover:shadow-lg hover:text-white hover:shadow-blue-500/50 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden"
                        >
                            <span className="relative z-10">Создать аккаунт</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>

                        <Link
                            to="/login"
                            className="group block w-full rounded-xl border border-slate-700/50 bg-slate-800/30 py-3.5 text-center text-sm font-medium text-slate-200 hover:bg-slate-800/50 hover:border-slate-600 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Войти в аккаунт
                        </Link>
                    </div>

                    {/* Feature Cards */}
                    <div className="pt-4 space-y-3 relative">

                        <div className="group flex items-center gap-4 rounded-xl border border-slate-800/50 bg-gradient-to-r from-slate-900/60 to-slate-800/40 px-4 py-4 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 cursor-pointer">
                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                                <GoZap className="w-5 h-5 text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-white">Высокая скорость</p>
                                <p className="text-xs text-slate-400">Оптимизированные каналы</p>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                            </div>
                        </div>

                        <div className="group flex items-center gap-4 rounded-xl border border-slate-800/50 bg-gradient-to-r from-slate-900/60 to-slate-800/40 px-4 py-4 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 cursor-pointer">
                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                                <GoShieldCheck className="w-5 h-5 text-green-400" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-white">Стабильное соединение</p>
                                <p className="text-xs text-slate-400">Без обрывов и лагов</p>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                            </div>
                        </div>

                        <div className="group flex items-center justify-between rounded-xl border border-slate-800/50 bg-gradient-to-r from-slate-900/60 to-slate-800/40 px-4 py-4 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                                    <GoServer className="w-5 h-5 text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">NL • Amsterdam</p>
                                    <p className="text-xs text-slate-400">Основной сервер</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                                <span className="text-xs font-semibold text-green-400 tabular-nums">
                                    {loading ? "Загрузка..." : ping}
                                </span>
                            </div>
                        </div>

                    </div>

                    {/* Footer Note */}
                    <div className="text-center pt-2">
                        <p className="text-xs text-slate-500">
                            Защищено шифрованием AES-256
                        </p>
                    </div>

                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-blue-500/20 blur-2xl rounded-full"></div>
            </div>
        </div>
    );
}