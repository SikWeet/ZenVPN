import { useState } from 'react';
import { getTimeLeft, getTimeLeftDetailed } from '../utils/expires_math'
import { ServerIcon, ChevronDownIcon, UserIcon, LogoutIcon } from './icons';
import { useNavigate } from "react-router-dom";


export default function ProfileBody({ user, servers }) {
    const [expandedServer, setExpandedServer] = useState(null);

    const navigate = useNavigate();

    const toggleServer = (serverId) => {
        setExpandedServer(expandedServer === serverId ? null : serverId);
    };

    const openSubscription = (uuid) => {
        navigate(`/subscription/${uuid}`);
    }

    const handleLogout = () => {
        // Логика выхода
        console.log('Logout');
    };

    return (
        <div className="w-full max-w-md min-h-screen px-4 py-8 border shadow-2xl bg-slate-900/40 border-slate-800/50 rounded-3xl shadow-blue-500/10">
            <div className="max-w-2xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-500/10">
                            <UserIcon className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                            <p className="text-sm text-slate-400">{user.tel}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 transition rounded-lg hover:bg-slate-800"
                    >
                        <LogoutIcon className="w-6 h-6 transition text-slate-400 hover:text-red-400" />
                    </button>
                </div>

                {/* Subscription Card */}
                <div className="p-6 border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-2xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-400">Подписка</p>
                            <p className="mt-1 text-xl font-semibold text-white">{user.subscription || 'Free'}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-slate-400">До конца подписки</p>
                            <p className="mt-1 text-lg font-medium text-blue-400">
                                {user.expires_at || 'Не указано'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Servers Section */}
                <div>
                    <h2 className="mb-4 text-lg font-semibold text-white">Мои серверы</h2>

                    {servers.length === 0 ? (
                        <div className="p-8 text-center border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-2xl">
                            <p className="text-slate-400">Нет доступных серверов</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {servers.map((server) => (
                                <div
                                    key={server.id}
                                    className="overflow-hidden transition-all border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-xl"
                                >
                                    {/* Server Header */}
                                    <button
                                        onClick={() => toggleServer(server.id)}
                                        className="flex items-center justify-between w-full p-4 transition bg-slate-900/40 hover:bg-slate-800/30"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800">
                                                <ServerIcon className="w-5 h-5 text-slate-300" />
                                            </div>
                                            <div className="text-left">
                                                <p className="text-sm font-medium text-white">{server.server.name}</p>
                                                <p className="text-xs text-slate-400">{server.server.country}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${
                                                    server.enabled === true ? 'bg-green-400' : 'bg-red-400'
                                                }`}></div>
                                                <span className="text-xs font-medium text-green-400">
                                                    {server.server.ping || '60'} ms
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
                                                    <p className="mb-1 text-xs text-slate-500">Страна</p>
                                                    <p className="text-sm text-white">{server.server.country}</p>
                                                </div>
                                                <div>
                                                    <p className="mb-1 text-xs text-slate-500">Город</p>
                                                    <p className="text-sm text-white">{server.server.city}</p>
                                                </div>
                                                <div>
                                                    <p className="mb-1 text-xs text-slate-500">Статус</p>
                                                    <p className={`text-sm ${
                                                        server.server.status === 'online' ? 'text-green-400' : 'text-red-400'}`}>
                                                        {server.server.status === 'online' ? 'Работает' : 'Не работает'}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="mb-1 text-xs text-slate-500">Дата окончания</p>
                                                    <p className="text-sm" title={getTimeLeftDetailed(server.expires_at)}>
                                                        {getTimeLeft(server.expires_at)}
                                                    </p>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex items-center justify-between mb-2">
                                                    <p className="text-xs text-slate-500">Нагрузка</p>
                                                    <p className="text-xs text-slate-400">{server.server.load}%</p>
                                                </div>
                                                <div className="w-full h-2 overflow-hidden rounded-full bg-slate-800">
                                                    <div
                                                        className={`h-full transition-all ${
                                                            server.server.load < 50
                                                                ? 'bg-green-500'
                                                                : server.server.load < 80
                                                                    ? 'bg-yellow-500'
                                                                    : 'bg-red-500'
                                                        }`}
                                                        style={{ width: `${server.server.load}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition"
                                                    onClick={() => openSubscription(server.uuid)}>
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