import React, { useEffect, useState } from "react";
import OtpCodeInput from "./OtpCodeInput.jsx"
import {MdCheckCircleOutline, MdErrorOutline} from "react-icons/md";
import { loginAdmin, loginAdmin2FA } from "../api/auth.js";
import { useNavigate } from "react-router-dom";

export default function AdminAuthForm() {
	const [step, setStep] = useState(1);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState(null);
	const [success, setSuccess] = useState(null);
	const [code, setCode] = useState('');
	const [tempToken, setTempToken] = useState('');

	const navigate = useNavigate();

	const handlePasswordSubmit = async (e) => {
		e.preventDefault();
		setError("")
		setSuccess("")
		try {
			const response = await loginAdmin({
					email: email,
					password: password
			});
			if (response.require_2fa) {
					setTempToken(response.temp_token);
					setStep(2);
			}
		} catch (error) {
			setError('Неверные данные');
		}
	};

	const handle2FASubmit = async (e) => {
		e.preventDefault();
		try {
			await loginAdmin2FA({
					temp_token: tempToken,
					code
			});
			setSuccess("Вы успешно зашли!")
			setTimeout(() => {
				navigate('/admin/dashboard')
			}, 1000);
		} catch (error) {
			setError('Неверный код');
		}
	};

	if (step === 1) {
		return (
			<div className="relative p-8 space-y-8 border shadow-2xl backdrop-blur-xl bg-slate-900/40 border-slate-800/50 rounded-3xl shadow-blue-500/10">
				{/* Header */}
				<div className="space-y-3 text-center">
					<div className="inline-flex items-center justify-center w-16 h-16 shadow-lg rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-blue-500/40">
							<img src="/src/assets/logo.png" className="w-10 h-10 brightness-0 invert" alt="logo" />
					</div>

					<h2 className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
							Admin • Auth
					</h2>

					<p className="text-sm text-slate-400">
							Войдите в аккаунт Admin ZenVPN
					</p>
				</div>
				<form onSubmit={handlePasswordSubmit} className="space-y-5">
					<div>
						<input
							type="email"
							className="w-full px-4 py-3 border rounded-xl bg-slate-800/40 border-slate-700/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
							placeholder="example@gmail.com"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
					</div>

					<div>
						<input
							type="password"
							className="w-full px-4 py-3 border rounded-xl bg-slate-800/40 border-slate-700/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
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
							Продолжить
					</button>
				</form>
			</div>
		);
	}
	return (
		<div className="relative p-8 space-y-8 border shadow-2xl backdrop-blur-xl bg-slate-900/40 border-slate-800/50 rounded-3xl shadow-blue-500/10">
			{/* Header */}
			<div className="space-y-3 text-center">
				<div className="inline-flex items-center justify-center w-16 h-16 shadow-lg rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-blue-500/40">
						<img src="/src/assets/logo.png" className="w-10 h-10 brightness-0 invert" alt="logo" />
				</div>

				<h2 className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
						Admin • Auth
				</h2>

				<p className="text-sm text-slate-400">
						Введите код подтверждения
				</p>
			</div>
			<form onSubmit={handle2FASubmit} className="space-y-5">
				<OtpCodeInput
						mask="000 000"
						value={code}
						onAccept={(v, m) => setCode(m.unmaskedValue)}
				/>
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
		</div>
	);
}
