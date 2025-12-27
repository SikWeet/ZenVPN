import { useState } from 'react';

// Иконки
const ServerIcon = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>
);

const ChevronDownIcon = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);

const UserIcon = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const LogoutIcon = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
);

export default function ProfileBody({ user, servers }) {
    const [expandedServer, setExpandedServer] = useState(null);

    const toggleServer = (serverId) => {
        setExpandedServer(expandedServer === serverId ? null : serverId);
    };

    const handleLogout = () => {
        // Логика выхода
        console.log('Logout');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-8 px-4">
            <div className="max-w-2xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                            <UserIcon className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                            <p className="text-sm text-slate-400">{user.tel}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 hover:bg-slate-800 rounded-lg transition"
                    >
                        <LogoutIcon className="w-6 h-6 text-slate-400 hover:text-red-400 transition" />
                    </button>
                </div>

                {/* Subscription Card */}
                <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-400">Подписка</p>
                            <p className="text-xl font-semibold text-white mt-1">{user.subscription || 'Free'}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-slate-400">Действует до</p>
                            <p className="text-lg font-medium text-blue-400 mt-1">
                                {user.expiresAt || 'Не указано'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Servers Section */}
                <div>
                    <h2 className="text-lg font-semibold text-white mb-4">Мои серверы</h2>

                    {servers.length === 0 ? (
                        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-8 text-center">
                            <p className="text-slate-400">Нет доступных серверов</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {servers.map((server) => (
                                <div
                                    key={server.id}
                                    className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/50 rounded-xl overflow-hidden transition-all"
                                >
                                    {/* Server Header */}
                                    <button
                                        onClick={() => toggleServer(server.id)}
                                        className="w-full p-4 flex items-center justify-between hover:bg-slate-800/30 transition"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                                                <ServerIcon className="w-5 h-5 text-slate-300" />
                                            </div>
                                            <div className="text-left">
                                                <p className="text-sm font-medium text-white">{server.name}</p>
                                                <p className="text-xs text-slate-400">{server.ip}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${
                                                    server.status === 'online' ? 'bg-green-400' : 'bg-red-400'
                                                }`}></div>
                                                <span className="text-xs font-medium text-green-400">
                                                    {server.ping} ms
                                                </span>
                                            </div>
                                            <ChevronDownIcon
                                                className={`w-5 h-5 text-slate-400 transition-transform ${
                                                    expandedServer === server.id ? 'rotate-180' : ''
                                                }`}
                                            />
                                        </div>
                                    </button>

                                    {/* Server Details */}
                                    {expandedServer === server.id && (
                                        <div className="px-4 pb-4 space-y-3 border-t border-slate-800/50">
                                            <div className="grid grid-cols-2 gap-4 pt-4">
                                                <div>
                                                    <p className="text-xs text-slate-500 mb-1">Страна</p>
                                                    <p className="text-sm text-white">{server.country}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 mb-1">Город</p>
                                                    <p className="text-sm text-white">{server.city}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 mb-1">Протокол</p>
                                                    <p className="text-sm text-white">{server.protocol}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 mb-1">Порт</p>
                                                    <p className="text-sm text-white">{server.port}</p>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex items-center justify-between mb-2">
                                                    <p className="text-xs text-slate-500">Нагрузка</p>
                                                    <p className="text-xs text-slate-400">{server.load}%</p>
                                                </div>
                                                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full transition-all ${
                                                            server.load < 50
                                                                ? 'bg-green-500'
                                                                : server.load < 80
                                                                    ? 'bg-yellow-500'
                                                                    : 'bg-red-500'
                                                        }`}
                                                        style={{ width: `${server.load}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition">
                                                Подключиться
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}