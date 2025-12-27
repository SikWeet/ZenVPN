import { useState, useEffect } from 'react';
import { getMe } from "../api/user.js";
import ProfileBody from '../components/ProfileBody';

export default function Profile() {
    const [user, setUser] = useState(null);
    const [servers, setServers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getMe();
                setUser(data.user);
                setServers(data.servers);
            } catch (err) {
                console.error(err.response?.status, err.response?.data);
                setError("Не авторизован");
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
                <div className="text-slate-400">Загрузка...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
                <div className="text-red-400">{error}</div>
            </div>
        );
    }

    return <ProfileBody user={user} servers={servers} />;
}