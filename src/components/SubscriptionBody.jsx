import { useState } from "react";
import { ArrowLeftIcon, CopyIcon, CheckIcon, DownloadIcon, InfoIcon, ChevronDownIcon } from "./icons";


export default function SubscriptionBody({ subscription, onBack }) {
	const [showInstructions, setShowInstructions] = useState(false);
	const [showQrModal, setShowQrModal] = useState(false);
	const [selectedPlatform, setSelectedPlatform] = useState(null);
	const [copied, setCopied] = useState(false);

	if (!subscription) return null;

	const platforms = [
		{
			name: "Windows",
			icon: "🪟",
			apps: [
					{ name: "Hiddify", url: "https://hiddify.com/download-windows" },
					{ name: "v2rayN", url: "https://github.com/2dust/v2rayN/releases" },
					{ name: "NekoRay", url: "https://github.com/MatsuriDayo/nekoray/releases" },
			],
		},
		{
			name: "macOS",
			icon: "🍎",
			apps: [
					{ name: "Hiddify", url: "https://hiddify.com/download-macos" },
					{ name: "V2Box", url: "https://apps.apple.com/app/v2box" },
			],
		},
		{
			name: "iOS",
			icon: "📱",
			apps: [
					{ name: "Shadowrocket", url: "https://apps.apple.com/app/shadowrocket/id932747118" },
					{ name: "V2Box", url: "https://apps.apple.com/app/v2box" },
			],
		},
		{
			name: "Android",
			icon: "🤖",
			apps: [
					{ name: "Hiddify", url: "https://hiddify.com/download-android" },
					{ name: "v2rayNG", url: "https://github.com/2dust/v2rayNG/releases" },
					{ name: "NekoBox", url: "https://github.com/MatsuriDayo/NekoBoxForAndroid/releases" },
			],
		},
	];

	const qrSrc = subscription.qr_code?.startsWith("data:")
		? subscription.qr_code
		: `data:image/png;base64,${subscription.qr_code}`;

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(subscription.config_url || subscription.uuid);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (error) {
			console.error("Failed to copy:", error);
		}
	};

	const downloadQR = () => {
		const link = document.createElement("a");
		link.href = qrSrc;
		link.download = "vpn-qr-code.png";
		link.click();
	};

	return (
		<div className="min-h-screen p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
			<div className="max-w-4xl mx-auto space-y-6">
					
					{/* Back Button */}
					{onBack && (
						<button
							onClick={onBack}
							className="flex items-center gap-2 px-4 py-2 text-sm font-medium transition rounded-lg text-slate-300 bg-slate-800/50 hover:bg-slate-800"
						>
							<ArrowLeftIcon className="w-4 h-4" />
							Назад
						</button>
					)}

					{/* Header */}
					<div className="text-center">
						<h1 className="mb-2 text-3xl font-bold text-white">Ваша VPN подписка</h1>
						<p className="text-slate-400">Настройте подключение за несколько простых шагов</p>
					</div>

					{/* QR Code Card */}
					<div className="p-6 border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-2xl">
						<div className="flex flex-col items-center gap-6 md:flex-row">
							<div className="flex flex-col items-center gap-4">
									<div 
										className="p-4 transition-all duration-300 bg-white shadow-lg cursor-pointer rounded-2xl hover:scale-105"
										onClick={() => setShowQrModal(true)}
									>
										<img 
											src={qrSrc} 
											alt="VPN QR Code"
											className="w-48 h-48"
										/>
									</div>
									<button
										onClick={downloadQR}
										className="flex items-center gap-2 px-4 py-2 text-sm font-medium transition border rounded-lg text-slate-300 bg-slate-800/50 border-slate-700/50 hover:bg-slate-800"
									>
										<DownloadIcon className="w-4 h-4" />
										Скачать QR код
									</button>
							</div>

							<div className="flex-1 space-y-4">
									<div>
										<h3 className="mb-2 text-lg font-semibold text-white">Быстрое подключение</h3>
										<p className="text-sm text-slate-400">
											Отсканируйте QR код в вашем VPN приложении для автоматической настройки подключения
										</p>
									</div>

									<div className="p-4 border rounded-lg bg-blue-500/10 border-blue-500/20">
										<div className="flex items-start gap-3">
											<InfoIcon className="flex-shrink-0 w-5 h-5 mt-0.5 text-blue-400" />
											<div className="text-sm text-blue-200">
													<p className="mb-1 font-medium">Совместимые приложения:</p>
													<p className="text-blue-300">v2rayN, v2rayNG, Hiddify, Shadowrocket, NekoRay, NekoBox и другие</p>
											</div>
										</div>
									</div>
							</div>
						</div>
					</div>

					{/* Config Key Card */}
					<div className="p-6 border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-2xl">
						<h3 className="mb-4 text-lg font-semibold text-white">Ключ подключения</h3>
						
						<div className="p-4 mb-4 overflow-hidden font-mono text-sm break-all border rounded-lg bg-slate-800/50 border-slate-700/50 text-slate-300">
							{subscription.config_url || subscription.uuid || 'Нет ключа подписки'}
						</div>
						
						<button
							onClick={handleCopy}
							className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white transition bg-blue-600 rounded-xl hover:bg-blue-500"
						>
							{copied ? (
									<>
										<CheckIcon className="w-5 h-5" />
										Скопировано!
									</>
							) : (
									<>
										<CopyIcon className="w-5 h-5" />
										Скопировать ключ
									</>
							)}
						</button>
					</div>

					{/* Platform Selection */}
					<div className="p-6 border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-2xl">
						<h3 className="mb-4 text-lg font-semibold text-white">Выберите вашу платформу</h3>
						
						<div className="grid grid-cols-2 gap-3 mb-6 md:grid-cols-4">
							{platforms.map((platform) => (
									<button
										key={platform.name}
										onClick={() => setSelectedPlatform(
											selectedPlatform?.name === platform.name ? null : platform
										)}
										className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
											selectedPlatform?.name === platform.name
													? "bg-blue-600/20 border-blue-500/50 shadow-lg shadow-blue-500/20"
													: "bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50"
										}`}
									>
										<span className="text-3xl">{platform.icon}</span>
										<span className="text-sm font-medium text-white">{platform.name}</span>
									</button>
							))}
						</div>

						{/* Apps List */}
						{selectedPlatform && (
							<div className="space-y-2">
									<div className="flex items-center gap-2 mb-3">
										<span className="text-2xl">{selectedPlatform.icon}</span>
										<h4 className="text-lg font-semibold text-white">
											Приложения для {selectedPlatform.name}
										</h4>
									</div>
									
									{selectedPlatform.apps.map((app) => (
										<a
											key={app.name}
											href={app.url}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center justify-between w-full p-4 transition border rounded-lg group bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50 hover:border-blue-500/50"
										>
											<span className="font-medium text-white">{app.name}</span>
											<span className="text-sm transition text-slate-400 group-hover:text-blue-400">
													Скачать →
											</span>
										</a>
									))}
							</div>
						)}
					</div>

					{/* Instructions */}
					<div className="border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-2xl">
						<button
							onClick={() => setShowInstructions(!showInstructions)}
							className="flex items-center justify-between w-full p-6 text-left"
						>
							<h3 className="text-lg font-semibold text-white">Инструкция по подключению</h3>
							<ChevronDownIcon 
									className={`w-5 h-5 text-slate-400 transition-transform ${
										showInstructions ? "rotate-180" : ""
									}`}
							/>
						</button>

						{showInstructions && (
							<div className="px-6 pb-6 space-y-4 text-sm">
									<div className="flex gap-3">
										<div className="flex items-center justify-center flex-shrink-0 w-8 h-8 font-bold text-white bg-blue-600 rounded-full">
											1
										</div>
										<div>
											<p className="font-medium text-white">Скачайте приложение</p>
											<p className="text-slate-400">Выберите вашу платформу и скачайте рекомендуемое приложение</p>
										</div>
									</div>

									<div className="flex gap-3">
										<div className="flex items-center justify-center flex-shrink-0 w-8 h-8 font-bold text-white bg-blue-600 rounded-full">
											2
										</div>
										<div>
											<p className="font-medium text-white">Добавьте конфигурацию</p>
											<p className="text-slate-400">Отсканируйте QR код или скопируйте ключ подключения в приложение</p>
										</div>
									</div>

									<div className="flex gap-3">
										<div className="flex items-center justify-center flex-shrink-0 w-8 h-8 font-bold text-white bg-blue-600 rounded-full">
											3
										</div>
										<div>
											<p className="font-medium text-white">Подключитесь</p>
											<p className="text-slate-400">Нажмите кнопку подключения в приложении и наслаждайтесь безопасным интернетом</p>
										</div>
									</div>

									<div className="p-4 mt-4 border rounded-lg bg-amber-500/10 border-amber-500/20">
										<p className="text-sm font-medium text-amber-200">
											💡 Совет: Если подключение не работает, убедитесь что у вас установлена последняя версия приложения
										</p>
									</div>
							</div>
						)}
					</div>

			</div>

			{/* QR Modal */}
			{showQrModal && (
					<div
						className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
						onClick={() => setShowQrModal(false)}
					>
						<div
							className="p-6 border shadow-2xl bg-slate-900 border-slate-800 rounded-2xl"
							onClick={(e) => e.stopPropagation()}
						>
							<div className="p-4 mb-4 bg-white rounded-xl">
									<img src={qrSrc} alt="QR Code Large" className="w-80 h-80" />
							</div>
							<button
									onClick={() => setShowQrModal(false)}
									className="w-full py-3 text-sm font-semibold text-white transition rounded-xl bg-slate-700 hover:bg-slate-600"
							>
									Закрыть
							</button>
						</div>
					</div>
			)}
		</div>
	);
}