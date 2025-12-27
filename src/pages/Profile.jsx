import {Link} from "react-router-dom";
import {useEffect, useState} from "react";
import {getMe} from "../api/user.js";



export default function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchUser() {
            try {
                const data = await getMe();
                console.log(data);
                console.log(data.data);
                setUser(data.tel);
            } catch (err) {
                console.error(err.response?.status, err.response?.data);
                setError("Не авторизован");
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, []);

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center px-4">
            <h1 className="text-9xl font-extrabold text-blue-500 mb-4 animate-pulse">{user}</h1>
            <Link
                to="/"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition transform hover:scale-105 active:scale-95"
            >
                На главную
            </Link>
        </div>
    );
}
