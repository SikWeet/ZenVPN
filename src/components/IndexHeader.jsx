import { Link } from "react-router-dom"; // если используешь react-router

export default function IndexHeader() {
    return (
        <header className="w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800/50 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
            {/* Логотип */}
            <div className="flex items-center gap-3">
                <img src="/src/assets/logo.png" alt="Logo" className="w-10 h-10" />
                <span className="text-white font-bold text-lg">ZenVPN</span>
            </div>

            {/* Навигация */}
            <nav className="hidden md:flex gap-6">
                <Link to="/" className="text-slate-300 hover:text-white transition">
                    Главная
                </Link>
                <Link to="/register" className="text-slate-300 hover:text-white transition">
                    Регистрация
                </Link>
                <Link to="/login" className="text-slate-300 hover:text-white transition">
                    Вход
                </Link>
            </nav>

            {/* Кнопка действия для мобильных */}
            <div className="md:hidden">
                <Link
                    to="/register"
                    className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-4 py-2 rounded-xl transition"
                >
                    Создать аккаунт
                </Link>
            </div>
        </header>
    );
}