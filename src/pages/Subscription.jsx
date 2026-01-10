import { useState, useEffect } from 'react';
import { get_subscription } from "../api/subscription.js";
import SubscriptionBody from '../components/SubscriptionBody.jsx';
import { Navigate, useParams } from 'react-router-dom';

export default function Subscription() {
	const { uuid } = useParams();
	const [subscription, setSubscription] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [visible, setVisible] = useState(false);
	const [particles, setParticles] = useState(false);

	useEffect(() => {
		if (!uuid) return;

		async function fetchData() {
				try {
					const data = await get_subscription(uuid);
					setSubscription(data);
					console.log(subscription);
				} catch (err) {
					console.error(err.response?.status, err.response?.data);
					setError("Не авторизован");
				} finally {
					setLoading(false);
				}
		}

		fetchData();
	}, [uuid]);

	useEffect(() => {
		setTimeout(() => setParticles(true), 100);
		setTimeout(() => setVisible(true), 300);
	}, [subscription])

	if (loading) {
		return (
				<div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
					<div className="text-slate-400">Загрузка...</div>
				</div>
		);
	}

	if (error) {
		return (
				<div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
					<div className="text-red-400">{error}</div>
				</div>
		);
	}

	return (
		<div className="relative flex items-center justify-center min-h-screen px-6 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
		{/* Background */}
				<div className="absolute inset-0 pointer-events-none">
					<div className={`absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full transition-all duration-[2000ms] ${particles ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} />
					<div className={`absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full transition-all duration-[2000ms] delay-300 ${particles ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} />

					<div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
				</div>
				<div className={`relative transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
					<SubscriptionBody subscription={subscription} onBack={() => {Navigate(-1)}} />
				</div>
		</div>
	);
}