import {Link} from "react-router-dom";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center px-4">
            <h1 className="text-9xl font-extrabold text-blue-500 mb-4 animate-pulse">404</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
                Страница не найдена
            </h2>
            <p className="text-slate-400 mb-8 text-center max-w-md">
                К сожалению, запрашиваемая страница не существует или была удалена.
            </p>
            <Link
                to="/"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition transform hover:scale-105 active:scale-95"
            >
                На главную
            </Link>
        </div>
    );
}
