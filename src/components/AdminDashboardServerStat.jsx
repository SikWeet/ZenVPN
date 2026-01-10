import { useState, useEffect } from 'react';
import { PlusIcon, EditIcon, TrashIcon, GlobeIcon, CloseIcon, SearchIcon } from './icons';
import { get_stats } from '../api/server';
import { Gauge } from '@mui/x-charts/Gauge';


export default function AdminDashboardServerStat() {
	const [stats, setStats] = useState();
	const [memCurrent, setMemCurrent] = useState();
	const [memTotal, setMemTotal] = useState();
	const [diskCurrent, setDiskCurrent] = useState();
	const [diskTotal, setDiskTotal] = useState();

	useEffect(() => {
		(async() => {
			const response = await get_stats();
			if (response.success) {
				setStats(response.status)
			}
		})();
	}, [])

	useEffect(() => {
		setMemCurrent(Math.round(stats?.mem?.current / 1024 / 1024));
		setMemTotal(Math.round(stats?.mem?.total / 1024 / 1024 / 1024))
		setDiskCurrent(Math.round(stats?.disk?.current / 1024 / 1024 / 1024));
		setDiskTotal(Math.round(stats?.disk?.total / 1024 / 1024 / 1024))
	}, [stats])

	const getStatusColor = (status) => {
		switch (status) {
			case 'online': return 'bg-green-400';
			case 'offline': return 'bg-red-400';
			case 'maintenance': return 'bg-yellow-400';
			default: return 'bg-gray-400';
		}
	};

	const getStatusText = (status) => {
		switch (status) {
			case 'online': return 'Онлайн';
			case 'offline': return 'Офлайн';
			case 'maintenance': return 'Обслуживание';
			default: return 'Неизвестно';
		}
	};

	const getLoadColor = (load) => {
		if (load < 50) return 'bg-green-500';
		if (load < 80) return 'bg-yellow-500';
		return 'bg-red-500';
	};

	return (
		<div className="min-h-screen p-8 bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10">
			<div className="max-w-6xl mx-auto">
					
					{/* Header */}
					<div className="mb-8 text-center">
						<div>
							<h1 className="mb-2 text-3xl font-bold text-white">Статистика сервера</h1>
						</div>
					</div>

					{/* Servers Grid */}
					<div className="grid gap-4 text-start md:grid-cols-3 lg:grid-cols-3">
						<div className="flex flex-col items-center p-4 bg-indigo-800 rounded-lg d-flex bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10"
								id="block_stats">
							<Gauge width={100} height={100} value={stats?.cpu} startAngle={-90} endAngle={90} 
									sx={{
										"& .MuiGauge-valueText": {
											stroke: "#ffffff",
										}
								}} />
								<p className="text-center">CPU</p>
						</div>
						<div className="flex flex-col items-center p-4 bg-indigo-800 rounded-lg d-flex bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10"
								id="block_stats">
							<Gauge width={100} height={100} value={(stats?.mem?.current / stats?.mem?.total) * 100} startAngle={-90} endAngle={90} 
									sx={{
										"& .MuiGauge-valueText": {
											stroke: "#ffffff",
										}
								}} />
								<p className="text-center">RAM: {memCurrent} MB / {memTotal} GB</p>
						</div>
						<div className="flex flex-col items-center p-4 bg-indigo-800 rounded-lg d-flex bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10"
								id="block_stats">
							<Gauge width={100} height={100} value={(stats?.disk?.current / stats?.disk?.total) * 100} startAngle={-90} endAngle={90} 
									sx={{
										"& .MuiGauge-valueText": {
											stroke: "#ffffff",
										}
								}} />
								<p className="text-center">Disk: {diskCurrent} GB / {diskTotal} GB</p>
						</div>
					</div>
			</div>
			</div>
	)
}